# wowf.es

Web no oficial de World of Warcraft: Forever. Se publica sola con GitHub Pages en https://wowf.es/

- `raids/`: las raids, jefe a jefe. La pelea simulada sobre su sala, los pasos por papeles, varias maneras de hacerlo, la explicación en voz alta, botín y PDF.
- `planificador/`: colocar a la banda sobre la sala de cada jefe, paso a paso, y compartirlo con un enlace. El plan va dentro del enlace: no se guarda en ningún servidor.
- `repeticion/`: abrir el registro de combate del juego y volver a ver la pelea en su sala. El archivo lo lee el navegador: no se envía a ninguna parte. El ejemplo que trae es inventado.
- `t05/`: la ruta del conjunto T0.5 (Dungeon Set 2), en orden, con lo que cuesta en la subasta.
- `voz/`: la explicación de cada jefe, grabada. Es una voz de ordenador ([Supertonic 3](https://huggingface.co/Supertone/supertonic-3), de Supertone Inc., licencia OpenRAIL-M), no la de una persona.
- `acerca/`: de quién es cada cosa y de dónde sale cada dato.

Los tres diseños (Mapa, Ficha y Tiempo) y los dos idiomas van en la misma página y se cambian arriba. `en/` y las direcciones antiguas solo llevan a la de ahora.

Todo está ya construido (con Astro): aquí no se edita a mano, se sustituye entero. Lo único que cambia solo es `t05/precios.json`: los precios de subasta, desde la API oficial de Blizzard, con la tarea `.github/workflows/precios.yml` y `scripts/precios.mjs`. Para eso el repositorio necesita los secretos `BLIZZARD_CLIENT_ID` y `BLIZZARD_CLIENT_SECRET` (un cliente de https://develop.battle.net/).

Las fuentes de cada cosa, con su fecha, están en su página. World of Warcraft y sus imágenes son de Blizzard Entertainment.
