UPDATE "ebook_versions"
SET
  "schema_version" = '4.0',
  "json_content" = '{
    "schemaVersion": "4.0",
    "book": {
      "id": "book-demo-001",
      "title": "Ebook de Prueba - newEbooks",
      "media": {
        "audio": {
          "trackId": "book-audio-001",
          "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
        }
      },
      "chapters": [
        {
          "id": "chapter-1",
          "title": "Capitulo 1",
          "media": {
            "audio": {
              "trackId": "chapter-audio-001",
              "url": "http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"
            }
          },
          "pages": [
            {
              "id": "page-1",
              "content": [
                {
                  "type": "text",
                  "value": "Bienvenido a la version de prueba de newEbooks."
                },
                {
                  "type": "image",
                  "value": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8"
                }
              ],
              "sections": [
                {
                  "id": "section-1",
                  "title": "Introduccion",
                  "clip": {
                    "id": "clip-001",
                    "url": "http://localhost:4000/media/clips/diamond_tunes-cinematic-sound-effect-327618.mp3",
                    "restartOnReenter": true
                  },
                  "video": {
                    "id": "video-001",
                    "url": "http://localhost:4000/media/videos/334302_tiny.mp4",
                    "embedded": true,
                    "autoPlay": false
                  }
                },
                {
                  "id": "section-2",
                  "title": "Transicion",
                  "clip": {
                    "id": "clip-002",
                    "url": "http://localhost:4000/media/clips/viralaudio-descent-whoosh-long-cinematic-sound-effect-405921.mp3",
                    "restartOnReenter": false
                  }
                }
              ],
              "media": {
                "audio": {
                  "trackId": "page-audio-001",
                  "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
                },
                "video": {
                  "id": "page-video-001",
                  "url": "http://localhost:4000/media/videos/327101_tiny.mp4",
                  "embedded": false,
                  "autoPlay": false
                }
              }
            },
            {
              "id": "page-2",
              "content": [
                {
                  "type": "text",
                  "value": "Esta pagina existe para validar navegacion y persistencia."
                }
              ],
              "sections": [],
              "media": {}
            }
          ]
        }
      ]
    }
  }'::jsonb
WHERE "id" = '22222222-2222-2222-2222-222222222222';
