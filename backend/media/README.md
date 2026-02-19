# Media Backend

El backend expone archivos estaticos desde:

- `GET /media/*`

Carpetas para subir assets:

- `media/audio/book` (narrativa nivel libro)
- `media/audio/chapters` (narrativa nivel capitulo)
- `media/audio/pages` (narrativa nivel pagina)
- `media/clips` (clips por seccion)
- `media/videos/pages` (video de pagina)
- `media/videos/sections` (video de seccion)
- `media/images/covers` (portadas e imagenes)

Ejemplos de URL final:

- `http://localhost:4000/media/audio/book/intro.mp3`
- `http://localhost:4000/media/audio/chapters/ch1.mp3`
- `http://localhost:4000/media/audio/pages/p1.mp3`
- `http://localhost:4000/media/clips/section-1.mp3`
- `http://localhost:4000/media/videos/pages/p1.mp4`
- `http://localhost:4000/media/videos/sections/s1.mp4`
- `http://localhost:4000/media/images/covers/ebook-demo.jpg`
