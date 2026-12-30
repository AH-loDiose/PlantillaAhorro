import { base, configurado, sesion, entrar, salir } from './base.js';

const M = { "a": [35000, 22000, 32000, 29000, 28000, 20000, 34000, 10000, 15000, 14000, 30000, 8000, 20000, 18000, 30000, 23000, 25000, 15000, 21000, 11000, 26000, 24000, 10000, 35000, 14000, 15000, 20000, 20000, 16000, 35000, 16000, 25000, 29000, 8000, 30000, 14000, 14000, 33000, 31000, 32000, 18000, 25000, 32000, 6000, 28000, 26000, 23000, 26000, 9000, 14000, 15000, 32000, 9000, 12000, 30000, 31000, 11000, 22000, 22000, 15000, 29000, 17000, 8000, 18000, 13000, 9000, 11000, 13000, 30000, 10000, 19000, 35000, 27000, 27000, 24000, 31000, 8000, 26000, 11000, 9000, 32000, 33000, 21000, 6000, 7000, 11000, 14000, 25000, 12000, 20000, 19000, 26000, 25000, 10000, 18000, 11000, 25000, 18000, 14000, 9000, 26000, 15000, 13000, 22000, 22000, 7000, 6000, 31000, 15000, 32000, 5000, 9000, 5000, 26000, 9000, 18000, 8000, 35000, 27000, 13000, 11000, 24000, 5000, 10000, 27000, 13000, 31000, 33000, 19000, 12000, 10000, 30000, 10000, 31000, 33000, 13000, 32000, 25000, 27000, 22000, 20000, 29000, 21000, 18000, 29000, 7000, 27000, 35000, 8000, 25000, 16000, 5000, 13000, 20000, 31000, 18000, 18000, 22000, 29000, 22000, 31000, 20000, 34000, 25000, 26000, 8000, 15000, 17000, 22000, 9000, 27000, 30000, 17000, 18000, 8000, 20000, 9000, 20000, 32000, 23000, 8000, 31000, 7000, 29000, 29000, 14000, 5000, 5000, 27000, 23000, 32000, 17000, 11000, 10000, 22000, 30000, 28000, 13000, 34000, 15000], "b": [33000, 26000, 28000, 30000, 14000, 18000, 21000, 26000, 15000, 33000, 6000, 12000, 30000, 8000, 16000, 32000, 8000, 8000, 8000, 30000, 7000, 25000, 14000, 33000, 13000, 14000, 25000, 33000, 13000, 31000, 18000, 24000, 26000, 10000, 15000, 32000, 7000, 18000, 31000, 10000, 5000, 34000, 7000, 12000, 28000, 15000, 8000, 5000, 15000, 14000, 24000, 30000, 27000, 21000, 33000, 32000, 24000, 33000, 25000, 35000, 27000, 16000, 23000, 18000, 19000, 10000, 10000, 34000, 9000, 35000, 24000, 33000, 20000, 7000, 30000, 23000, 28000, 7000, 20000, 15000, 9000, 27000, 32000, 7000, 10000, 12000, 7000, 10000, 22000, 7000, 17000, 7000, 12000, 28000, 35000, 5000, 29000, 34000, 10000, 10000, 35000, 13000, 25000, 34000, 33000, 8000, 16000, 34000, 7000, 19000, 27000, 17000, 32000, 33000, 24000, 16000, 19000, 22000, 14000, 12000, 11000, 12000, 10000, 26000, 29000, 8000, 30000, 30000, 13000, 15000, 21000, 25000, 24000, 22000, 13000, 31000, 32000, 32000, 20000, 18000, 30000, 27000, 7000, 10000, 28000, 17000, 33000, 22000, 14000, 5000, 20000, 33000, 9000, 9000, 28000, 6000, 5000, 23000, 31000, 31000, 7000, 27000, 6000, 22000, 31000, 19000, 26000, 33000, 33000, 12000, 16000, 16000, 25000, 8000, 7000, 13000, 17000, 18000, 6000, 9000, 35000, 21000, 6000, 10000, 30000, 18000, 26000, 28000, 23000, 11000, 9000, 30000, 22000, 5000, 30000, 26000, 14000, 35000, 22000, 32000] }, K = ['a', 'b'], META = 4000000;
const $ = i => document.getElementById(i), f = n => '$' + Math.round(n).toLocaleString('es-CO');
const cfg = { a: 'Juan Diego', b: 'Paula', motivo: '', fecha: '', cada: '7' };
let db = null, listo = false, marcas = new Map(), sug = { a: [], b: [] }, ocup = new Set(), des = null, tm;
$('dos').innerHTML = K.map(k => `<section class="p${k}"><div class="cab"><input class="nom" id="nom-${k}" maxlength="24" aria-label="Nombre"><span class="lle" id="lle-${k}"></span></div><p class="det" id="det-${k}"></p>
<div class="hoy"><input id="hoy-${k}" inputmode="numeric" placeholder="¿Cuánto tienes hoy?" aria-label="¿Cuánto tienes hoy?"><button class="btn" id="bus-${k}">Buscar casillas</button></div><div class="sug"><span id="sg-${k}"></span> <button class="btn go" id="mar-${k}" hidden>Marcarlas</button></div>
<div class="g" id="g-${k}">${M[k].map((m, i) => `<button data-id="${k}-${i}" aria-pressed="false" disabled>${m.toLocaleString('es-CO')}</button>`).join('')}</div></section>`).join('');
const monto = id => { const [k, i] = id.split('-'); return M[k]?.[+i] || 0 };
const est = t => { $('est').hidden = !t; $('est').firstElementChild.textContent = t || '' };
const suma = k => [...marcas.keys()].reduce((s, id) => s + (id[0] === k ? monto(id) : 0), 0);
function pinta() {
  const s = { a: suma('a'), b: suma('b') }, t = s.a + s.b;
  $('tot').textContent = f(t); $('sub').textContent = 'de $8.000.000' + (cfg.motivo ? ' para ' + cfg.motivo : '');
  $('ba').style.width = s.a / 80000 + '%'; $('bb').style.width = s.b / 80000 + '%';
  if (listo) $('falta').textContent = t >= 2 * META ? '¡Meta cumplida!' : `Faltan ${f(2 * META - t)}. Van en el ${(Math.floor(t / 8000) / 10).toLocaleString('es-CO')} %.`;
  for (const k of K) {
    const n = [...marcas.keys()].filter(i => i[0] === k).length;
    if (document.activeElement !== $('nom-' + k)) $('nom-' + k).value = cfg[k];
    $('t' + k).textContent = cfg[k]; $('t' + k).setAttribute('aria-pressed', $('dos').dataset.v === k);
    $('lle-' + k).textContent = f(s[k]); $('det-' + k).textContent = `Faltan ${f(META - s[k])} en ${200 - n} casillas`;
  }
  for (const c of document.querySelectorAll('.g button')) { const id = c.dataset.id; c.disabled = !listo || !db; c.setAttribute('aria-pressed', marcas.has(id)); c.classList.toggle('s', sug[id[0]].includes(id) && !marcas.has(id)) }
  for (const i of ['motivo', 'fecha', 'cada']) if (document.activeElement !== $(i)) $(i).value = cfg[i];
  let q = 'Pongan una fecha para saber cuánto le toca a cada uno.';
  if (cfg.fecha) {
    const h = new Date(); h.setHours(0, 0, 0, 0); const d = (new Date(cfg.fecha + 'T00:00') - h) / 864e5;
    if (!(d > 0)) q = 'Esa fecha ya pasó. Pongan una nueva.';
    else { const p = Math.max(1, Math.floor(d / +cfg.cada)), u = { 7: 'semana', 15: 'quincena' }[cfg.cada] || 'mes'; q = `Para llegar, por ${u}: ` + K.map(k => `${cfg[k]} ${f(Math.ceil((META - s[k]) / p / 100) * 100)}`).join(' y ') + '.' }
  }
  $('cuota').textContent = q;
  const l = [...marcas].sort((x, y) => String(y[1].t).localeCompare(String(x[1].t))).slice(0, 20);
  $('nada').hidden = l.length > 0;
  $('lis').replaceChildren(...l.map(([id, v]) => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'), d = new Date(v.t); a.textContent = cfg[id[0]] + (isNaN(d) ? '' : ', ' + d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })); b.textContent = f(monto(id)); li.append(a, b); return li }));
}
function aviso(t, ids, on) { $('avt').textContent = t; $('av').hidden = false; $('des').hidden = !ids; des = ids ? { ids, on } : null; clearTimeout(tm); tm = setTimeout(() => $('av').hidden = true, 8000) }
async function poner(ids, on, callado) {
  if (!db || !listo) return;
  ids = ids.filter(i => !ocup.has(i) && marcas.has(i) !== on); if (!ids.length) return;
  ids.forEach(i => ocup.add(i)); const hechas = []; let mal = false;
  for (const id of ids) { try { const r = db.doc('marcas/' + id); await (on ? r.set({ m: monto(id), t: new Date().toISOString() }) : r.delete()); hechas.push(id) } catch (e) { mal = true; break } }
  ids.forEach(i => ocup.delete(i));
  if (mal) aviso('No se pudo guardar. Revisa tu conexión o que tengas permiso de editor.');
  else if (!callado) aviso((on ? 'Guardaste ' : 'Quitaste ') + f(hechas.reduce((s, i) => s + monto(i), 0)), hechas, !on);
}
async function guarda(k, v) {
  if (cfg[k] === v) return;
  if (!db || !listo) { pinta(); return }
  const antes = cfg[k]; cfg[k] = v; pinta();
  try { await db.doc('plan/' + k).set({ v }) } catch (e) { cfg[k] = antes; pinta(); aviso('No se pudo guardar ese cambio.') }
}
for (const k of K) {
  $('g-' + k).onclick = e => { const id = e.target.dataset?.id; if (id) poner([id], !marcas.has(id)) };
  $('nom-' + k).onchange = e => guarda(k, e.target.value.trim() || cfg[k]);
  $('t' + k).onclick = () => { $('dos').dataset.v = k; try { localStorage.ahorroVista = k } catch (e) { } pinta() };
  const busca = () => {
    let r = +$('hoy-' + k).value.replace(/\D/g, ''), s = 0; sug[k] = [];
    const l = M[k].map((m, i) => [m, k + '-' + i]).filter(x => !marcas.has(x[1])).sort((x, y) => y[0] - x[0]);
    for (const [m, id] of l) if (m <= r - s) { s += m; sug[k].push(id) }
    $('sg-' + k).textContent = s ? `${sug[k].length === 1 ? 'Una casilla' : sug[k].length + ' casillas'} por ${f(s)}` + (r > s ? `, te sobran ${f(r - s)}.` : '.') : 'Ninguna casilla pendiente cabe en ese monto.';
    $('mar-' + k).hidden = !s; pinta()
  };
  $('bus-' + k).onclick = busca; $('hoy-' + k).onkeydown = e => { if (e.key === 'Enter') busca() };
  $('mar-' + k).onclick = async () => { const l = sug[k]; $('mar-' + k).hidden = true; await poner(l, true); sug[k] = []; $('sg-' + k).textContent = ''; $('hoy-' + k).value = ''; pinta() };
}
for (const i of ['motivo', 'fecha', 'cada']) $(i).onchange = e => guarda(i, e.target.value.trim());
$('solo').onchange = e => $('dos').classList.toggle('solo', e.target.checked);
$('des').onclick = () => { if (des) { const d = des; $('av').hidden = true; poner(d.ids, d.on, true) } };
try { if (localStorage.ahorroVista === 'b') $('dos').dataset.v = 'b' } catch (e) { }
pinta();
const cortar = e => {
  listo = false; pinta(); $('falta').textContent = 'Sin acceso a lo guardado.';
  est(e?.code === 'permission-denied' ? 'Esta cuenta no tiene permiso. Revisa los correos en las reglas de Firestore.' : 'No se pudo conectar con la base de datos. Revisa tu conexión y recarga.')
};
function escuchar(base) {
  db = base; const lento = setTimeout(() => est('El tablero está tardando en cargar. Revisa tu conexión.'), 10000);
  db.escuchar('marcas', s => {
    marcas = new Map(s.docs.filter(d => monto(d.id)).map(d => [d.id, d.data()]));
    if (!s.metadata.fromCache) { listo = true; clearTimeout(lento); est('') }
    pinta()
  }, e => { clearTimeout(lento); cortar(e) });
  db.escuchar('plan', s => { for (const d of s.docs) if (d.id in cfg) cfg[d.id] = String(d.data().v ?? ''); pinta() }, () => { });
}
$('entrar').onclick = async () => {
  const b = $('entrar'); b.disabled = true; est('');
  try { await entrar() } catch (e) { console.error(e); est('No se pudo entrar: ' + (e.code || e.message)) }
  b.disabled = false;
};
$('salir').onclick = () => salir().then(() => location.reload());
if (!configurado) est('Falta pegar los datos de Firebase en config.js.');
else sesion(u => {
  $('entrar').hidden = !!u; $('salir').hidden = !u;
  if (u) escuchar(base); else $('falta').textContent = 'Entra con tu cuenta de Google para ver el tablero.';
});
