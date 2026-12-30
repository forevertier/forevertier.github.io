# wowf.es

Web no oficial de World of Warcraft: Forever. Se publica sola con GitHub Pages en https://wowf.es/

- `raids/`: las raids, jefe a jefe. La pelea simulada sobre su sala, los pasos por papeles, varias maneras de hacerlo, botín y PDF.
- `planificador/`: colocar a la banda sobre la sala de cada jefe, paso a paso, y compartirlo con un enlace. El plan va dentro del enlace: no se guarda en ningún servidor.
- `t05/`: la ruta del conjunto T0.5 (Dungeon Set 2), en orden, con lo que cuesta en la subasta.
- `ficha/`, `mapa/` y `tiempo/`: tres diseños de prueba con los mismos datos. Los buscadores no los guardan.
- `en/`: lo mismo en inglés.

Todo está ya construido (con Astro): aquí no se edita a mano, se sustituye entero. Lo único que cambia solo es `t05/precios.json`: los precios de subasta, desde la API oficial de Blizzard, con la tarea `.github/workflows/precios.yml` y `scripts/precios.mjs`. Para eso el repositorio necesita los secretos `BLIZZARD_CLIENT_ID` y `BLIZZARD_CLIENT_SECRET` (un cliente de https://develop.battle.net/).

Las fuentes de cada cosa, con su fecha, están en su página. World of Warcraft y sus imágenes son de Blizzard Entertainment.
