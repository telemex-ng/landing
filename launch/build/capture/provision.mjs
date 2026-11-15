#!/usr/bin/env node
// Provisions a disposable, marketing-grade tenant for the launch capture run.
//
// Unlike the E2E provisioner this uses publishable names and prices, because
// every value here ends up legible in a screenshot: facility "Telemex A",
// real staff names, a realistic price book. It writes the same fixtures file
// the clinic test fixtures read, so capture specs run unchanged.
//
//   node build/capture/provision.mjs
//
// Requires the API and Vite dev servers to be running (see CAPTURE.md).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const API = process.env.CAPTURE_API ?? "http://127.0.0.1:4100/api/v1";
const CLINIC = process.env.CLINIC_ROOT ?? "/home/ubuntu/telemex-dev/clinic";
const OUT = path.join(CLINIC, "e2e/.state/fixtures.json");
const STAFF_PASSWORD = "Telemex2026!";

const FACILITY = {
  name: "Telemex A",
  code: "TMX-A",
  address: "12 Adetokunbo Ademola Crescent",
  city: "Abuja",
  state: "FCT",
  country: "NG",
  timezone: "Africa/Lagos",
  active: true,
};

const STAFF = [
  ["front_desk", "Blessing", "Okon"],
  ["nurse", "Fatima", "Sani"],
  ["cashier", "Samuel", "Ojo"],
  ["lab_intake", "Grace", "Adeleke"],
  ["lab_processor", "Musa", "Ibrahim"],
  ["lab_verifier", "Chinelo", "Eze"],
];
const DOCTOR = ["Ada", "Nwosu"];

const SERVICES = [
  ["CONSULT", "Consultation", "CONSULTATION", "10000.00"],
  ["CBC", "Full blood count", "INVESTIGATION", "12000.00"],
  ["MP", "Malaria parasite", "INVESTIGATION", "5000.00"],
  ["LIPID", "Lipid profile", "INVESTIGATION", "18000.00"],
  ["URIN", "Urinalysis", "INVESTIGATION", "4000.00"],
  ["AMOX500", "Amoxicillin 500 mg", "DRUG", "1500.00"],
];

async function call(method, pathname, token, body, raw) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (raw) {
    payload = raw.body;
    Object.assign(headers, raw.headers);
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${API}${pathname}`, {
    method,
    headers,
    body: payload,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(
      `${method} ${pathname} → ${res.status} ${JSON.stringify(json).slice(0, 300)}`,
    );
  }
  return json.data;
}

async function main() {
  const { token: admin } = await call("POST", "/auth/admins/login", undefined, {
    email: "admin@telemex.dev",
    password: "Admin@1234",
  });

  const facility = await call(
    "POST",
    "/booking/admin/facilities",
    admin,
    FACILITY,
  );

  const staff = {};
  for (const [role, first, last] of STAFF) {
    const email = `${first.toLowerCase()}.${last.toLowerCase()}@telemex.com.ng`;
    const body = await call("POST", "/admin/staff", admin, {
      email,
      first_name: first,
      last_name: last,
      phone_number: "+2348000000000",
      password: STAFF_PASSWORD,
      roles: [role],
      facility_ids: [facility._id],
    });
    staff[role] = {
      _id: body._id,
      email,
      password: STAFF_PASSWORD,
      role,
      name: `${first} ${last}`,
    };
  }

  const doctorEmail = `${DOCTOR[0].toLowerCase()}.${DOCTOR[1].toLowerCase()}@telemex.com.ng`;
  const doctorBody = await call("POST", "/admin/doctors", admin, {
    email: doctorEmail,
    first_name: DOCTOR[0],
    last_name: DOCTOR[1],
    phone_number: "+2348000000001",
    password: STAFF_PASSWORD,
  });
  const doctor = {
    _id: doctorBody._id,
    email: doctorEmail,
    password: STAFF_PASSWORD,
    role: "doctor",
    name: `${DOCTOR[0]} ${DOCTOR[1]}`,
  };
  await call("PUT", `/booking/admin/facilities/${facility._id}/doctors`, admin, {
    doctor_ids: [doctor._id],
  });

  for (const [code, name, category] of SERVICES) {
    await call("POST", "/admin/catalog/items", admin, {
      code,
      name,
      category,
      description: name,
    });
  }
  const book = await call("POST", "/admin/catalog/books", admin, {
    purpose: "SELF_PAY",
    version: "launch-1",
  });
  const csv = `code,amount_naira\n${SERVICES.map(([code, , , amount]) => `${code},${amount}`).join("\n")}\n`;
  const form = new FormData();
  form.set("kind", "prices");
  form.set("book_id", book._id);
  form.set(
    "file",
    new Blob([csv], { type: "text/csv" }),
    "prices.csv",
  );
  await call("POST", "/admin/catalog/imports", admin, undefined, {
    body: form,
    headers: {},
  });
  await call("POST", `/admin/catalog/books/${book._id}/activate`, admin);

  // Laboratory catalogue: each orderable test is linked to its priced
  // self-pay service, so the request builder and cashier show real money.
  const { token: verifier } = await call(
    "POST",
    "/auth/staff/login",
    undefined,
    {
      email: staff.lab_verifier.email,
      password: STAFF_PASSWORD,
      role: "lab_verifier",
    },
  );
  const LAB_TESTS = [
    {
      code: "CBC",
      name: "Full blood count",
      specimen_type: "Whole blood",
      container: "EDTA tube",
      service_code: "CBC",
      turnaround_hours: 6,
      preparation: "None",
    },
    {
      code: "MP",
      name: "Malaria parasite",
      specimen_type: "Whole blood",
      container: "EDTA tube",
      service_code: "MP",
      turnaround_hours: 2,
      preparation: "None",
    },
    {
      code: "LIPID",
      name: "Lipid profile",
      specimen_type: "Serum",
      container: "Plain tube",
      service_code: "LIPID",
      turnaround_hours: 24,
      preparation: "Fast for 8 hours",
    },
    {
      code: "URIN",
      name: "Urinalysis",
      specimen_type: "Urine",
      container: "Sterile container",
      service_code: "URIN",
      turnaround_hours: 3,
      preparation: "Midstream sample",
    },
  ];
  for (const test of LAB_TESTS) {
    await call("POST", "/laboratory/tests", verifier, {
      ...test,
      description: test.name,
      active: true,
    });
  }

  /* ------------------------------------------------ a lived-in hospital */
  // The tenant is also the film set, so it should look like a hospital
  // mid-morning rather than a demo with one patient in it. These patients are
  // registered, queued and (for two) triaged through the real APIs before the
  // capture run starts; the filmed patient joins the back of the same queue.
  const { token: frontDesk } = await call(
    "POST",
    "/auth/staff/login",
    undefined,
    {
      email: staff.front_desk.email,
      password: STAFF_PASSWORD,
      role: "front_desk",
    },
  );
  const { token: nurse } = await call("POST", "/auth/staff/login", undefined, {
    email: staff.nurse.email,
    password: STAFF_PASSWORD,
    role: "nurse",
  });
  const { token: doctorToken } = await call(
    "POST",
    "/auth/staff/login",
    undefined,
    { email: doctorEmail, password: STAFF_PASSWORD, role: "doctor" },
  );

  const BACKGROUND = [
    ["Ngozi", "Eze", "General body weakness and loss of appetite", true],
    ["Tunde", "Bakare", "Follow-up for hypertension review", true],
    ["Chiamaka", "Umeh", "Lower abdominal pain for two days", false],
    ["Ibrahim", "Musa", "Recurrent cough, worse at night", false],
    ["Folake", "Adeyemi", "Antenatal booking visit", false],
  ];

  const backgroundPatients = [];
  let index = 0;
  for (const [first, last, reason, triage] of BACKGROUND) {
    index += 1;
    const patient = await call("POST", "/front-desk/patients", frontDesk, {
      first_name: first,
      last_name: last,
      phone_number: `+23480312345${String(index).padStart(2, "0")}`,
    });
    backgroundPatients.push({ patient, first, last, reason });
    if (!triage) continue;
    const walkIn = await call("POST", "/front-desk/walk-ins", frontDesk, {
      patient_id: patient._id,
      facility_id: facility._id,
      reason,
    });
    const claimed = await call(
      "POST",
      `/nurses/queue/${walkIn._id}/claim`,
      nurse,
      { facility_id: facility._id },
    );
    await call(
      "POST",
      `/nurses/consultations/${walkIn.consultation_id}/vitals`,
      nurse,
      {
        systolic: 120 + index,
        diastolic: 78,
        heart_rate: 72 + index,
        temperature_c: 36.6,
        spo2: 98,
        weight_kg: 68 + index,
        height_cm: 170,
      },
    );
    await call(
      "POST",
      `/nurses/consultations/${walkIn.consultation_id}/triage`,
      nurse,
      { chief_complaint: reason, note: "Triaged at the nursing station" },
    );
    await call("PATCH", `/nurses/queue/${walkIn._id}/ready`, nurse, {
      expected_status: claimed.status,
      expected_version: claimed.version,
    });
  }

  // A weekly clinic makes the doctor bookable and the schedule legible.
  await call("PUT", `/booking/admin/doctors/${doctor._id}/availability`, admin, {
    timezone: "Africa/Lagos",
    weekly_slots: [0, 1, 2, 3, 4, 5, 6].map((day) => ({
      day_of_week: day,
      start_time: "07:00",
      end_time: "23:00",
      slot_duration_minutes: 30,
      is_active: true,
    })),
    effective_from: "2026-09-01",
    effective_to: "2027-12-31",
  });

  // Booked hospital visits today give the doctor's schedule real content.
  // The doctor calendar's fetch window is Monday-based, so the filmed clinic
  // day is tomorrow: three booked hospital visits, visible without scrolling
  // through the small hours.
  const clinicDay = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const dayString = `${clinicDay.getFullYear()}-${String(clinicDay.getMonth() + 1).padStart(2, "0")}-${String(clinicDay.getDate()).padStart(2, "0")}`;
  const slots = ["09:00", "10:30", "12:00"];
  for (let slot = 0; slot < slots.length; slot += 1) {
    const entry = backgroundPatients[slot + 2];
    if (!entry) continue;
    await call(
      "POST",
      `/booking/doctors/me/patients/${entry.patient._id}/appointments`,
      doctorToken,
      {
        reason_for_visit: entry.reason,
        visit_mode: "HOSPITAL_VISIT",
        facility_id: facility._id,
        scheduled_start_local: `${dayString}T${slots[slot]}`,
        timezone: "Africa/Lagos",
        requested_duration_minutes: 30,
      },
    ).catch((error) => console.warn(`appointment skipped: ${error.message}`));
  }

  const fixtures = {
    runId: "launch",
    facility,
    frontDesk: staff.front_desk,
    nurse: staff.nurse,
    doctor,
    cashier: staff.cashier,
    labIntake: staff.lab_intake,
    labProcessor: staff.lab_processor,
    labVerifier: staff.lab_verifier,
    pharmacist: staff.lab_processor,
    pharmacyTech: staff.lab_processor,
    radiologist: staff.lab_verifier,
    radiologistReviewer: staff.lab_verifier,
    radiologyTechnician: staff.lab_processor,
    pharmacy: { product: {}, location: {}, batch: {} },
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, `${JSON.stringify(fixtures, null, 2)}\n`);
  console.log(`facility  ${facility.name} (${facility.code})`);
  console.log(`doctor    ${doctor.name} <${doctor.email}>`);
  console.log(`staff     ${Object.values(staff).map((s) => s.name).join(", ")}`);
  console.log(`fixtures  ${OUT}`);
}

main().catch((error) => {
  console.error(error.message ?? error);
  process.exit(1);
});
