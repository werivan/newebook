INSERT INTO "ebook_versions" (
  "id",
  "ebook_id",
  "version_number",
  "schema_version",
  "json_content",
  "created_at"
)
VALUES (
  '55555555-5555-5555-5555-555555555555',
  '33333333-3333-3333-3333-333333333333',
  2,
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
                  "value": "La lluvia comenzo antes del amanecer y no se detuvo en todo el dia. Elisa cerro la panaderia mas temprano porque nadie entraba, y porque desde que se fue Tomas el sonido de la caja registradora le parecia una burla. Cada moneda que caia le recordaba una promesa incumplida."
                },
                {
                  "type": "text",
                  "value": "Al volver a casa encontro una carta doblada debajo de la puerta. Era de Tomas. No tenia fecha, no tenia direccion de regreso y no tenia explicaciones completas. Solo decia que debia marcharse, que no podia llevarla con el y que quizas algun dia volveria cuando todo estuviera en orden. Elisa leyo esas lineas tres veces, como si una cuarta lectura pudiera cambiar el final."
                },
                {
                  "type": "text",
                  "value": "En la cocina quedaba una taza con marcas de cafe seco, la ultima que Tomas habia usado. Elisa no la lavo. La dejo sobre la mesa durante semanas, como quien cuida una pequena reliquia absurda, esperando que un gesto cotidiano hiciera de puente entre la ausencia y el regreso."
                },
                {
                  "type": "text",
                  "value": "Las noches se hicieron largas. El barrio se apagaba temprano y solo quedaba el zumbido de un poste de luz frente a su ventana. Elisa se sentaba junto al vidrio, con la carta entre las manos, mirando la calle vacia. Cada vez que escuchaba pasos en la acera su corazon se adelantaba, pero siempre era otro vecino, otro perro, otra vida siguiendo su curso."
                },
                {
                  "type": "text",
                  "value": "Un sabado encontro en el bolsillo del abrigo una llave pequena que no reconocio al principio. Luego recordo: pertenecia al viejo baul de Tomas, el que el nunca abria delante de nadie. Lo saco del altillo con esfuerzo. Dentro habia mapas, fotografias de montanas, un cuaderno de ruta y una nota breve: si algun dia me pierdo, sigue el sendero rojo."
                },
                {
                  "type": "text",
                  "value": "Elisa lloro por primera vez en mucho tiempo, no solo por tristeza, tambien por rabia. Entendio que Tomas no habia desaparecido sin rumbo: habia estado preparandose para partir. Y ella, sin saberlo, habia vivido junto a una despedida que se escribia en silencio."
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
                  "value": "Esa misma madrugada Elisa guardo la carta, el cuaderno y la llave en una mochila pequena. Si el sendero rojo era real, ella iba a encontrarlo. Cerro la casa, dejo una nota para su hermana y tomo el primer autobus hacia la sierra."
                },
                {
                  "type": "text",
                  "value": "El camino subia entre pinares y neblina baja. En cada curva aparecian marcas rojas pintadas sobre piedras planas, exactamente como en los mapas del baul. Ya no era una espera inmovil frente a la ventana: cada paso le devolvia el control que habia perdido."
                },
                {
                  "type": "text",
                  "value": "A media tarde llego a un puente colgante sobre un rio bravo. El tablado crujia y el viento empujaba con fuerza, pero Elisa avanzo sujetando la cuerda con ambas manos. Del otro lado encontro una cabana abandonada con simbolos rojos en la puerta y un farol aun util colgando del techo."
                },
                {
                  "type": "text",
                  "value": "Dentro de la cabana habia provisiones secas, una brujula y una pagina arrancada del cuaderno de Tomas. En ella se leia: si llegaste hasta aqui, ya no estas persiguiendome; estas encontrando tu propio camino. Elisa sonrio por primera vez en semanas."
                },
                {
                  "type": "text",
                  "value": "Antes del anochecer escucho un silbido lejano que venia desde la quebrada. No sabia si era Tomas o solo el viento entre las rocas, pero esta vez no importaba. La aventura habia comenzado, y por primera vez la tristeza no era un pozo: era un punto de partida."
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
