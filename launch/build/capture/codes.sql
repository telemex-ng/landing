-- The diagnosis form offers a fixed ICD-10 shortlist; a tenant that has not
-- imported the WHO library rejects every one of those codes with "Unknown
-- ICD10 code", and the form's autosave pill goes red on camera. Seed the
-- shortlist so the capture tenant behaves like a real deployment.
INSERT INTO code_systems (system, version, source_checksum, entry_count)
VALUES ('ICD10', 'capture-2026-11', 'capture', 0)
ON CONFLICT (system) DO NOTHING;

INSERT INTO clinical_codes (system, code, display) VALUES
  ('ICD10', 'G43.0', 'Migraine without aura'),
  ('ICD10', 'G43.1', 'Migraine with aura'),
  ('ICD10', 'G44.0', 'Cluster headache syndrome'),
  ('ICD10', 'G44.2', 'Tension-type headache'),
  ('ICD10', 'R51',   'Headache'),
  ('ICD10', 'R50.9', 'Fever, unspecified'),
  ('ICD10', 'I10',   'Essential (primary) hypertension'),
  ('ICD10', 'E11',   'Type 2 diabetes mellitus'),
  ('ICD10', 'J06.9', 'Acute upper respiratory infection')
ON CONFLICT (system, code) DO NOTHING;
