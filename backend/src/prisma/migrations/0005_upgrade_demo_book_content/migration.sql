UPDATE "ebooks"
SET
  "title" = 'La Ciudad y el Eco',
  "description" = 'Novela interactiva con narrativa jerarquica, clips por seccion y video contextual.',
  "cover_url" = 'http://localhost:4000/media/images/covers/ciudad-eco-cover.jpg'
WHERE "id" = '11111111-1111-1111-1111-111111111111';

UPDATE "ebook_versions"
SET
  "version_number" = 2,
  "schema_version" = '4.0',
  "json_content" = '{
    "schemaVersion": "4.0",
    "book": {
      "id": "book-city-echo-001",
      "title": "La Ciudad y el Eco",
      "author": "newEbooks Studio",
      "media": {
        "audio": {
          "mode": "ambient",
          "playlist": [
            {
              "trackId": "book-ambient-1",
              "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
            },
            {
              "trackId": "book-ambient-2",
              "url": "http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"
            }
          ]
        }
      },
      "chapters": [
        {
          "id": "chapter-1",
          "title": "Capitulo I - La Estacion Norte",
          "media": {
            "audio": {
              "mode": "ambient",
              "playlist": [
                {
                  "trackId": "ch1-ambient-1",
                  "url": "http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"
                }
              ]
            }
          },
          "pages": [
            {
              "id": "page-1",
              "title": "Anden 7",
              "content": [
                {
                  "type": "text",
                  "value": "Nora llego al anden 7 cuando la niebla aun cubria los rieles."
                },
                {
                  "type": "image",
                  "value": "http://localhost:4000/media/images/covers/scene-anden-7.jpg"
                },
                {
                  "type": "text",
                  "value": "Cada anuncio por altavoz parecia repetirse con un eco imposible."
                }
              ],
              "sections": [
                {
                  "id": "section-1",
                  "title": "Anuncio distante",
                  "clip": {
                    "id": "clip-001",
                    "url": "http://localhost:4000/media/clips/diamond_tunes-cinematic-sound-effect-327618.mp3",
                    "restartOnReenter": true
                  },
                  "video": {
                    "id": "video-section-1",
                    "url": "http://localhost:4000/media/videos/334302_tiny.mp4",
                    "embedded": true,
                    "autoPlay": false
                  }
                },
                {
                  "id": "section-2",
                  "title": "Metal y viento",
                  "clip": {
                    "id": "clip-002",
                    "url": "http://localhost:4000/media/clips/viralaudio-descent-whoosh-long-cinematic-sound-effect-405921.mp3",
                    "restartOnReenter": false
                  }
                }
              ],
              "media": {
                "audio": {
                  "mode": "pageBound",
                  "playlist": [
                    {
                      "trackId": "p1-narrative-1",
                      "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
                    }
                  ]
                },
                "video": {
                  "id": "page-video-1",
                  "url": "http://localhost:4000/media/videos/327101_tiny.mp4",
                  "embedded": true,
                  "autoPlay": false
                }
              }
            },
            {
              "id": "page-2",
              "title": "Pasillo de transito",
              "content": [
                {
                  "type": "text",
                  "value": "En el pasillo, Nora encontro una puerta marcada con un simbolo que no reconocio."
                },
                {
                  "type": "gif",
                  "value": "http://localhost:4000/media/videos/334302_tiny.mp4"
                }
              ],
              "sections": [],
              "media": {
                "audio": false
              }
            },
            {
              "id": "page-3",
              "title": "Sala de control",
              "content": [
                {
                  "type": "text",
                  "value": "Las pantallas mostraban rutas que cambiaban solas, como si la ciudad respirara."
                }
              ],
              "sections": [],
              "media": {}
            }
          ]
        },
        {
          "id": "chapter-2",
          "title": "Capitulo II - La Torre Invertida",
          "media": {
            "audio": {
              "mode": "ambient",
              "playlist": [
                {
                  "trackId": "ch2-ambient-1",
                  "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
                }
              ]
            }
          },
          "pages": [
            {
              "id": "page-4",
              "title": "Azotea este",
              "content": [
                {
                  "type": "text",
                  "value": "Desde la azotea, la ciudad parecia al reves: luces abajo, sombras arriba."
                }
              ],
              "sections": [
                {
                  "id": "section-3",
                  "title": "Impacto visual",
                  "video": {
                    "id": "video-section-3",
                    "url": "http://localhost:4000/media/videos/327101_tiny.mp4",
                    "embedded": true,
                    "autoPlay": true
                  }
                }
              ],
              "media": {}
            }
          ]
        }
      ]
    }
  }'::jsonb
WHERE "id" = '22222222-2222-2222-2222-222222222222';
