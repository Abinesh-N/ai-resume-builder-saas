INSERT INTO templates (id, slug, name, category, manifest_json)
VALUES ('ats-core-classic', 'ats-core-classic', 'ATS Core Classic', 'ats-friendly', '{}'::jsonb)
ON CONFLICT (id) DO NOTHING;
