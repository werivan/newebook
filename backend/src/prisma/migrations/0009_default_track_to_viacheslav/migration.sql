UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content",
  '{book,chapters,0,pages,0,media,audio,playlist,0}',
  '{
    "trackId": "p1-default-narrative-viacheslav",
    "title": "Chinese Lunar New Year",
    "url": "http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"
  }'::jsonb,
  true
)
WHERE "id" = '22222222-2222-2222-2222-222222222222';
