INSERT INTO "ebooks" ("id", "title", "description", "cover_url", "created_at")
VALUES (
  '33333333-3333-3333-3333-333333333333',
  'Ebook de Prueba 2 - Inicio',
  'Libro de prueba de 4 paginas: portada minima, relato triste con audio sad, audio adventure y video reciclado.',
  'http://localhost:4000/media/images/the_iop-island-10066325_640.jpg',
  NOW()
)
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "ebook_versions" (
  "id",
  "ebook_id",
  "version_number",
  "schema_version",
  "json_content",
  "created_at"
)
VALUES (
  '44444444-4444-4444-4444-444444444444',
  '33333333-3333-3333-3333-333333333333',
  1,
  '4.0',
  '{
    "schemaVersion": "4.0",
    "book": {
      "id": "book-demo-002",
      "title": "Ebook de Prueba 2 - Inicio",
      "author": "newEbooks Studio",
      "chapters": [
        {
          "id": "chapter-1",
          "title": "Capitulo Unico",
          "media": {},
          "pages": [
            {
              "id": "page-1",
              "title": "Comienzo",
              "content": [],
              "sections": [],
              "media": {}
            },
            {
              "id": "page-2",
              "title": "Relato Triste",
              "content": [
                {
                  "type": "text",
                  "value": "La carta llego tarde, cuando la casa ya estaba en silencio. Elisa la abrio con cuidado y encontro tres lineas: un adios, una disculpa y la promesa de un regreso que nunca sucedio. Guardo el sobre en el bolsillo y se quedo mirando la ventana hasta que oscurecio, esperando un ruido en la puerta que no llego."
                }
              ],
              "sections": [],
              "media": {
                "audio": {
                  "mode": "pageBound",
                  "playlist": [
                    {
                      "trackId": "page-2-sad",
                      "title": "Sad",
                      "url": "http://localhost:4000/media/audio/paulyudin-sad-sad-music-485935.mp3"
                    }
                  ]
                }
              }
            },
            {
              "id": "page-3",
              "title": "Adventure",
              "content": [
                {
                  "type": "text",
                  "value": "Cancion adventure para esta pagina de prueba."
                }
              ],
              "sections": [],
              "media": {
                "audio": {
                  "mode": "pageBound",
                  "playlist": [
                    {
                      "trackId": "page-3-adventure",
                      "title": "Adventure",
                      "url": "http://localhost:4000/media/audio/nastelbom-adventure-464350.mp3"
                    }
                  ]
                }
              }
            },
            {
              "id": "page-4",
              "title": "Video Reciclado",
              "content": [
                {
                  "type": "text",
                  "value": "Video reutilizado desde los recursos existentes del proyecto."
                }
              ],
              "sections": [],
              "media": {
                "video": {
                  "id": "page-4-video-reused",
                  "url": "http://localhost:4000/media/videos/334302_tiny.mp4",
                  "embedded": true,
                  "autoPlay": false
                }
              }
            }
          ]
        }
      ]
    }
  }'::jsonb,
  NOW()
)
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "user_ebooks" ("user_id", "ebook_id", "created_at")
SELECT u."id", '33333333-3333-3333-3333-333333333333', NOW()
FROM "users" u
ON CONFLICT ("user_id", "ebook_id") DO NOTHING;
