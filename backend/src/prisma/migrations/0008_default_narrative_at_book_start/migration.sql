UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  "json_content",
  '{book,chapters,0,pages,0,media,audio}',
  '{
    "mode": "pageBound",
    "playlist": [
      {
        "trackId": "p1-default-narrative-1",
        "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
      }
    ]
  }'::jsonb,
  true
)
WHERE "id" = '22222222-2222-2222-2222-222222222222';
