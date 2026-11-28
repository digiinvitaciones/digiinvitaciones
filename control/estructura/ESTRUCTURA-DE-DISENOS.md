# Estructura fija para armar diseños · DIGI INVITACIONES

Este es el "molde" de todos los diseños, igual que el panel y la página tienen el suyo.
Junta **todas** las reglas que Sandra fue marcando (memoria del proyecto + skill de estilo, hasta el 28/11/2026).
Si dos reglas viejas chocan, manda la más nueva; las que quedaron viejas están en "Reemplazadas" al final.

Archivos de esta carpeta:

| Archivo | Para qué sirve |
|---|---|
| `ESTRUCTURA-DE-DISENOS.md` | Este manual: las reglas en orden de armado. |
| `ficha-diseno.json` | La ficha que se completa **antes** de diseñar (sale de la portada). |
| `base.html` | La invitación web base: secciones obligatorias, espaciado, efectos y datos en `EV`. Se copia y se cambia solo la ficha de estilo. |
| `revisar-estructura.js` | Chequeo automático de la estructura en todas las webs (demos y muestras). |

---

## 0. Orden de trabajo (siempre el mismo)

1. **Portada primero.** Imagen 9:16 de Canva Pro (1080×1920), sin personas, sin letras, mitad de arriba (o zona definida) libre para el texto. Nada dibujado a mano por código para el objeto principal.
2. **Ficha** (`ficha-diseno.json`): paleta, letras y efecto **sacados de esa portada**. Ningún color que no esté en la imagen o en el dorado oficial.
3. **Plantilla del panel** (TEMPLATES): JPG, PDF y video salen de acá (`img + noCard + zone + coverY`, con su `look`).
4. **Web**: copiar `base.html` a `demos/<carpeta>/`, poner `cover.jpg` y cambiar solo el bloque `FICHA` del CSS y el `EV`.
5. **Catálogo**: tarjeta = `img/t-<plantilla>.jpg`, código corto nuevo al final de `codigos.js`, grupo nena/varón/neutro.
6. **Muestras**: `node control/generar.js ...` (JPG, PDF, video, web con sello).
7. **Chequeo**: `node control/revisar.js` y `node control/estructura/revisar-estructura.js`. Se publica solo con todo en ✓.
8. **Mostrar a Sandra** en celular antes de publicar. Una captura de ella vale más que mi prueba.

---

## 1. Los 5 formatos son LA MISMA invitación

Tarjeta del catálogo, JPG, PDF, video y web: misma imagen principal arriba, mismo fondo, misma paleta, mismas letras, mismo estilo.
Si la portada es violeta con corona, la web no puede ser azul. Si no, Sandra se decepciona.

| Formato | Qué lleva | Reglas |
|---|---|---|
| **Tarjeta catálogo** | `img/t-<plantilla>.jpg` | Es la portada REAL, nunca una maqueta inventada ni captura de la web. |
| **JPG** | Lo esencial: título del evento, nombre grande, fecha, hora, lugar y dirección con **íconos** | Sin frase, sin padres. Look según evento (abajo). |
| **PDF** | Igual que el JPG + botones que funcionan | Maps, Waze, confirmar por WhatsApp y agendar. En el catálogo se ve como imagen (`-pdf.jpg`), nunca abrir el PDF. |
| **Video** | El JPG animado | Texto que aparece de a poco con brillos. Sin música. |
| **Web** | La invitación completa (`base.html`) | Ver punto 3. |

**Look de JPG/PDF/video por evento** (`look` en TEMPLATES): `premium` 15 y 18 años (MIS + número gigante metalizado, nombre con brillo, barra de íconos); `editorial` bodas (nombres apilados, & dorado grande, fecha 17·04·27, tres íconos en círculo); `fiesta` infantiles ("¡Mi cumple!" gordo, número 3D, nombre en pincelada, "¡Te espero!").

---

## 2. Ficha de estilo (sale de la portada)

- **Paleta**: 3 colores tomados de la imagen (`fondo`, `tinta`, `acento`) + el dorado oficial.
- **Dorado oficial** (el del catálogo): `#b8913f #f6dc94 #d6ae5a #f3d58c #b38a3a`. **Nunca** el cobrizo (`#c98f48 #e2b676 #f7dcae`).
- **Letras** (3 como máximo):
  - Nombre: caligráfica (Great Vibes / Allura) en gala; redonda gorda (Fredoka) en infantiles.
  - Títulos: serif (Cormorant Garamond / Playfair Display).
  - Etiquetas: sans chica con espaciado (Montserrat). En vanguardia se puede sumar una monoespaciada tipo "pase VIP".
- **Fondo de toda la web** = la misma portada muy suavizada (fija detrás).
- **Estilos por evento**: gala (15, bodas, 18) azul noche/negro/violeta con oro, esquinas casi rectas; delicados (bautismo, baby shower) pasteles con oro, botones redondeados finos; infantiles con color y juego pero acabado premium.
- **Prohibido**: diseños oscuros tipo "velorio" (velas, bordó-negro, salón oscuro), rosa chicle, neón chillón (salvo versión neón pedida), emojis como íconos, clipart, glitter, confeti de colores en gala.

---

## 3. Web: secciones obligatorias (en este orden)

Cada sección ocupa **una pantalla** (`min-height: 86svh`), centrada, con mucho aire. Una idea por pantalla.

| # | Sección | Obligatoria | Detalle |
|---|---|---|---|
| 1 | **Portada** | Sí | Misma imagen de la tarjeta. Título del evento, **nombre completo y grande** (nunca cortado), botón "Tocá para abrir" en la zona libre. |
| 2 | **Bienvenida** | Sí | Frase corta + nombre otra vez grande (el nombre es protagonista también adentro). |
| 3 | **Cuenta regresiva** | Sí | Fecha chica arriba, números grandes con anillos. Nunca chicos. |
| 4 | **La celebración** | Sí | Lista vertical con íconos: fecha, hora, lugar, dirección. Botones **Google Maps y Waze lado a lado**. |
| 5 | **Calendario** | Sí | Mes con el día marcado. **"Agendar en mi calendario" debajo** del calendario (botón aparte). |
| 6 | **Cronograma** | Opcional | Puntos dorados que se encienden al scrollear. |
| 7 | **Vestimenta** | Opcional | Texto + paleta de colores. |
| 8 | **Regalos** | Opcional | Alias con botón "Copiar". |
| 9 | **Confirmar asistencia** | Sí | Acordeones **cerrados al inicio**, de a uno; si no asiste se ocultan "Quiénes vienen" y "Alergias". Envía por WhatsApp. |
| 10 | **Cierre / despedida** | Sí | "¡Te esperamos!", nombre, espectáculo final fino (fuegos o destellos). Clase `reveal end`. |
| 11 | **Pie** | Sí | "CREADA CON / DIGI INVITACIONES" con link a `https://digiinvitaciones.github.io/digiinvitaciones/` (nunca Floot). Único aviso de marca. |

**Por ahora NO van:** galería de fotos, "Tu foto", música (excepción: Web Premium de bodas), nombres de padres o padrinos.

---

## 4. Espaciado y texto

- Secciones: `min-height:86svh`, padding `max(14vh,96px)` arriba y `max(14vh,140px)` abajo.
- Nada amontonado ni recargado. Separadores rectos (nunca nubecitas repetidas).
- **Nada desborda**: nombres con `fitBox` (se achican solos), números con `font-variant-numeric: lining-nums`, grillas con `minmax(0,1fr)`, secciones con `overflow-x: clip`.
- Probar en **260×560** (celu de Sandra con letra grande), 320, 360, 390, 430 y compu 1366×768. Probar con nombre larguísimo y dirección larga.
- Nombre cursivo con padding a los costados (el degradé corta la primera letra si no).
- Recuadros de formulario: fondo blanco cálido, borde dorado marcado, letra oscura. Botones con esquinas suaves (18–22 px), mismo alto, brillo dorado suave.

---

## 5. Efectos permitidos

**Al scrollear**: cada sección entra con un efecto distinto, en rotación (`fold`, `zoom`, `izq`, `blur`, `der`), y sus partes de a una. Que dé tiempo a leer.

**Sí** (finos, de nivel): luces bokeh suaves, destellos que pasan, brillo holográfico/tornasol (con giroscopio), foil dorado, tarjeta que gira 360°, tipografía cinética, firma que se escribe, mini fuegos artificiales al tocar botones, pétalos o partículas temáticas.

**Condiciones de toda partícula**: chica, semitransparente, **por detrás del texto** (canvas `z-index:0`, contenido `z-index:1`), de un color que contraste con el fondo, liviana para el celu, y respetar "reducir movimiento".

**NUNCA**: rayos de sol que giran; estrellitas simples al tocar o estela al mover el mouse ("truchas"); efectos demasiado rápidos; humo pesado o 3D/WebAR que no quede perfecto; aperturas dibujadas por código (telón, sobre, libro, puerta): si hay apertura, se hace con capas de Canva o no se hace.

---

## 6. Sello de muestra

- Solo en lo que se ve en el catálogo (demos y `muestras/`). Lo que se entrega al cliente va **sin sello** (se borra el bloque `<!--WM--> ... <!--/WM-->`).
- **Sin marco de muestra** (decisión de Sandra, 28/11 noche, como la competencia): ni marco, ni diamantes, ni etiquetas, ni bandas. En las webs solo va el logo "MUESTRA" al final de la página (`#digiSeal`) + aviso al tocar botones. En el catálogo, tarjetas y visor van limpios. `revisar.js` falla si vuelve el marco.
- La Muestra que el panel le manda al cliente con sus datos reales **sí** lleva su sello de agua (no tocar).
- Protección real: datos de ejemplo, botones de muestra que no salen de la página ("Esto es una muestra: en tu invitación funciona de verdad"), sin guardar/arrastrar/descargar.
- Datos de ejemplo: nena Valentina, varón Mateo, neutro **"Nombre"**, dirección "Av. Libertador 1234, San Juan". Nunca direcciones de series ni de relleno, nunca marcas (Toy Story, Cars, Minecraft, Fortnite…).

---

## 7. Catálogo, panel y venta (no romper)

- Códigos cortos (`codigos.js`): nunca cambiar ni reutilizar; los nuevos van al final.
- No tocar `precios.js`. Precios: JPG 6.000, PDF 8.000, Video 10.000, Web 22.000 (bodas y 15: 28.000), Web Premium solo bodas 36.000.
- Pestañas y acordeones **siempre cerrados** al iniciar (diseños, catálogo, panel).
- Panel: el diseño nuevo tiene su `FILLS` en `panel/web-inv.js` y no le queda ningún dato de ejemplo al completarlo.
- Diseños que no se tocan: "Batalla gamer" (solo nombre y links).

---

## 8. Checklist antes de mostrar (manual)

- [ ] Portada de Canva, sin personas ni letras, zona libre para el texto.
- [ ] Tarjeta, JPG, PDF, video y web son la misma invitación (imagen, paleta, letras).
- [ ] Nombre completo y grande en portada y adentro; nada cortado en 260 px.
- [ ] Secciones 1-5, 9, 10 y 11 presentes y en orden; una por pantalla.
- [ ] Maps y Waze lado a lado; Agendar debajo del calendario.
- [ ] Acordeones cerrados al iniciar.
- [ ] Efectos permitidos, por detrás del texto; sin rayos ni estrellitas al tocar.
- [ ] Dorado oficial; nada cobrizo.
- [ ] Sin fotos, sin padres, sin marcas, dirección de muestra correcta.
- [ ] Sello que no tapa nada; se quita al entregar.
- [ ] `revisar.js` y `revisar-estructura.js` en ✓.
- [ ] Mismo arreglo aplicado a **todos** los diseños y formatos, no solo al nombrado.

---

## Reemplazadas (no usar más)

- Dorado cobrizo `#c98f48 / #e2b676 / #f7dcae` del skill viejo → ahora dorado del catálogo.
- Estrellitas al mover el mouse o tocar → eliminadas (28/11).
- Pie con link a Floot → ahora link a GitHub Pages.
- Recuadro de vidrio esmerilado detrás del texto → eliminado (texto directo sobre el fondo).
- Bandas esmeriladas, marco dorado, diamantes y etiquetas del sello de muestra → eliminados (28/11): solo logo MUESTRA al final.
- "Tienda 100% automática" y textos de Floot → por ahora se vende por WhatsApp (seña 50%).
