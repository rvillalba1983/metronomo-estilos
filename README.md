# Metrónomo de estilos

Metrónomo web con los **20 estilos más escuchados del mundo**, con batería, caja de ritmos y percusión. Funciona en el navegador y se puede instalar como app (sin conexión).

**Web:** https://rvillalba1983.github.io/metronomo-estilos/
Hermano de: [Metrónomo flamenco](https://rvillalba1983.github.io/metronomo-flamenco/) · [Metrónomo latino](https://rvillalba1983.github.io/metronomo-latino/) · [Metrónomo de canción de autor](https://rvillalba1983.github.io/metronomo-cancion-autor/)

## Los 20 estilos

Elegidos por escucha mundial (géneros con más reproducciones en plataformas de streaming, informes de Luminate e IFPI 2024-2025), dejando fuera lo que ya cubren las webs hermanas (salsa, bachata, bossa, cumbia… están en el latino; balada y folk, en canción de autor):

- **Principales:** pop, rock, hip hop, trap, reguetón, EDM y house, R&B y country.
- **Más estilos:** afrobeats (con amapiano), K-pop, funk, disco, reggae, metal, punk y drum and bass.
- **Clásicos:** jazz (swing), blues (shuffle y rock and roll), soul y Motown, y gospel (12/8).

Cada estilo trae entre 4 y 6 marcajes propios (para estudiar, para cantar encima y con banda) y además «Clic: solo el pulso», «Solo cajón», «Solo palmas» y «Compás en silencio» (para secuencias). Los que tenían pocos llevan además cuatro complejos: 191 marcajes en total.

## Qué hace

- **Tempo en bpm estándar** (negra; el gospel en negra con puntillo). En trap se cuenta rápido pero la caja cae en el 3.
- **Instrumentos (solo percusión, sin notas):** bombo, caja, aro, charles cerrado, abierto y de pie, ride, crash, tom agudo y grave, escobillas, bombo 808, clap, palmas, chasquidos, shaker, pandereta, cencerro, cajón y guitarra apagada. Cada uno se puede cambiar por una grabación propia.
- **Vista en círculo** (de serie) o en fila, **contar en voz alta** en el idioma de la web, **62 idiomas**, **tus marcajes**, **secuencias por minutos** con plantillas, modo visual, cuenta de entrada, retraso para Bluetooth y control desde la pantalla bloqueada.
- **Común a los cuatro metrónomos:** vista en círculo, en fila o en escenario (con los palitos), silencios al azar, «Revisa tu compás» con el micrófono, grabar en audio o en vídeo, descargar el ritmo en un archivo, reloj MIDI, compartir por enlace o QR, «Mi práctica», rutinas, cuaderno de alumnos y copia de seguridad. 62 idiomas.

## Supabase

Comparte proyecto con las otras tres webs (y con Siguiente Capítulo: nunca se toca `auth.users`). Cada fila lleva `web = 'estilos'`. `estilos.sql` (añade 'estilos' a las webs permitidas) y la Redirect URL `https://rvillalba1983.github.io/metronomo-estilos/**` ya están hechos (13-dic). Todo el SQL está en [musica-comun/supabase/](https://github.com/rvillalba1983/musica-comun/blob/main/supabase/README.md) y la configuración en [docs/CONFIGURACION.md](docs/CONFIGURACION.md).

## Estructura

Mismo código que el metrónomo de canción de autor (scripts clásicos; los objetos globales siguen llamándose `FlamencoSonidos`, `FlamencoMarcajes`, `FlamencoMotor`; «palo» en el código = estilo). `index.html` carga los recursos con `?v=N`: súbelo al cambiar JS o CSS. Claves de navegador con prefijo `metronomo-estilos:` y cachés del service worker con prefijo `estilos-`.

- Añadir un estilo: en `js/marcajes.js`, `const miEstilo = E('miEstilo', pulsos, subdivision, [ ...marcajes ])`, añadirlo a `FlamencoMarcajes` y su ficha en `info`. Textos nuevos a los diccionarios `i18n/*.js`.
- Añadir un instrumento: en `js/sonidos.js`, su síntesis (sin nota fija), `SINTES`, `volumenes` y una línea en `CATALOGO`.

## Código común

El motor y las herramientas comunes viven en el repo [musica-comun](https://github.com/rvillalba1983/musica-comun) y se cargan desde `https://rvillalba1983.github.io/musica-comun/v1/`. Aquí queda solo lo propio de esta web: `js/config.js`, sonidos, marcajes, plantillas, `js/app.js`, diseño (`css/estilo.css`, `img/`) y traducciones (`i18n/`). Para probar en local hay que servir la carpeta que contiene este repo y `musica-comun` a la vez (`python3 -m http.server` desde la carpeta de arriba).

## Licencia

El código propio de este proyecto se publica bajo la **BSD Zero Clause License
(0BSD)**: puedes usarlo, copiarlo, modificarlo, venderlo e incluirlo en productos
cerrados sin pedir permiso, sin pagar y sin tener que citar al autor. Ver [LICENSE](LICENSE).

Las dependencias y recursos de terceros (tipografías, sonidos, librerías, voces…)
**mantienen su propia licencia**: ver [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
