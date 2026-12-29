# Portada y ruta del T0.5 (WoW Forever)

Página con la cadena de misiones del conjunto T0.5 (Dungeon Set 2) de WoW Forever, en orden, para cualquier clase, rol y facción, con lo que pide cada paso y su precio en la casa de subastas.

- `index.html`: portada con el menú. Las raids están en el repositorio `raids`.
- `t05/index.html`: la ruta del T0.5 (iconos en `t05/icons/`).
- `t05/precios.json`: precios de subasta. Lo actualiza varias veces al día la tarea `.github/workflows/precios.yml` con `scripts/precios.mjs`, desde la API oficial de Blizzard.
- Para que funcione la tarea, el repositorio necesita los secretos `BLIZZARD_CLIENT_ID` y `BLIZZARD_CLIENT_SECRET` (un cliente de https://develop.battle.net/).

Fuente de la ruta: guía de Conquest Capped (27 nov 2026). Nombres: API de Blizzard y Wowhead Forever.
