# Test de oposiciones TAI

Web estática (HTML + CSS + JS, sin servidor) para practicar con preguntas tipo test.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube todo el contenido de esta carpeta a la raíz.
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
4. En un par de minutos la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Estructura
- `index.html`, `style.css`, `app.js`: la web y su lógica. No contienen preguntas.
- `preguntas/temas.js`: los 34 temas del temario (4 bloques).
- `preguntas/test1.js`: preguntas del Test 1. Un archivo por test.
- `img/`: imágenes de los supuestos.

## Corregir una pregunta
Abre el archivo del test y busca su `id` (por ejemplo `T1-045`) o su referencia en el PDF
(`PP-45` = Primera parte, `S1-4` = Supuesto I, `S2-7` = Supuesto II, `-R` = reserva).
Cada pregunta es una llamada `q(id, ref, bloque, tema, enunciado, opciones, correcta)`.

- `correcta`: letra de la plantilla oficial (`"a"`, `"b"`, `"c"`, `"d"`) o `"ANULADA"`.
- `bloque`: `"I"`, `"II"`, `"III"`, `"IV"` o `"INDEFINIDO"`. Para localizar las pendientes, busca `INDEFINIDO`.
- `tema`: número del tema dentro del bloque (ver `temas.js`) o `null` si no está claro.
- En enunciados, el código va entre líneas `<<<` y `>>>`.

## Añadir el Test 2 o el 3
Crea `preguntas/test2.js` con el mismo formato que `test1.js` (cambiando `id: "test2"`) y
descomenta su línea `<script>` en `index.html`.
