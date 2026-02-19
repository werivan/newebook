UPDATE "ebooks"
SET
  "title" = 'La Ciudad y el Eco - Edicion Extendida',
  "description" = 'Ebook narrativo de 10 paginas con audio jerarquico, clips discretos y video contextual.',
  "cover_url" = 'http://localhost:4000/media/images/covers/ciudad-eco-cover.jpg'
WHERE "id" = '11111111-1111-1111-1111-111111111111';

UPDATE "ebook_versions"
SET
  "version_number" = 3,
  "schema_version" = '4.0',
  "json_content" = '{
    "schemaVersion": "4.0",
    "book": {
      "id": "book-city-echo-001",
      "title": "La Ciudad y el Eco - Edicion Extendida",
      "author": "newEbooks Studio",
      "media": {
        "audio": {
          "mode": "ambient",
          "playlist": [
            {
              "trackId": "book-audio-01",
              "url": "http://localhost:4000/media/audio/aberrantrealities-organic-flow-1015-remastered-485950.mp3"
            },
            {
              "trackId": "book-audio-02",
              "url": "http://localhost:4000/media/audio/viacheslavstarostin-chinese-lunar-new-year-465871.mp3"
            }
          ]
        }
      },
      "chapters": [
        {
          "id": "chapter-1",
          "title": "Capitulo I - Estacion Norte",
          "media": {},
          "pages": [
            {
              "id": "page-1",
              "title": "Anden de Niebla",
              "content": [
                {
                  "type": "text",
                  "value": "Nora cruzo el anden con una libreta en la mano. La ciudad parecia respirar por los ductos del metro y cada puerta abria con un segundo de retraso, como si recordara antes de obedecer. En las paredes, las rutas pintadas cambiaban de color con la humedad y nadie parecia notarlo."
                },
                {
                  "type": "text",
                  "value": "El reloj principal estaba detenido en una hora imposible. Aun asi, los pasajeros caminaban con prisa y hablaban de reuniones puntuales. Nora anoto una frase en su cuaderno: la ciudad no es un lugar, es una costumbre."
                },
                {
                  "type": "image",
                  "value": "http://localhost:4000/media/images/covers/scene-anden-7.jpg"
                }
              ],
              "sections": [],
              "media": {}
            },
            {
              "id": "page-2",
              "title": "Pasillo de Cobre",
              "content": [
                {
                  "type": "text",
                  "value": "En el pasillo central, los avisos luminosos repetian rutas antiguas. Nora escucho un sonido breve, delicado, casi como una campana bajo el agua. El eco no asustaba, solo sugeria que alguien caminaba unos metros delante."
                },
                {
                  "type": "text",
                  "value": "Las baldosas formaban un patron circular que no figuraba en los planos oficiales. Cada vuelta del dibujo coincidia con el latido de las luces. Nora se detuvo, conto cinco pulsos y siguio caminando."
                }
              ],
              "sections": [
                {
                  "id": "section-clip-1",
                  "title": "Campana distante",
                  "clip": {
                    "id": "clip-001",
                    "url": "http://localhost:4000/media/clips/diamond_tunes-cinematic-sound-effect-327618.mp3",
                    "restartOnReenter": false,
                    "maxPlaySeconds": 3
                  }
                }
              ],
              "media": {}
            },
            {
              "id": "page-3",
              "title": "Sala de Monitores",
              "content": [
                {
                  "type": "text",
                  "value": "Al entrar a la sala de monitores, Nora encontro una pared de pantallas con imagenes en directo de calles que no existian en ningun mapa. Algunas avenidas aparecian vacias, otras mostraban el mismo autobus pasando una y otra vez."
                },
                {
                  "type": "text",
                  "value": "Una etiqueta escrita a mano decia: no corregir el eco, seguirlo. Nora decidio grabar el hallazgo y guardar cada detalle para la noche, cuando la ciudad bajaba el ruido de fondo."
                }
              ],
              "sections": [],
              "media": {
                "video": {
                  "id": "page-video-1",
                  "url": "http://localhost:4000/media/videos/327101_tiny.mp4",
                  "embedded": true,
                  "autoPlay": false
                }
              }
            },
            {
              "id": "page-4",
              "title": "Puerta Sellada",
              "content": [
                {
                  "type": "text",
                  "value": "Una puerta metalica con inscripciones gastadas bloqueaba el avance. Nora paso los dedos por la superficie y reconocio una secuencia de nombres propios, todos tachados menos uno. El aire olia a lluvia y hierro."
                },
                {
                  "type": "text",
                  "value": "Cuando apoyo el oido, escucho maquinaria en movimiento. No era una fabrica ni un tren, era algo mas lento, mas ceremonioso. Como un mecanismo que piensa antes de girar."
                }
              ],
              "sections": [],
              "media": {
                "audio": false
              }
            },
            {
              "id": "page-5",
              "title": "Subida al Archivo",
              "content": [
                {
                  "type": "text",
                  "value": "La escalera hacia el archivo estaba iluminada por tubos de bajo voltaje. En cada descanso habia cajones de madera con etiquetas numeradas. Nora abrio uno al azar y encontro boletos de viaje emitidos para fechas futuras."
                },
                {
                  "type": "text",
                  "value": "Cada boleto repetia una frase al pie: valido mientras exista el eco. Nora sonrio por primera vez en la noche y guardo uno en su libreta."
                }
              ],
              "sections": [],
              "media": {}
            }
          ]
        },
        {
          "id": "chapter-2",
          "title": "Capitulo II - Torre Invertida",
          "media": {},
          "pages": [
            {
              "id": "page-6",
              "title": "Vestibulo Alto",
              "content": [
                {
                  "type": "text",
                  "value": "El vestibulo alto estaba cubierto de vidrio opaco. Debajo, la ciudad vibraba con un rumor de cables y motores. Nora vio su reflejo deformado en una columna y por un instante no reconocio su propia sombra."
                },
                {
                  "type": "text",
                  "value": "Un ascensor antiguo esperaba con la puerta abierta. Dentro, solo habia un boton sin numeracion y una instruccion: ascenso por memoria."
                }
              ],
              "sections": [],
              "media": {}
            },
            {
              "id": "page-7",
              "title": "Corredor del Viento",
              "content": [
                {
                  "type": "text",
                  "value": "El corredor tenia ventanas estrechas por donde entraba una corriente de aire continuo. Cada rafaga traia un sonido distinto, como si varias estaciones transmitieran al mismo tiempo."
                },
                {
                  "type": "text",
                  "value": "Nora cerro los ojos unos segundos para separar las capas. Entre el ruido, distinguio una voz que pronunciaba su nombre con calma."
                }
              ],
              "sections": [
                {
                  "id": "section-clip-2",
                  "title": "Viento profundo",
                  "clip": {
                    "id": "clip-002",
                    "url": "http://localhost:4000/media/clips/viralaudio-descent-whoosh-long-cinematic-sound-effect-405921.mp3",
                    "restartOnReenter": false,
                    "maxPlaySeconds": 4
                  }
                }
              ],
              "media": {}
            },
            {
              "id": "page-8",
              "title": "Anfiteatro Inverso",
              "content": [
                {
                  "type": "text",
                  "value": "El anfiteatro estaba vacio y, sin embargo, cada asiento parecia ocupado por una presencia silenciosa. En el centro, un proyector encendio por si solo y mostro una avenida desierta con faroles encendidos en pleno dia."
                },
                {
                  "type": "text",
                  "value": "La escena cambiaba de angulo cada pocos segundos, como si alguien guiara la mirada desde otra sala de control."
                }
              ],
              "sections": [],
              "media": {
                "video": {
                  "id": "page-video-2",
                  "url": "http://localhost:4000/media/videos/334302_tiny.mp4",
                  "embedded": true,
                  "autoPlay": false
                }
              }
            },
            {
              "id": "page-9",
              "title": "Mapa Resonante",
              "content": [
                {
                  "type": "text",
                  "value": "Sobre una mesa circular habia un mapa transparente suspendido en el aire. Cada barrio emitia una nota tenue, y al tocar una avenida el tono cambiaba de altura."
                },
                {
                  "type": "text",
                  "value": "Nora comprendio entonces que el sistema completo no movia trenes, movia recuerdos. Quien controlara el mapa podia decidir que olvidar y que repetir."
                }
              ],
              "sections": [],
              "media": {
                "audio": false
              }
            },
            {
              "id": "page-10",
              "title": "Salida al Amanecer",
              "content": [
                {
                  "type": "text",
                  "value": "Al amanecer, Nora salio por una puerta lateral que daba a una plaza silenciosa. El trafico regresaba de a poco y la ciudad parecia normal para cualquiera que mirara sin pausa."
                },
                {
                  "type": "text",
                  "value": "Antes de guardar la libreta, escribio la ultima nota: cuando el eco deja de ser ruido, se vuelve mapa. Y cuando se vuelve mapa, siempre aparece un camino de regreso."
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
