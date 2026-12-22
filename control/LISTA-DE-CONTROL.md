# Lista de control de DIGI INVITACIONES

Antes de publicar, recorrer esta lista **en todos los eventos, diseños y formatos**: tarjeta del catálogo, JPG, PDF, imagen animada, web y panel. Cuando Sandra marca un error en un diseño, la corrección se aplica en todos, no solo en el que nombró.

## Cómo revisar

```
python3 -m http.server 8811 &                                  # desde la carpeta del repo
node control/generar.js http://localhost:8811/panel/ . [ids]   # rehace las muestras (sin ids: todas)
node control/revisar.js                                        # revisión automática
```

Se publica recién cuando `revisar.js` muestra **"✓ Todo cumple la lista de control."**

## Reglas

**Coherencia**
- La tarjeta del catálogo, el JPG, el PDF, el video y la web de un mismo diseño muestran la misma invitación.
- Las webs del catálogo toman su JPG, PDF y video de una plantilla del panel (`DEMO_PAIR`), nunca de capturas de la página.
- El PDF va en VARIAS HOJAS que se pasan hacia abajo (Sandra eligió la opción B, 28/11): 1 portada del diseño SIN fecha/hora/lugar, 2 Cuándo + "Agendar" + vestimenta, 3 Programa, 4 Dónde + Google Maps y Waze, 5 Confirmá por WhatsApp + regalos, 6 Despedida como el cierre de la web (imagen de la portada, "¡Te espero!"/"¡Los esperamos!", frase cálida según el evento, nombre grande y fuegos finos; aprobada por Sandra 29/11). La hoja 5 ya no lleva "¡Te espero!". Nada se repite entre hojas. Usa solo los datos que ya se cargan; si falta un dato, esa parte u hoja no sale. Código: `pdfHojas()` en panel/index.html. En el catálogo, `<id>-pdf.jpg` muestra las hojas una debajo de la otra y el visor las deja deslizar.
- La imagen animada (10 s) queda como siempre: el texto aparece de a poco, con brillos.
- (3/12, Sandra) El **Video** es un formato aparte (20.000, antes 24.000): dura ~45 s (muestras/d/<plantilla>-video.mp4) y sigue las escenas del PDF: portada animada, cuándo, programa, dónde, confirmá y despedida, ~8 s cada una para leer. Transiciones finas (velo de luz, círculo dorado, cortina de luz), brillo que recorre las letras, luces chiquitas por detrás del texto. Sin botones (en un video no se tocan). Lleva la música de piano suave (panel/musica-video.m4a), sin sonidos agudos. Nada de estrellitas sueltas ni rayos que giran.

**Contenido de muestra**
- Sin fotos de personas, ni de IA ni reales. Los dibujos de la temática sí van.
- Galerías con fotos o recuadros de "Tu foto": ocultas por ahora.
- Sin nombres de padres ni de padrinos.
- Los diseños neutros dicen "Nombre", sin nombre de nena ni de varón.
- El JPG lleva solo lo esencial.
- No se nombran marcas (Toy Story, Minecraft, Cars, etc.).

**Estilo**
- Dorado oficial (el del catálogo): #b8913f, #f6dc94, #d6ae5a, #f3d58c y #b38a3a. Nunca el cobrizo (#c98f48, #e2b676, #f7dcae).
- Sin recuadros de vidrio esmerilado sobre los diseños: el texto va directo sobre el fondo.
- Texto nunca encimado ni cortado. Los nombres de portada entran completos.
- (6/12, Sandra) Texto SIEMPRE sobre zona limpia y con aire: nunca encima de nubes, ondas, cunas, estrellas, brillos ni dibujos. Se controla solo con `control/texto-limpio.js` (lo corre revisar.js) en cada plantilla nueva: si el `zone` de la plantilla pisa el dibujo, se corre la zona, no se achica el dibujo.
- Sello de muestra suave: una firma chica.
- Nunca usar el efecto de rayos de sol que giran en las portadas, ni en ningún lado. Usar otros efectos: luces que flotan, brillo que pasa, destellos.

**Webs**
- Todas las pestañas y acordeones arrancan **cerrados**, por ejemplo el paso 1 de confirmar asistencia. Esto vale también para el catálogo y el panel.
- Todas tienen cierre o despedida y efectos de aparición al deslizar.
- "Agendar en mi calendario" va debajo del calendario, no junto a los botones de ubicación.
- Pie "Creada con DIGI INVITACIONES" con link a digiinvitaciones.github.io, nunca a Floot.
- En las muestras, los botones (Waze, Maps, WhatsApp, enviar) no funcionan y muestran "es una muestra". En las invitaciones reales del panel, sí funcionan.

**Catálogo**
- No cambiar su estilo general sin que Sandra lo pida.
- No tocar `precios.js`.
- Cada diseño del catálogo, con cada combinación de formatos, se prueba pegando su mensaje "Quiero este" en el panel: mismo diseño, mismos formatos y mismo total (control/pedidos.js, lo corre revisar.js). Web Premium solo en Bodas.
- El panel cobra lo mismo que el catálogo en todos los formatos y eventos (también Web Premium), y al pegar el pedido "Quiero este" marca los mismos formatos. revisar.js lo controla.
- Formulario del pedido (#pform en el catálogo): datos del cliente + invitación, borrador guardado, avisos de errores (fecha pasada, teléfono sin 10 números, alias o CBU mal escrito, nombres largos). Sus claves "Clave: valor" son las que lee el panel; control/pedidos.js completa el formulario en cada diseño y verifica que el panel cargue todo.
- Condiciones (página, formulario y mensajes del panel iguales; Sandra 5/12): SIN seña. Demo gratis con marca de agua en pocos minutos → el cliente la prueba → se arma la final → se avisa y se mandan los datos de pago → comprobante por WhatsApp → pago COMPLETO → entrega sin marca. Los cambios gratis/extra quedan solo en el panel (contador), NO se publicitan en la página ni en los mensajes. La web queda online hasta 3 meses después del evento.
- Webs infantiles I a VI: el panel las completa con los datos del cliente (FILLS bloques, pixeles, autos, sheriff, estrellas, gamer) y no les puede quedar ningún dato de ejemplo (control/webs-infantiles.js).
- Códigos cortos de diseño (BO-01, IN-07…) en codigos.js: fuente única para página, formulario, WhatsApp y panel. Nunca cambiar ni reutilizar un código; los nuevos van al final.
- El panel arranca con la vista previa vacía (logo de DIGI); arriba aparece el diseño que pidió el cliente. El paso 2 avisa "Ya elegido".

**Protección de muestras**
- Ninguna muestra del catálogo se puede guardar tocándola ni arrastrándola: tarjetas, JPG, PDF, video y webs.
- (28/11 noche, Sandra) SIN marco de muestra: ni en el catálogo ni en las webs (ocupaba mucho espacio y tapaba botones). En las webs solo el logo MUESTRA al final de la página (#digiSeal) y el aviso "es una muestra" al tocar botones. Las imágenes JPG/PDF/video de muestra llevan su firma chica impresa.
- No se baja la calidad de las muestras.
- Lo que se entrega al cliente desde el panel va sin sello: el bloque `<!--WM-->` se quita al entregar.

**Datos completos**
- El JPG, el PDF y el video de cada diseño muestran fecha, hora, lugar y dirección completos.
- Las webs infantiles usan carteles armados con `control/carteles-web/poster.js`: la portada de la web arriba y los datos abajo. Las plantillas llevan `datos:true`.
- Direcciones de muestra: "Av. Libertador 1234". NUNCA la provincia de Sandra ni ninguna ciudad fija (se vende a todo el país). Toda invitación debe verse bien en celular Y computadora (sin barra lateral). Nunca de series ("Siempre Viva") ni de relleno ("Calle cualquiera").
- Webs de clientes: botón "Publicar la web y copiar el link" en el panel (i/<carpeta>/, meta digi-vence = evento + 3 meses, noindex). GitHub Actions las borra solas cada día. Aclarado en condiciones, preguntas y mensaje de entrega.

## La web sigue a su tarjeta (28/11)
- Al entrar a la web se ve la MISMA imagen de la tarjeta del catálogo (sin bebés ni personas), con la misma paleta y letras en toda la página. revisar.js compara colores (tarjeta vs web, límite 30).
- Si la web tiene imágenes en su carpeta, van con nombre simple (ej. `portada.jpg`) para que el panel las meta adentro del archivo del cliente.

## Aire entre secciones (28/11)
- Una sección por pantalla (mínimo 80% del alto), partes que entran de a una, números y textos nunca desbordados (probar 260x560). Snippet: `control/aire.html`. revisar.js lo controla.

## Logo de muestra (sin marco)
- Solo el logo al final de la página, nunca encima de un texto ni marco alrededor. revisar.js lo controla.
- Programa del festejo: el formulario lo sugiere según el evento y la hora (editable) y tiene tilde "No quiero programa". El panel nunca deja el programa de ejemplo: usa el del cliente o esa parte no sale (PDF, web del panel y las 15 webs). Sin nombres de padres en ningún lado (control/programa.js).
- El panel guarda solo el trabajo abierto (localStorage digi_borrador) y lo recupera al volver de WhatsApp o recargar.
- Web Gala, antes Web Holográfica (5º formato 'holo' en catálogo / 'webh' en panel): reemplaza a la web común en los diseños holográficos (esHolo en catálogo, holo:1 en WEBS del panel). Precio 36.000 (antes 42.000) en todos los eventos.
- Versión del panel: const PANEL_V en panel/index.html = const V en panel/sw.js (al subir una, subir la otra). El panel se actualiza solo y muestra el aviso 'Hay una versión nueva'.
- Web Premium: el formulario pide canción y link del álbum compartido de Google Fotos (con 3 pasos); el panel lo carga en el campo del álbum y el presupuesto lo explica. Textos generales (sirven para cualquier evento).

**Excepción**
- Infantiles VI · Batalla gamer se subió tal cual la armó Sandra (28/11): conserva sus rayos del premio, no lleva efectos al deslizar ni el aire entre secciones. No cambiarle el diseño sin que ella lo pida.
- Comunión (3/12): la web `demos/comunion` es el diseño de Sandra TAL CUAL (vela, padres y padrinos, recuerdos, cuenta regresiva); solo lleva el sello de muestra, el ajuste de nombres largos y el sábado 6. En las webs que arma el panel, padres/padrinos salen si el cliente los carga y la galería de fotos queda oculta. revisar.js la exceptúa de aire y dorado, como a Batalla gamer. Nunca quitarle secciones a un diseño de Sandra sin que lo pida.

- Permisos de Sandra (21/12): (1) los Videos de Batalla gamer (IN-29), Arcade (IN-30), Neón azul (DI-01), Corona dorada (DI-02) y Fiesta en la finca (DI-03) llevan música porque ella lo ordenó: revisar.js no los marca (MUSICA_PEDIDA). (2) Las demos de Comunión II a V (CO-05 a CO-08) llevan nombres de padres inventados a propósito, son demos: revisar.js no los marca (DEMO_PADRES_OK).
