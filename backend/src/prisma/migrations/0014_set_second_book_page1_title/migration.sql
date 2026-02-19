UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content",
  '{book,chapters,0,pages,0,title}',
  '"El Sendero Rojo"'::jsonb,
  true
)
WHERE "ebook_id" = '33333333-3333-3333-3333-333333333333'
  AND "version_number" = 2;
