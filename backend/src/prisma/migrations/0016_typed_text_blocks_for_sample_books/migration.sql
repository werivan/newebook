UPDATE "ebook_versions"
SET "json_content" = jsonb_insert(
  jsonb_insert(
    jsonb_insert(
      jsonb_insert(
        "json_content"::jsonb,
        '{book,chapters,0,pages,0,content,0}',
        '{"type":"paragraph","value":"Una historia donde el duelo y la aventura se cruzan en el mismo sendero."}'::jsonb,
        false
      ),
      '{book,chapters,0,pages,0,content,0}',
      '{"type":"subtitle","value":"Edicion Narrativa"}'::jsonb,
      false
    ),
    '{book,chapters,0,pages,0,content,0}',
    '{"type":"chapterTitle","value":"Capitulo I - Estacion Norte"}'::jsonb,
    false
  ),
  '{book,chapters,0,pages,0,content,0}',
  '{"type":"bookTitle","value":"La Ciudad y el Eco - Edicion Extendida"}'::jsonb,
  false
)
WHERE "id" = '22222222-2222-2222-2222-222222222222';

UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content"::jsonb,
  '{book,chapters,0,pages,0,content}',
  '[
    {"type":"bookTitle","value":"El Sendero Rojo"},
    {"type":"chapterTitle","value":"Capitulo Unico"},
    {"type":"subtitle","value":"Del Duelo a la Aventura"},
    {"type":"paragraph","value":"Esta historia comienza con una perdida y se transforma en travesia."}
  ]'::jsonb,
  true
)
WHERE "id" = '55555555-5555-5555-5555-555555555555';
