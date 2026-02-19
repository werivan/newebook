UPDATE "ebooks"
SET "cover_url" = 'http://localhost:4000/media/images/the_iop-island-10066325_640.jpg'
WHERE "id" = '11111111-1111-1111-1111-111111111111';

UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content",
  '{book,chapters,0,pages,0,content,4,value}',
  '"http://localhost:4000/media/images/95c-sunset-485016_640.png"'::jsonb,
  true
)
WHERE "id" = '22222222-2222-2222-2222-222222222222';
