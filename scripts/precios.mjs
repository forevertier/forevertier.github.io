// Baja de la API oficial de Blizzard los precios de todas las casas de subastas de WoW Forever (EU)
// para los objetos de la ruta del T0.5 y los deja en precios.json. Lo pasa cada hora la tarea de GitHub.
// Necesita las variables BLIZZARD_CLIENT_ID y BLIZZARD_CLIENT_SECRET (secretos del repositorio).
import fs from 'node:fs';
const want = new Set(JSON.parse(fs.readFileSync(new URL('./ids.json', import.meta.url), 'utf8')));
const { BLIZZARD_CLIENT_ID: ID, BLIZZARD_CLIENT_SECRET: SECRET } = process.env;
if (!ID || !SECRET) throw new Error('Faltan BLIZZARD_CLIENT_ID y BLIZZARD_CLIENT_SECRET');
const r0 = await fetch('https://oauth.battle.net/token', { method: 'POST', headers: { authorization: 'Basic ' + Buffer.from(`${ID}:${SECRET}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials' });
if (!r0.ok) throw new Error('Blizzard no dio token: ' + r0.status);
const H = { headers: { authorization: 'Bearer ' + (await r0.json()).access_token } };
const NS = '?namespace=dynamic-forever-eu&locale=es_ES';
const casas = (await (await fetch('https://eu.api.blizzard.com/data/wow/ruleset/1/auctions/index' + NS, H)).json()).auctions;
const bando = (n) => /Alian/.test(n) ? 'a' : /Hord/.test(n) ? 'h' : 'n';
async function casa(c) {
  const items = {}; let mod = '', lotes = 0;
  const suma = (i, u, n) => { lotes++; if (!want.has(i) || !(u > 0) || !(n > 0)) return; const e = items[i]; if (!e) items[i] = [Math.round(u), n]; else { if (u < e[0]) e[0] = Math.round(u); e[1] += n; } };
  const base = `https://eu.api.blizzard.com/data/wow/ruleset/1/auctions/${c.id}`;
  for (const u of [base, base + '/commodities']) {
    const r = await fetch(u + NS, { ...H, signal: AbortSignal.timeout(120000) });
    if (!r.ok) throw new Error(`casa ${c.id}: ${r.status}`);
    const lm = r.headers.get('last-modified'); if (lm && (!mod || new Date(lm) > new Date(mod))) mod = lm;
    for (const x of (await r.json()).auctions ?? []) { if (x.unit_price) suma(x.item.id, x.unit_price, x.quantity); else if (x.buyout) suma(x.item.id, x.buyout / (x.quantity || 1), x.quantity || 1); }
  }
  return { id: c.id, b: bando(c.name), lotes, mod: new Date(mod).toISOString(), items };
}
const res = [];
for (let i = 0; i < casas.length; i += 3) res.push(...await Promise.all(casas.slice(i, i + 3).map(casa)));
const out = { casas: res.filter((x) => x.lotes > 0) };
const antes = fs.existsSync('precios.json') ? fs.readFileSync('precios.json', 'utf8') : '';
const nuevo = JSON.stringify(out);
if (antes === nuevo) console.log('Sin cambios');
else { fs.writeFileSync('precios.json', nuevo); console.log('Actualizado:', out.casas.length, 'casas; Blizzard publicó', out.casas.map((x) => x.mod).sort().pop()); }
