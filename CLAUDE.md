# Valentin Motors — Microsites de coches en venta

## Qué es este proyecto

Microsites editoriales de lujo para la venta de coches Porsche de colección. Cada coche tiene su propia página HTML independiente con diseño cinematográfico (fondo negro, tipografía editorial, galerías a pantalla completa). El `index.html` es el catálogo general con tarjetas de acceso a cada ficha.

Valentin Motors es especialista Porsche desde 1979. El tono es contenido, preciso y editorial — nunca comercial ni exagerado.

---

## Estructura de archivos

```
/
├── index.html              — Catálogo de coches (6 tarjetas)
├── ruf.html                — Porsche 997 RUF Kompressor R
├── 356.html                — Porsche 356 B Cabriolet 1960
├── CLAUDE.md               — Este archivo
├── design_system.md        — Sistema de diseño completo
├── contenido_web.md        — Notas generales de contenido
│
├── img/
│   ├── ruf/                — Fotos del RUF (JPG, ~300–500 KB)
│   │   ├── hero.jpg
│   │   ├── exterior1–5.jpg
│   │   ├── interior1–4.jpg
│   │   ├── close-up1–4.jpg
│   │   └── jordi.jpg
│   └── 356/                — Fotos del 356 (JPG, ~300–460 KB)
│       ├── hero.jpg
│       ├── exterior1–5.jpg
│       ├── interior1–3.jpg
│       └── close-up1–3.jpg
│
└── docs/
    ├── design_system.md    — Design system (fuente de verdad visual)
    ├── ruf.md              — Ficha de contenido del RUF
    ├── porsche_356_b_cabriolet.md  — Ficha de contenido del 356
    ├── Web/
    │   ├── ruf/            — Fotos en alta del RUF (PNG, originales)
    │   └── 356 cabrio/     — Fotos en alta del 356 (PNG, originales)
    └── coches/
        └── porsche_356_b_cabriolet_fotos/  — WebPs originales del 356
```

---

## Cómo añadir un coche nuevo

Checklist para incorporar cada nuevo vehículo:

### 1. Preparar el contenido
- Leer la ficha del coche en `docs/<nombre_coche>.md`
- Identificar: modelo, año, km, color exterior, interior, precio, historia, specs

### 2. Elegir el color de realce
- Cada coche tiene un color de realce único que reemplaza el verde del RUF
- El verde del RUF es: `--green-deep: #003E2C` / `--green-brit: #004225`
- El gris plata del 356 es: `--silver-deep: #4A5057` / `--silver-brit: #5A636B`
- El color de realce se usa en: cursor dot, stat box highlight, shimmer-line (no — esa es siempre bronce)
- El bronce `#B28A5B` y el amarillo `#D9A400` son constantes en todos los coches
- Elegir el color en función del color exterior del coche (relacionado pero no idéntico)

### 3. Redimensionar las fotos
- Fuente: `docs/Web/<carpeta del coche>/` (PNG en alta)
- Destino: `img/<slug>/` (JPG redimensionados)
- Herramienta: `sips` (macOS nativo)
- Comando para cada imagen:
  ```bash
  sips -s format jpeg -s formatOptions 85 -Z 1400 "origen.png" --out "img/<slug>/destino.jpg"
  ```
- Nomenclatura estándar: `hero.jpg`, `exterior1–N.jpg`, `interior1–N.jpg`, `close-up1–N.jpg`
- Tamaño objetivo: < 500 KB por imagen

### 4. Crear la página HTML
- Copiar `356.html` (o `ruf.html`) como base: `cp 356.html <slug>.html`
- Cambiar en el CSS las variables de color de realce (`--silver-deep`, `--silver-brit` o equivalentes)
- Actualizar todas las rutas `img/<slug>/`
- Adaptar todo el contenido de texto a la ficha del coche:
  - Hero: título, claim, eyebrow
  - Intro: párrafos editoriales + tabla de datos rápidos
  - Galería: 5 slides con captions
  - Engineering: stats (potencia, par, cilindrada, velocidades) + texto + tags
  - Restauración/Kit: 4 categorías con items
  - Exterior: texto editorial + grid de close-ups con captions
  - Interior: grid de fotos + texto editorial
  - Provenance (timeline): 3 hitos documentados
  - Specs: tabla completa
  - Jordi Review: opinión + pros/contras
  - Closing: frase de cierre + precio
  - Footer: modelo · color · precio
- Actualizar el JS: rutas de `img0.src` e `img1.src`

### 5. Actualizar `index.html`
- Buscar el placeholder correspondiente (por orden de posición)
- Reemplazar `<div class="car-card ...">` por `<a href="<slug>.html" class="car-card available ...">`
- Añadir imagen: `<img src="img/<slug>/exterior1.jpg" ...>`
- Cambiar badge a `badge-available`
- Añadir nombre, año/km/color, descripción corta, precio y enlace

### 6. Commit y push a GitHub
Después de cada cambio relevante (nuevo coche, corrección de contenido, ajuste de diseño):

```bash
git add -A
git commit -m "Add <slug>: Porsche <modelo> <año>"
git push
```

Ejemplos de mensajes de commit:
- `Add 356: Porsche 356 B Cabriolet 1960`
- `Fix ruf: correct gallery overlay`
- `Update index: add 993 card`
- `Content: update 356 tonneau copy`

El repositorio está en GitHub. Cada push actualiza la versión publicada. Hacer commit y push al terminar cada sesión de trabajo, no acumular cambios sin publicar.

### 7. Alta en Squarespace (valentinmotors.es)
Panel del blog «Porsche en venta»: `https://valentinmotors.squarespace.com/config/pages/61b091ed63390f1a1b618498`. Hacerlo después del push, cuando la ficha ya responda en Railway.

1. Duplicar un post reciente (menú `···` > Duplicar)
2. Configuración > Contenido: imagen destacada (`img/<slug>/hero.jpg`), extracto (línea de código `año · color en inglés · 📍ciudad` y un párrafo) y **URL de la publicación** = slug de `sitio/` (la copia trae la del post original con un sufijo aleatorio). La ciudad no está en las fichas: preguntarla. Guardar
3. Editor > bloque de código: cambiar solo `VM_CAR_TITLE`, `VM_CAR_PAGE_TITLE`, `VM_CAR_IFRAME_URL` (`https://valentin.up.railway.app/<ficha>.html?embed=1`) y `VM_CAR_DESCRIPTION`. Guardar
4. **Título del post (workaround)**: el propio bloque de código oculta la cabecera y el cambio de título no se guarda, aunque se fuerce a mostrarlo. Hay que desactivar el código:
   - En el bloque de código, activar **Mostrar el código fuente** (queda como texto, no se ejecuta)
   - Guardar, Salir, recargar la página y volver a Editar
   - Cambiar el título, ya visible, y Guardar
   - Desactivar **Mostrar el código fuente** y Guardar
5. Publicar y comprobar `https://www.valentinmotors.es/porsche-en-venta/<slug>`

No publicar nunca con «Mostrar el código fuente» activado.

---

## Design system

Ver `design_system.md` para todos los detalles visuales. Resumen:

- **Fondo**: `#0B0B0B` (negro carbón)
- **Tipografías**: Inter (body), IBM Plex Mono (datos técnicos y labels)
- **Bronce**: `#B28A5B` — acento cálido universal (shimmer lines, labels, badges)
- **Color de realce**: específico de cada coche (reemplaza el verde del RUF)
- **Tono verbal**: contenido, preciso, editorial. Sin exclamaciones, sin lenguaje de concesionario
- **Puntuación**: no usar guiones largos (—) en los textos. En español se sustituyen por coma, punto y coma o dos puntos según el contexto
- **Overlays**: solo en hero y closing. En galería y grids de fotos: sin oscurecimiento (o mínimo en captions)

---

## Notas activas

### Porsche 356 B Cabriolet (356.html)
1. **Motor no matching**: el motor 800.350 corresponde a su época pero no es el original de fábrica — ya indicado en la ficha con precisión
2. **Tonneau cover**: la fuente escribe "tuneeau" — normalizado a "tonneau cover" en la web
3. **100 km**: aparece como kilómetros desde restauración — validar con Valentin si es el dato comercial correcto
4. **Garantía**: unificada como "garantía mecánica de motor y caja de cambios, 12 meses"
5. **Carrocería KAAN**: es KAAN, el especialista austriaco. No es Karmann. Confirmado por Enric el 2026-09-01; queda cerrado, no volver a plantearlo
6. **356 B 1600 S (T5), 75 hp, chasis 153.320** (2026-12-16, rectificado por Enric; la web decía 90 hp). El régimen y el par (5.000 rpm, 117 Nm a 3.700) son cifras de catálogo del 1600 S. 75 hp confirmado de nuevo por Enric tras avisarle de que el n.º de motor 800.350 parece de la serie Super 90: queda cerrado

### Porsche 997 RUF Kompressor R (ruf.html)
1. **Archivo fotográfico** (2026-10-06, ampliado 2026-10-14): 73 fotos extra (`docs/coches/ruf/extras` y `extras2`, sesión "mottatrece") en `img/ruf/extras/` (1400 px) y `img/ruf/extras/mini/` (900 px), en seis grupos: exterior, detalles, maletero, motor, interior, cabina. Están en `ruf.html` (sección `#fotografias`, con visor propio) y en `sitio/` (bloque `fotografias` del JSON, seis idiomas). Los textos de `ruf.html` se generaron desde el JSON en castellano: si se cambian, cambiar los dos
2. **Kilómetros**: el cuentakilómetros de las fotos marca 52.665 km; la ficha dice 52.492. Validar con Valentin cuál es el dato comercial

### Porsche 911 Carrera 2.8 RSR Tribute (911rsr.html)
1. Añadido el 2026-11-26. Ficha fuente en `docs/coches/porsche_911_rsr/` junto con las fotos originales. En `sitio/` tiene ficha en seis idiomas (slug `porsche-911-carrera-2-8-rsr-tribute`), traducida a mano. Segundo en el catálogo, detrás del RUF. Sale en la landing del 911 clásico
2. **Es un homenaje, no un RSR de fábrica**: así se dice en la web
3. **Sin año, kilómetros ni precio**: la ficha no da año ni kilometraje; precio a consultar. No inventarlos
4. **Neumáticos fuera de la web**: la ficha da 18/60 R15 y 26/61 R15 (TB5R), pero en las fotos se lee 245/45 ZR 16. Validar con Valentin neumáticos y diámetro de llanta (la web dice 9J y 11J x 15)
5. **Vías fuera de la web**: la ficha da "360 / 1.342 mm", la delantera es errónea
6. **Color "gris azulado"** e interior en pata de gallo: salen de las fotos. Validar el nombre comercial
7. **Sin opinión de Jordi**: la ficha no la trae y no se inventa

### Porsche 997.1 Carrera 4S Tiptronic 2006 (997c4stiptronic.html)
1. Añadido el 2026-11-20. Ficha fuente en `docs/porsche_997_1_carrera_4s_tiptronic_2006.md`; fotos originales en `docs/Web/997.1 Carrera 4S Tiptronic 2006/`. En `sitio/` tiene ficha en seis idiomas (slug `porsche-997-carrera-4s-tiptronic-2006`), traducida a mano. Tercero en el catálogo, detrás del RUF y del 911 RSR Tribute
2. **No confundir** con el 997.1 Carrera 4S Tiptronic vendido (`997tiptronic.html`, slug `porsche-997-carrera-4s-triptronic`, 2007, Negro Z4): son dos coches distintos
3. **3,8 L / 355 CV / 400 Nm**: cifras de catálogo del Carrera 4S 997.1, no vienen en la ficha
4. **Interior "cuero beige"**: sale de las fotos; la ficha solo dice tapicería delantera en cuero (983). Color exterior: la ficha da el código 041 sin nombre, en la web va como "Negro 041"
5. **Sin opinión de Jordi**: la ficha no la trae y no se inventa
6. **Reservado** (2026-12-02): badge y precio tachado en `index.html`, aviso en hero y cierre de la ficha, sin CTA; en `sitio/`, estado reservado en los seis JSON

### Porsche Boxster S 987 manual 2005 (boxster987.html)
1. Añadido el 2026-11-20. Ficha fuente en `docs/porsche_boxster_s_987_manual.md`; fotos originales en `docs/Web/Boxster S 987 Manual/`. En `sitio/` tiene ficha en seis idiomas (slug `porsche-boxster-s-987-manual-2005`), traducida a mano. Sale en la landing del 987
2. **Precio 36.500 €**: puesto por Enric el 2026-11-27 (la ficha lo daba a consultar)
3. **3,2 L / 280 CV / 320 Nm / 6 velocidades**: cifras de catálogo del Boxster S 987, no vienen en la ficha. El código de motor de la ficha (9626) es el del motor original y no está en la web, porque lleva motor nuevo de 2026
4. **Color "Plata 92T"** e **interior gris**: el código sale de la ficha, el nombre y el interior de las fotos. Validar con Valentin el nombre comercial del color
5. **Sin opinión de Jordi**: la ficha no la trae y no se inventa

### Porsche 997.1 Carrera Coupé Tiptronic 2006 (997carrera.html)
1. Ficha fuente en `docs/porsche_997_1_carrera_coupe_tiptronic_2006.md`; fotos originales en `docs/Web/997carrera/`. En `sitio/` tiene ficha en seis idiomas (slug `porsche-997-carrera-coupe-tiptronic-2006`), traducida a mano. Cuarto en el catálogo
2. **3,6 L / 325 CV / 370 Nm**: cifras de catálogo del Carrera 997.1, no vienen en la ficha. Confirmadas por Enric el 2026-10-24; queda cerrado
3. **Códigos 022 y 233**: la ficha los da sin descripción legible; no están en la web. La ficha Partslink24 tiene una segunda página que no tenemos: no añadir equipamiento sin ella, y no mencionarlo nunca en la web
4. **Sin opinión de Jordi**: la ficha no la trae y no se inventa
5. **113.244 km**: lectura del cuadro en las fotos. Confirmar con Valentin que sigue siendo la actual

### Porsche 991 Carrera S Cabrio y 997.1 Carrera 4S Tiptronic
- Vendidos (2026-10-06). Fuera del catálogo; `991scabrio.html` y `997tiptronic.html` se quedan marcados como vendidos. En `sitio/` siguen sus fichas con estado vendido en seis idiomas

### Porsche 911 Carrera 3.2 Coupé 1984
- Vendido (2026-11-20), tras estar reservado. Fuera del catálogo de `index.html`; `911carrera32.html` se queda marcado como vendido. En `sitio/` sigue su ficha con estado vendido en seis idiomas (slug `porsche-911-carrera-3-2-coupe-1984`, traducida a mano: no copiar etiquetas de las fichas con traductor automático)

### Porsche 997.1 Carrera 4S manual
- Vendido (2026-09-26). Fuera del catálogo; `997.html` se queda marcado como vendido. En `sitio/` sigue su ficha con estado vendido

### Coches vendidos: nunca borrar el HTML
- Cada ficha está incrustada en su página de valentinmotors.es (`/porsche-en-venta/<slug>`) con un iframe a `valentin.up.railway.app/<ficha>.html?embed=1`. Borrar el HTML deja esa página en blanco (404)
- Al vender: quitar la tarjeta de `index.html` y marcar la ficha como vendida (aviso «Vehículo vendido» en hero y cierre, precio tachado, nota y botón de contacto). Las fotos de `img/` tampoco se borran

---

## Sitio Astro (`sitio/`)

El sitio publicado ya no son los microsites de la raíz sino la app Astro de `sitio/` (seis idiomas, `npm run build` con validadores). Notas que no se deducen del código:

### Landings por generación (`ocasion-<gen>`)
- Una por modelo (22): 356, 911 clásico, 930, 964, 993, 996, 997, 991, 992, 986, 987, 981, 718, 912, 914, 924, 928, 944, 968, Cayenne, Macan, Panamera. Sin Taycan a propósito.
- Slug ES `porsche-<gen>-de-segunda-mano`: "segunda mano" se busca 9 veces más que "ocasión" y 17 más que "en venta" (Trends España, sept. 2026). No renombrar.
- Los coches se asignan por el slug de la ficha (`src/datos/generacion.ts`). El RUF cuenta como 997. Un coche nuevo aparece solo en su landing.
- Para añadir una generación: ruta en `routes.ts`, tipo en `generacion.ts` si es un número nuevo, y los seis JSON `ocasion-<gen>[.idioma].json` con la misma estructura (intro, qué revisamos, comprar).
- No van en el menú: las enlazan el catálogo, las migas de cada ficha, el pie y entre sí.

---

### Aparición de los h1
- Todos los h1 del sitio entran con el efecto del hero de la home (máscara + onda de color): `src/scripts/titulares.ts`, que carga GSAP solo si hay h1. Quedan fuera la home (lo hace `home.ts` con el mismo módulo) y la PA10/01 (`.p10`, animación propia).

### Home en seis idiomas
- La maqueta está en `src/components/Home.astro`; `pages/index.astro` (es) y `pages/[lang]/index.astro` (los otros cinco) solo la llaman.
- Los textos están en `src/datos/home.ts`, traducidos a mano. Los `home.<idioma>.json` de Squarespace ya solo aportan las fotos de las generaciones: sus textos eran de traductor automático.
- Las reseñas de Google se quedan como están; se traducen la fecha («hace 2 meses») y el «4 reseñas · 1 foto» de debajo del nombre.

### PA10/01 en seis idiomas
- Los textos de la página están en `src/datos/pa10.ts` y el componente `Pa10.astro` recibe el idioma. Título, descripción y secciones van en `build-pa10-01[.idioma].json`, como el resto de páginas.
- Género: el PA10/01 en castellano, catalán y alemán; la PA10/01 en francés e italiano (sigue al 911 de cada idioma).
- Las cifras mecánicas siguen siendo de ejemplo, con el aviso traducido en los seis idiomas.

### Colecciones (asesoría a coleccionistas)
- Página de servicio nueva (2026-10-23), ruta `colecciones` (`/colecciones-porsche`), con la plantilla común: `colecciones[.idioma].json`. Los seis idiomas están escritos a mano.
- En el menú de Servicios (desde 2026-10-23, a petición de Enric). Además la enlazan los servicios relacionados de Storage, inspección pre-compra y restauraciones, y el pie del catálogo («¿Buscas una unidad concreta?»).
- Fotos en `img/colecciones/` (WebP a 720/1280/1600), sacadas de `docs/colecciones`. A la de cierre se le recortó una marca de agua.
- Confirmado por Enric el 2026-10-23: la revisión se hace donde esté la colección, la búsqueda incluye el extranjero y no se publica precio (propuesta por escrito tras la primera conversación).

### Quiénes somos en seis idiomas
- Rehecha el 2026-10-20 con el texto y las fotos de `docs/about_us` (fuera de git; las fotos optimizadas están en `img/nosotros/`). El castellano es el del documento, tal cual; los otros cinco, traducidos a mano.
- Como la PA10/01: maqueta propia en `src/components/Nosotros.astro`, textos en `src/datos/nosotros.ts`. Los `quienes-somos[.idioma].json` guardan meta y el mismo texto en plano para los validadores: si se cambia el texto, cambiar los dos.
- Para cambiar una foto (Valentín Ibán, Jordi, Olga o el equipo), sustituirla en `img/nosotros/` con el mismo nombre y los mismos anchos.
- Fotos actuales (2026-12-02): las de la sesión mottatrece (`docs/web fotos 3 mottatrece`, las marcadas con «_»), salvo la de Valentín, que es `taller01.jpg` de Squarespace recortada a 4:5. Las parejas `equipo-01` a `04` van tras «Nuestro equipo» y tras los talleres; `olga-jordi` junto a «Relación con el cliente». El fondo del cierre pasó a `taller-911-colores.jpg` para no repetir la foto de Valentín
- En las páginas de servicio, una foto nueva se añade sin quitar ninguna, salvo que Enric diga lo contrario. Madrid usa `fotosGrandes` en sus secciones con varias fotos: no quiere fotos pequeñas
