UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content"::jsonb,
  '{book,chapters,0,pages,0,title}',
  '"El Sendero Rojo"'::jsonb,
  true
)
WHERE "id" = '55555555-5555-5555-5555-555555555555';
