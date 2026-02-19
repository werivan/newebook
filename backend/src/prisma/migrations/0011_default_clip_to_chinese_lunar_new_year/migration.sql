UPDATE "ebook_versions"
SET "json_content" = jsonb_set(
  jsonb_set(
    jsonb_set(
      jsonb_set(
        "json_content",
        '{book,chapters,0,pages,1,sections,0,title}',
        '"Chinese Lunar New Year"'::jsonb,
        true
      ),
      '{book,chapters,0,pages,1,sections,0,clip,url}',
      '"http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"'::jsonb,
      true
    ),
    '{book,chapters,0,pages,6,sections,0,title}',
    '"Clip secundario"'::jsonb,
    true
  ),
  '{book,chapters,0,pages,6,sections,0,clip,url}',
  '"http://localhost:4000/media/clips/diamond_tunes-cinematic-sound-effect-327618.mp3"'::jsonb,
  true
)
WHERE "id" = '22222222-2222-2222-2222-222222222222';
