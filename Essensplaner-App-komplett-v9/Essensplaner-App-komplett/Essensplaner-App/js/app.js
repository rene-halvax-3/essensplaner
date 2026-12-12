import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { RECIPES, ING, CATS, TYPE_LABEL, MEAL_LABEL, shopOf } from './data.js';
const NAME2ID = Object.fromEntries(Object.values(ING).map(i => [i.n, i.id]));
import * as L from './logic.js';
import * as T from './track.js';

export const APP_VERSION = '9';
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (v, d = 0) => L.fmtNum(v, d);

const S = {
  sb: null, session: null, person: null, viewAs: null,
  profiles: { ...L.DEFAULT_PROFILES }, ratings: [], plans: {}, shopping: [],
  tab: 'heute', shopFilter: 'alle', weekOffset: 0, diaryDate: null, foods: [], log: [], recent: [], weights: [], add: null, trackMissing: false, filter: 'lunch', search: '', modal: null, cookSlot: null, loading: true, error: null,
};

const tg = () => ({ rene: L.targets(S.profiles.rene), nadine: L.targets(S.profiles.nadine) });
const weekStartIso = (off = S.weekOffset) => L.isoDate(L.addDays(L.mondayOf(new Date()), 7 * off));
const planOf = (off = S.weekOffset) => S.plans[weekStartIso(off)] || null;
const me = () => S.viewAs || S.person || 'rene';

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

// ---------------- Start ----------------
async function start() {
  if (!SUPABASE_URL || SUPABASE_URL.includes('DEIN-PROJEKT')) {
    $app.innerHTML = `<div class="center card"><h2>Fast fertig</h2><p>In <code>js/config.js</code> fehlen noch die Supabase-Zugangsdaten (Project URL und anon/publishable Key).</p></div>`;
    return;
  }
  S.sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  const { data } = await S.sb.auth.getSession();
  S.session = data.session;
  S.sb.auth.onAuthStateChange((_e, session) => {
    const was = !!S.session; S.session = session;
    if (!!session !== was) boot();
  });
  boot();
}

async function boot() {
  if (!S.session) { renderLogin(); return; }
  S.loading = true; render();
  try {
    const email = (S.session.user.email || '').toLowerCase();
    const { data: mem, error } = await S.sb.from('members').select('email, person');
    if (error) throw error;
    const m = (mem || []).find(x => x.email.toLowerCase() === email);
    if (!m) { S.loading = false; $app.innerHTML = `<div class="center card"><h2>Kein Zugriff</h2><p>Die Adresse ${esc(email)} ist nicht freigeschaltet.</p><button class="btn" data-a="logout">Abmelden</button></div>`; return; }
    S.person = m.person;
    await Promise.all([loadProfiles(), loadRatings(), loadPlans(), loadShopping(), loadTracking()]);
    subscribe();
  } catch (e) { S.error = e.message || String(e); }
  S.loading = false; render();
}

async function loadProfiles() {
  const { data } = await S.sb.from('profiles').select('*');
  for (const row of data || []) S.profiles[row.person] = { ...L.DEFAULT_PROFILES[row.person], ...row.data };
}
async function loadRatings() { const { data } = await S.sb.from('ratings').select('*'); S.ratings = data || []; }
async function loadPlans() {
  const from = L.isoDate(L.addDays(L.mondayOf(new Date()), -28));
  const { data } = await S.sb.from('week_plans').select('*').gte('week_start', from);
  S.plans = {}; for (const r of data || []) S.plans[r.week_start] = r.data;
}
const todayIso = () => L.isoDate(new Date());
const diaryIso = () => S.diaryDate || todayIso();
async function loadTracking() {
  const a = await S.sb.from('foods').select('*').order('name');
  if (a.error) { S.trackMissing = true; return; }
  S.trackMissing = false; S.foods = a.data || [];
  await Promise.all([loadLog(), loadWeights()]);
}
async function loadLog() {
  if (S.trackMissing) return;
  const from = L.isoDate(L.addDays(new Date(), -30));
  const { data } = await S.sb.from('food_log').select('*').gte('day', from).order('created_at');
  S.log = data || [];
}
async function loadWeights() {
  if (S.trackMissing) return;
  const { data } = await S.sb.from('weight_log').select('*').order('day');
  S.weights = data || [];
}
async function loadShopping() { const { data } = await S.sb.from('shopping_items').select('*').order('created_at'); S.shopping = data || []; }

let channel = null;
function subscribe() {
  if (channel) return;
  channel = S.sb.channel('essensplaner')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'shopping_items' }, async () => { await loadShopping(); if (S.tab === 'einkauf') render(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'week_plans' }, async () => { await loadPlans(); if (!S.modal) render(); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'food_log' }, async () => { await loadLog(); if (!S.modal && ['heute', 'tagebuch'].includes(S.tab)) render(); })
    .subscribe();
}
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && S.person) { await Promise.all([loadShopping(), loadPlans(), loadRatings(), loadLog()]); if (!S.modal) render(); }
});

// ---------------- Login ----------------
function renderLogin(msg = '') {
  $app.innerHTML = `
  <div class="login">
    <div class="logo">🥗</div>
    <h1>Essensplaner</h1>
    <p class="muted">René & Nadine – Meal Prep, Wochenplan, Einkauf</p>
    <form id="login" class="card">
      <label>E-Mail<input name="email" type="email" autocomplete="username" required></label>
      <label>Passwort<input name="pw" type="password" autocomplete="current-password" minlength="6" required></label>
      <button class="btn primary" type="submit">Anmelden</button>
      <button class="btn ghost" type="button" data-a="signup">Erstes Mal? Konto anlegen</button>
      ${msg ? `<p class="note">${esc(msg)}</p>` : ''}
    </form>
  </div>`;
}

// ---------------- Rendering ----------------
function render() {
  if (!S.session) return renderLogin();
  if (S.loading) { $app.innerHTML = `<div class="center"><div class="spinner"></div></div>`; return; }
  const views = { heute: viewToday, tagebuch: viewDiary, woche: viewWeek, rezepte: viewRecipes, einkauf: viewShopping, profil: viewProfile };
  $app.innerHTML = `
    <main class="view">${S.error ? `<div class="card warn">${esc(S.error)}</div>` : ''}${views[S.tab]()}</main>
    <nav class="tabs">
      ${[['heute', '☀️', 'Heute'], ['tagebuch', '📓', 'Tagebuch'], ['woche', '📅', 'Woche'], ['rezepte', '📖', 'Rezepte'], ['einkauf', '🛒', 'Einkauf'], ['profil', '🎯', 'Ziele']]
      .map(([k, i, t]) => `<button class="${S.tab === k ? 'on' : ''}" data-a="tab" data-v="${k}"><span>${i}</span>${t}</button>`).join('')}
    </nav>
    ${S.modal ? `<div class="modal-bg" data-a="close-bg"><div class="modal">${S.modal()}</div></div>` : ''}`;
}

const stars = (n, rid, person, editable) => `<span class="stars">${[1, 2, 3, 4, 5].map(i =>
  editable ? `<button data-a="rate" data-r="${rid}" data-v="${i}" class="${i <= n ? 'on' : ''}">★</button>` : `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

function avg(rid) {
  const rs = S.ratings.filter(r => r.recipe_id === rid);
  return rs.length ? rs.reduce((s, r) => s + r.stars, 0) / rs.length : null;
}
const badge = r => `<span class="badge t-${r.type}">${TYPE_LABEL[r.type]}</span>${r.neu ? '<span class="badge neu">Neu</span>' : ''}`;
const nutLine = n => `<span class="nut"><b>${fmt(n.kcal)}</b> kcal · <b>${fmt(n.protein)} g</b> Eiweiß · ${fmt(n.carbs)} g KH · ${fmt(n.fat)} g Fett</span>`;

// ---- Heute ----
function viewToday() {
  const p = me();
  const t = tg()[p];
  const today = L.dayKeyOf(new Date());
  const dayName = L.DAYS.find(d => d[0] === today)[1];
  const plan = planOf(0);
  let html = `<header class="hero"><div><small>${dayName}, ${new Date().toLocaleDateString('de-AT')}</small><h1>Hallo ${esc(L.personName(p))}</h1></div>
    <div class="seg small">${L.PERSONS.map(([id, n]) => `<button class="${p === id ? 'on' : ''}" data-a="viewas" data-v="${id}">${n}</button>`).join('')}</div></header>
    ${progressCard(p, todayIso())}`;
  if (!plan) {
    return html + `<div class="card"><h3>Noch kein Plan für diese Woche</h3><p>Erstelle im Reiter „Woche“ einen Vorschlag.</p><button class="btn primary" data-a="tab" data-v="woche">Zur Woche</button></div>`;
  }
  const tgs = tg();
  // Frühstück
  const bid = plan.breakfast?.days?.[today] || plan.breakfast?.default;
  const b = L.recipeById(bid);
  if (b) {
    const s = L.scaleForEaters(b, [{ person: p }], tgs, 'breakfast', false);
    html += `<section class="card meal"><h4>Frühstück</h4><h3>${esc(b.title)}</h3>${nutLine(s.total)}
      <p class="small">${L.scaledIngredients(b, s.scale).map(i => `${esc(i.label)} ${esc(i.name)}`).join(' · ')}</p>
      ${eatBtn(p, 'breakfast', b.title, s.total)}</section>`;
  }
  // Mittag
  const lp = L.lunchPlan(plan, tgs);
  const dayIdx = L.DAYS.findIndex(d => d[0] === today) + 1;
  let lunchHtml = '';
  for (const slot of ['A', 'B']) {
    const x = lp[slot]; if (!x) continue;
    const c = x.eaters.find(e => e.day === today && e.person === p);
    if (!c) continue;
    const r = x.recipe;
    const pot = plan.pot?.[slot];
    const mainIng = r.main ? ING[r.main] : null;
    lunchHtml += `<section class="card meal lunch"><h4>Mittag · Dose ${slot}</h4><h3>${esc(r.title)}</h3>${nutLine(c.nut)}
      ${c.freeze ? `<p class="note">❄️ Diese Dose ist eingefroren – am Vorabend in den Kühlschrank zum Auftauen.</p>` : ''}
      ${pot ? `<p class="small">Deine Portion: ca. <b>${fmt(pot * c.share)} g</b></p>` : ''}
      ${r.fresh && mainIng ? `<p class="small">Frisch-Anteil: ${esc(mainIng.n)} roh ca. <b>${fmt((x.mainTotal || 0) * c.share)} g</b></p>` : ''}
      <div class="finish">👩‍🍳 ${esc(r.finish || '')}</div>
      ${eatBtn(p, 'lunch', r.title + ' (Meal Prep)', c.nut, pot ? Math.round(pot * c.share) : null)}
      <button class="btn ghost small" data-a="recipe" data-v="${r.id}">Rezept & Bewertung</button></section>`;
  }
  if (!lunchHtml && dayIdx <= (plan.days || 5)) lunchHtml = `<section class="card meal"><h4>Mittag</h4><p>Kein Gericht eingetragen.</p></section>`;
  if (!lunchHtml) lunchHtml = `<section class="card meal"><h4>Mittag</h4><p class="muted">Heute kein Meal Prep.</p></section>`;
  html += lunchHtml;
  // Abend
  const d = L.recipeById(plan.dinners?.[today]);
  if (d) {
    const s = L.scaleForEaters(d, [{ person: 'rene' }, { person: 'nadine' }], tgs, 'dinner', true);
    const mine = s.eaters.find(e => e.person === p);
    html += `<section class="card meal"><h4>Abendessen</h4><h3>${esc(d.title)}</h3>${nutLine(mine.nut)}
      <p class="small">${d.time} Min. · für euch beide</p>
      ${eatBtn(p, 'dinner', d.title, mine.nut)}
      <button class="btn ghost small" data-a="recipe" data-v="${d.id}" data-scale="${s.scale}">Rezept öffnen</button></section>`;
  } else html += `<section class="card meal"><h4>Abendessen</h4><p class="muted">Nichts geplant.</p></section>`;
  const ds = L.recipeById(plan.dessert);
  if (ds) html += `<section class="card meal"><h4>Nachspeise der Woche</h4><h3>${esc(ds.title)}</h3>${nutLine(L.perPortion(ds))} <small class="muted">pro Stück</small><br>${eatBtn(p, 'snack', ds.title + ' (1 Stück)', L.perPortion(ds))}<button class="btn ghost small" data-a="recipe" data-v="${ds.id}">Rezept</button></section>`;
  return html;
}

// ---- Tracking: Hilfen ----
const MEALS = [['breakfast', 'Frühstück'], ['lunch', 'Mittag'], ['dinner', 'Abendessen'], ['snack', 'Snacks & Nachspeise']];
const dayLog = (p, day) => S.log.filter(e => e.person === p && e.day === day);
function sumLog(list) {
  return list.reduce((a, e) => ({ kcal: a.kcal + +e.kcal, protein: a.protein + +e.protein, carbs: a.carbs + +e.carbs, fat: a.fat + +e.fat }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
}
function bar(label, val, goal, unit) {
  const pct = goal ? Math.min(100, val / goal * 100) : 0;
  const over = goal && val > goal * 1.05;
  return `<div class="pbar"><div class="row between"><span>${label}</span><span><b>${fmt(val)}</b> / ${fmt(goal)} ${unit}</span></div><div class="track"><div class="fill ${over ? 'over' : ''}" style="width:${pct}%"></div></div></div>`;
}
function progressCard(p, day, link = true) {
  const t = tg()[p];
  if (S.trackMissing) return `<div class="card goal"><div><b>${fmt(t.kcal)}</b><small>kcal Ziel</small></div><div><b>${t.protein} g</b><small>Eiweiß</small></div><div><b>${t.carbs} g</b><small>KH</small></div><div><b>${t.fat} g</b><small>Fett</small></div></div>`;
  const s = sumLog(dayLog(p, day));
  const rest = t.kcal - s.kcal;
  return `<section class="card progress"><div class="row between"><h3>${rest >= 0 ? `Noch <b>${fmt(rest)}</b> kcal` : `<b>${fmt(-rest)}</b> kcal über dem Ziel`}</h3>${link ? '<button class="btn small" data-a="tab" data-v="tagebuch">Tagebuch</button>' : ''}</div>
    ${bar('Kalorien', s.kcal, t.kcal, 'kcal')}${bar('Eiweiß', s.protein, t.protein, 'g')}${bar('Kohlenhydrate', s.carbs, t.carbs, 'g')}${bar('Fett', s.fat, t.fat, 'g')}</section>`;
}
function eatBtn(p, meal, name, nut, grams = null) {
  if (S.trackMissing) return '';
  const ref = `plan:${meal}:${name}`;
  const done = dayLog(p, todayIso()).some(e => e.ref === ref);
  if (done) return `<button class="btn small done-btn" disabled>✓ eingetragen</button>`;
  return `<button class="btn small primary" data-a="eat" data-meal="${meal}" data-name="${esc(name)}" data-ref="${esc(ref)}" data-k="${nut.kcal}" data-p="${nut.protein}" data-c="${nut.carbs}" data-f="${nut.fat}" data-g="${grams ?? ''}">✓ Gegessen</button>`;
}
async function addLog(entry) {
  const row = { person: me(), day: diaryIso(), meal: 'snack', ...entry };
  for (const k of ['kcal', 'protein', 'carbs', 'fat']) row[k] = Math.round((+row[k] || 0) * 10) / 10;
  const { data, error } = await S.sb.from('food_log').insert(row).select().single();
  if (error) { toast('Fehler: ' + error.message); return false; }
  S.log.push(data); return true;
}

// ---- Tagebuch ----
function viewDiary() {
  const p = me();
  if (S.trackMissing) return `<header class="hero"><h1>Tagebuch</h1></header><div class="card warn"><h3>Noch ein Schritt fehlt</h3><p>Für das Tagebuch braucht die Datenbank drei neue Tabellen. Bitte die Datei <b>update-2-tracking.sql</b> im Supabase SQL Editor ausführen und die App neu öffnen.</p></div>`;
  const day = diaryIso();
  const d = new Date(day + 'T12:00');
  const isToday = day === todayIso();
  const list = dayLog(p, day);
  let html = `<header class="hero"><h1>Tagebuch</h1><div class="seg small">${L.PERSONS.map(([id, n]) => `<button class="${p === id ? 'on' : ''}" data-a="viewas" data-v="${id}">${n}</button>`).join('')}</div></header>
    <div class="datenav"><button class="icon" data-a="dday" data-v="-1">‹</button><b>${isToday ? 'Heute' : d.toLocaleDateString('de-AT', { weekday: 'long', day: '2-digit', month: '2-digit' })}</b><button class="icon" data-a="dday" data-v="1" ${isToday ? 'disabled' : ''}>›</button></div>
    ${progressCard(p, day, false)}`;
  for (const [m, label] of MEALS) {
    const items = list.filter(e => e.meal === m);
    const s = sumLog(items);
    html += `<section class="card list"><div class="row between"><h4>${label}</h4><small class="muted">${fmt(s.kcal)} kcal · ${fmt(s.protein)} g E</small></div>
      ${items.map(e => `<div class="item"><span class="grow">${esc(e.name)}<small>${e.grams ? fmt(e.grams) + ' g · ' : ''}${fmt(e.kcal)} kcal · ${fmt(e.protein, 1)} g Eiweiß</small></span><button class="icon del" data-a="dellog" data-v="${e.id}">🗑</button></div>`).join('')}
      <button class="btn small ghost" data-a="addfood" data-v="${m}">+ Eintragen</button></section>`;
  }
  html += weightCard(p);
  return html;
}

function weightCard(p) {
  const ws = S.weights.filter(w => w.person === p).slice(-90);
  const last = ws[ws.length - 1];
  let chart = '<p class="small muted">Noch keine Einträge – trag dein Gewicht regelmäßig ein (am besten morgens).</p>';
  if (ws.length >= 2) {
    const W = 320, H = 120, pad = 24;
    const xs = ws.map(w => new Date(w.day + 'T12:00').getTime()), ys = ws.map(w => +w.kg);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys) - 0.5, y1 = Math.max(...ys) + 0.5;
    const X = v => pad + (v - x0) / Math.max(1, x1 - x0) * (W - pad - 6), Y = v => 8 + (y1 - v) / (y1 - y0) * (H - 28);
    const pts = ws.map((w, i) => `${X(xs[i]).toFixed(1)},${Y(ys[i]).toFixed(1)}`).join(' ');
    chart = `<svg viewBox="0 0 ${W} ${H}" class="wchart"><text x="2" y="${Y(y1 - 0.5) + 4}" class="ax">${fmt(y1 - 0.5, 1)}</text><text x="2" y="${Y(y0 + 0.5) + 4}" class="ax">${fmt(y0 + 0.5, 1)}</text>
      <polyline points="${pts}" class="wline"/>${ws.map((w, i) => `<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(ys[i]).toFixed(1)}" r="3" class="wdot"/>`).join('')}
      <text x="${pad}" y="${H - 4}" class="ax">${new Date(x0).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })}</text><text x="${W - 6}" y="${H - 4}" class="ax" text-anchor="end">${new Date(x1).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })}</text></svg>
      <p class="small">Veränderung: <b>${fmt(ys[ys.length - 1] - ys[0], 1)} kg</b> seit ${new Date(x0).toLocaleDateString('de-AT')}</p>`;
  }
  return `<section class="card"><h3>Gewicht ${esc(L.personName(p))}</h3>
    <form id="weight" class="addrow w2"><input name="kg" type="number" step="0.1" inputmode="decimal" placeholder="${last ? fmt(last.kg, 1) : 'kg'}" required><button class="btn primary" type="submit">Speichern</button></form>
    ${chart}
    ${last && Math.abs(+last.kg - +S.profiles[p].weight) >= 0.1 ? `<button class="btn small ghost" data-a="weight2profile" data-v="${last.kg}">Ziele mit ${fmt(last.kg, 1)} kg neu berechnen</button>` : ''}</section>`;
}

// ---- Eintragen (Modal) ----
function addModal() {
  const A = S.add;
  const mealSel = `<select id="addmeal">${MEALS.map(([k, n]) => `<option value="${k}" ${A.meal === k ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
  const head = t => `<div class="mhead"><h2>${t}</h2><button class="icon" data-a="closeadd">✕</button></div>`;
  if (A.step === 'scan') return head('Barcode scannen') + `<video id="scanvideo" playsinline muted autoplay class="scanvideo"></video>
    <p class="small muted" id="scanmsg">Barcode in den Rahmen halten …</p>
    <form id="barcodeform" class="addrow w2"><input name="code" inputmode="numeric" placeholder="oder Nummer eintippen"><button class="btn primary" type="submit">Suchen</button></form>
    <button class="btn ghost" data-a="addstep" data-v="search">Zurück</button>`;
  if (A.step === 'amount') {
    const f = A.food; const g = A.grams;
    const n = T.nutFor(f, g);
    const unitBtn = f.unit && !['g', 'ml', 'EL', 'TL', 'Prise'].includes(f.unit) ? `<button type="button" class="chipbtn" data-a="setgrams" data-v="${f.unitW}">1 ${esc(f.unit)} (${f.unitW} g)</button>` : '';
    return head('Menge') + `<h3>${esc(f.name)}</h3><p class="small muted">${esc(f.brand || '')} · je 100 g: ${fmt(f.per100.kcal)} kcal, ${fmt(f.per100.protein, 1)} g Eiweiß, ${fmt(f.per100.carbs, 1)} g KH, ${fmt(f.per100.fat, 1)} g Fett</p>
      <form id="amountform"><label>Menge in Gramm<input id="grams" name="grams" type="number" inputmode="decimal" value="${g}" required></label>
      <div class="chips">${f.serving ? `<button type="button" class="chipbtn" data-a="setgrams" data-v="${f.serving}">${esc(f.servingLabel || '1 Portion')} (${fmt(f.serving)} g)</button>` : ''}${unitBtn}${[50, 100, 150, 200, 250].map(v => `<button type="button" class="chipbtn" data-a="setgrams" data-v="${v}">${v} g</button>`).join('')}</div>
      <p class="nut" id="amountnut">${nutLine(n)}</p>
      <label>Mahlzeit${mealSel}</label>
      <button class="btn primary" type="submit">Eintragen</button></form>
      <button class="btn ghost" data-a="addstep" data-v="search">Zurück</button>`;
  }
  if (A.step === 'custom') return head('Eigenes Lebensmittel') + `<p class="small muted">Werte von der Packung (je 100 g) abschreiben. Es wird gespeichert und ist beim nächsten Mal in der Suche – auch für ${S.person === 'rene' ? 'Nadine' : 'René'}.</p>
    <form id="customform" class="grid2">
      <label class="span2">Name<input name="name" required value="${esc(A.query || '')}"></label>
      <label>Marke<input name="brand"></label><label>Barcode<input name="barcode" inputmode="numeric" value="${esc(A.barcode || '')}"></label>
      <label>kcal / 100 g<input name="kcal" type="number" step="any" inputmode="decimal" required></label><label>Eiweiß g<input name="protein" type="number" step="any" inputmode="decimal" required></label>
      <label>Kohlenhydrate g<input name="carbs" type="number" step="any" inputmode="decimal" value="0"></label><label>Fett g<input name="fat" type="number" step="any" inputmode="decimal" value="0"></label>
      <label class="span2">Portion (g, optional)<input name="serving" type="number" step="any" inputmode="decimal"></label>
      <button class="btn primary span2" type="submit">Speichern & weiter</button></form>
      <button class="btn ghost" data-a="addstep" data-v="search">Zurück</button>`;
  if (A.step === 'quick') return head('Schnell eintragen') + `<form id="quickform" class="grid2">
      <label class="span2">Was?<input name="name" required placeholder="z. B. Kaffee mit Milch" value="${esc(A.query || '')}"></label>
      <label>kcal<input name="kcal" type="number" inputmode="decimal" required></label><label>Eiweiß g<input name="protein" type="number" step="any" inputmode="decimal" value="0"></label>
      <label>Kohlenhydrate g<input name="carbs" type="number" step="any" inputmode="decimal" value="0"></label><label>Fett g<input name="fat" type="number" step="any" inputmode="decimal" value="0"></label>
      <label class="span2">Mahlzeit${mealSel}</label>
      <button class="btn primary span2" type="submit">Eintragen</button></form>
      <button class="btn ghost" data-a="addstep" data-v="search">Zurück</button>`;
  // Suche
  if (A.mode === 'assign') return head('Unser Produkt') + `<p class="small">Für <b>${esc(ING[A.ingId].n)}</b>: Packung im Regal scannen oder suchen. Danach steht das Produkt in jeder Einkaufsliste dabei.</p>
    ${productFor(A.ingId) ? `<p class="note">Aktuell: ${esc(productLabel(A.ingId))} <button class="btn small ghost" data-a="unassign" data-v="${A.ingId}">entfernen</button></p>` : ''}
    <div class="addtools two"><button class="btn" data-a="addstep" data-v="scan">📷 Scannen</button><button class="btn" data-a="addstep" data-v="custom">✏️ Von Hand</button></div>
    <input id="foodsearch" class="search" placeholder="Produkt suchen, z. B. Milsani Skyr …" value="${esc(A.query || '')}" autocomplete="off">
    <div id="foodresults">${foodResults()}</div>`;
  return head('Eintragen') + `<div class="addtools"><button class="btn" data-a="addstep" data-v="scan">📷 Scannen</button><button class="btn" data-a="addstep" data-v="custom">✏️ Neu</button><button class="btn" data-a="addstep" data-v="quick">⚡ kcal</button></div>
    <input id="foodsearch" class="search" placeholder="Eintippen, z. B. Laugenstriezel, Skyr, Banane …" value="${esc(A.query || '')}" autocomplete="off">
    <div id="foodresults">${foodResults()}</div>`;
}

function foodResults() {
  const A = S.add;
  const row = (f, i, src) => `<button class="card rcard" data-a="pickfood" data-src="${src}" data-v="${i}"><div class="grow"><b>${esc(f.name)}</b><br><small class="muted">${esc(f.brand || '')}</small></div><div class="rnut"><b>${fmt(f.per100.kcal)}</b><small>kcal/100 g</small><b>${fmt(f.per100.protein, 1)} g</b><small>Eiweiß</small></div></button>`;
  if (!A.query && A.mode === 'assign') return '';
  if (!A.query) {
    const seen = new Set(); const rec = [];
    for (const e of [...S.log].reverse()) { if (e.person !== me() || seen.has(e.name) || (e.ref || '').startsWith('plan:')) continue; seen.add(e.name); rec.push(e); if (rec.length >= 12) break; }
    A.recentList = rec;
    return rec.length ? `<h4>Zuletzt gegessen</h4>${rec.map((e, i) => `<div class="item"><span class="grow">${esc(e.name)}<small>${e.grams ? fmt(e.grams) + ' g · ' : ''}${fmt(e.kcal)} kcal · ${fmt(e.protein, 1)} g Eiweiß</small></span><button class="btn small primary" data-a="readd" data-v="${i}">+</button></div>`).join('')}` : '<p class="small muted center-t">Tipp: Barcode scannen geht am schnellsten.</p>';
  }
  A.local = T.searchLocal(A.query, S.foods.filter(f => !String(f.source || '').startsWith('zutat:')));
  return `${A.local.map((f, i) => row(f, i, 'local')).join('')}
    ${A.local.length ? '' : '<p class="small muted">Nichts in der eigenen Liste gefunden.</p>'}
    ${A.online ? A.online.map((f, i) => row(f, i, 'online')).join('') || '<p class="small muted">Online nichts gefunden.</p>' : `<button class="btn" data-a="offsearch">🌐 Online suchen (Open Food Facts)</button>`}
    <div class="addtools two"><button class="btn" data-a="addstep" data-v="custom">✏️ „${esc(A.query)}“ selbst anlegen</button><button class="btn" data-a="addstep" data-v="quick">⚡ Nur kcal eintragen</button></div>
    ${A.loading ? '<div class="center-t"><div class="spinner inline"></div></div>' : ''}`;
}

function openAdd(meal) { S.add = { meal, step: 'search', query: '', grams: 100 }; S.modal = addModal; render(); }
function addStep(step) {
  T.stopScanner();
  S.add.step = step; S.modal = addModal; render();
  if (step === 'scan') {
    const v = document.getElementById('scanvideo');
    T.startScanner(v, code => lookupBarcode(code), msg => { const m = document.getElementById('scanmsg'); if (m) m.textContent = msg; });
  }
  if (step === 'search') setTimeout(() => document.getElementById('foodsearch')?.focus(), 50);
}
async function lookupBarcode(code) {
  code = String(code).trim(); if (!code) return;
  const m = document.getElementById('scanmsg'); if (m) m.textContent = `Gefunden: ${code} – suche Produkt …`;
  const own = S.foods.find(f => f.barcode === code);
  let food = own ? T.fromDB(own) : null;
  if (!food) { try { food = await T.offByBarcode(code); } catch (_) { food = null; } }
  if (!food) { S.add.barcode = code; S.add.query = ''; toast('Produkt nicht gefunden – bitte einmal selbst anlegen'); addStep('custom'); return; }
  if (!own && food.source === 'off') {
    const { data } = await S.sb.from('foods').insert({ barcode: code, name: food.name, brand: food.brand, kcal: food.per100.kcal, protein: food.per100.protein, carbs: food.per100.carbs, fat: food.per100.fat, serving_g: food.serving, source: 'off' }).select().single();
    if (data) { S.foods.push(data); food = T.fromDB(data); }
  }
  chooseFood(food);
}
function chooseFood(food) {
  if (S.add.mode === 'assign') { assignProduct(S.add.ingId, food); return; }
  S.add.food = food; S.add.grams = Math.round(food.serving || 100); addStep('amount');
}
const productFor = id => S.foods.find(f => f.source === 'zutat:' + id);
const productLabel = id => { const f = productFor(id); return f ? [f.brand, f.name].filter(Boolean).join(' – ') : ''; };
async function assignProduct(id, food) {
  T.stopScanner();
  const old = productFor(id);
  if (old) { await S.sb.from('foods').delete().eq('id', old.id); S.foods = S.foods.filter(f => f.id !== old.id); }
  const row = { name: food.name, brand: food.brand && food.brand !== 'Richtwert' && food.brand !== 'Grundzutat' ? food.brand : null, kcal: food.per100.kcal, protein: food.per100.protein, carbs: food.per100.carbs, fat: food.per100.fat, serving_g: food.serving, source: 'zutat:' + id };
  const { data, error } = await S.sb.from('foods').insert(row).select().single();
  if (error) return toast('Fehler: ' + error.message);
  S.foods.push(data); S.add = null; S.modal = null; toast('Produkt gespeichert'); render();
}

// ---- Woche ----
function viewWeek() {
  const ws = L.addDays(L.mondayOf(new Date()), 7 * S.weekOffset);
  const label = `${ws.toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })} – ${L.addDays(ws, 6).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit' })}`;
  const plan = planOf();
  const wd = (new Date().getDay() + 6) % 7;
  let html = `<header class="hero"><h1>Woche</h1><div class="seg">
      <button class="${S.weekOffset === 0 ? 'on' : ''}" data-a="week" data-v="0">Diese</button>
      <button class="${S.weekOffset === 1 ? 'on' : ''}" data-a="week" data-v="1">Nächste</button></div></header>
    <p class="muted center-t">${label}</p>`;
  if (S.weekOffset === 0 && wd >= 3 && !planOf(1)) html += `<div class="card hint">📝 Es ist Zeit, die nächste Woche zu planen – dann steht die Einkaufsliste bis Freitag. <button class="btn small" data-a="week" data-v="1">Nächste Woche planen</button></div>`;
  if (!plan) return html + `<div class="card center-t"><p>Noch kein Plan.</p><button class="btn primary" data-a="propose">✨ Vorschlag erstellen</button></div>`;

  const tgs = tg();
  const lp = L.lunchPlan(plan, tgs);
  html += `<section class="card"><div class="row between"><h3>Meal Prep Mittag</h3>
      <div class="seg small"><button class="${plan.days === 4 ? 'on' : ''}" data-a="days" data-v="4">Mo–Do</button><button class="${(plan.days || 5) === 5 ? 'on' : ''}" data-a="days" data-v="5">Mo–Fr</button></div></div>`;
  for (const slot of ['A', 'B']) {
    const x = lp[slot]; const r = x?.recipe;
    if (!r) continue;
    const a = avg(r.id);
    html += `<div class="pick"><div class="slot">${slot}</div><div class="grow"><b>${esc(r.title)}</b><br>${badge(r)} <small>${r.time} Min. · ${r.shelf} Tage haltbar${a ? ` · ★ ${fmt(a, 1)}` : ''}${r.fresh ? ' · frische Komponente' : ''}</small></div>
      <button class="icon" data-a="swap" data-v="${slot}" title="Neu würfeln">🔄</button><button class="icon" data-a="choose" data-v="lunch:${slot}" title="Auswählen">☰</button></div>`;
  }
  // Dosen-Tabelle
  const days = plan.days || 5;
  html += `<table class="doses"><tr><th></th>${L.DAYS.slice(0, days).map(d => `<th>${d[0].toUpperCase()}</th>`).join('')}</tr>
    ${L.PERSONS.map(([pid, pn]) => `<tr><td>${pn}</td>${L.DAYS.slice(0, days).map(([dk]) => {
      const s = ['A', 'B'].find(sl => lp[sl]?.eaters.some(e => e.day === dk && e.person === pid));
      const e = lp[s]?.eaters.find(e => e.day === dk && e.person === pid);
      return `<td class="d${s}">${s || ''}${e?.freeze ? '❄️' : ''}</td>`;
    }).join('')}</tr>`).join('')}</table>
    <p class="small muted">❄️ = am Sonntag einfrieren (länger als haltbar). Ziel Mittag: René ${fmt(tgs.rene.meals.lunch.kcal)} kcal, Nadine ${fmt(tgs.nadine.meals.lunch.kcal)} kcal.</p>
    <button class="btn primary" data-a="cook">👨‍🍳 Sonntag: Kochplan & Abfüllen</button></section>`;

  // Abendessen
  const dinners = RECIPES.filter(r => r.meal === 'dinner');
  html += `<section class="card"><h3>Abendessen</h3>${L.DAYS.map(([dk, dn]) => `
    <div class="row dayrow"><span class="dayname">${dn.slice(0, 2)}</span>
      <select data-a="dinner" data-v="${dk}"><option value="">– nichts geplant –</option>${dinners.map(r => `<option value="${r.id}" ${plan.dinners?.[dk] === r.id ? 'selected' : ''}>${esc(r.title)}</option>`).join('')}</select>
      <button class="icon" data-a="swapdinner" data-v="${dk}">🔄</button></div>`).join('')}</section>`;

  // Frühstück & Nachspeise
  const bfs = RECIPES.filter(r => r.meal === 'breakfast');
  const dess = RECIPES.filter(r => r.meal === 'dessert');
  html += `<section class="card"><h3>Frühstück</h3>
    <select data-a="breakfast">${bfs.map(r => `<option value="${r.id}" ${plan.breakfast?.default === r.id ? 'selected' : ''}>${esc(r.title)}</option>`).join('')}<option value="" ${!plan.breakfast?.default ? 'selected' : ''}>– nicht einplanen –</option></select>
    <label class="check"><input type="checkbox" data-a="bfshop" ${plan.breakfast?.shop === false ? '' : 'checked'}> Frühstück mit einkaufen</label>
    <label class="check"><input type="checkbox" data-a="bfweekend" ${plan.breakfast?.weekend === false ? '' : 'checked'}> auch fürs Wochenende</label>
    <h3>Nachspeise</h3>
    <select data-a="dessert"><option value="">– keine –</option>${dess.map(r => `<option value="${r.id}" ${plan.dessert === r.id ? 'selected' : ''}>${esc(r.title)}</option>`).join('')}</select></section>
    <section class="card"><button class="btn primary" data-a="genlist">🛒 Einkaufsliste für diese Woche erzeugen</button>
    <p class="small muted">Vier Listen: 🍱 Meal Prep (Sonntag), 🍽 Abendessen, 🥣 Frühstück, 🍰 Nachspeise. Bei jedem Eintrag steht, wofür er gebraucht wird. Eure eigenen Einträge bleiben.</p>
    <button class="btn ghost" data-a="propose">✨ Ganze Woche neu vorschlagen</button></section>`;
  return html;
}

// ---- Kochplan ----
function cookModal() {
  const plan = planOf();
  const tgs = tg();
  const lp = L.lunchPlan(plan, tgs);
  const tot = Object.values(lp).reduce((s, x) => s + (x.recipe.time || 0), 0);
  let h = `<div class="mhead"><h2>Sonntag: Kochplan</h2><button class="icon" data-a="close">✕</button></div>
    <p class="small">Geschätzt ca. ${fmt(Math.round(tot * 0.75 / 5) * 5)} Min., wenn du parallel arbeitest: zuerst Reis/Nudeln und alles, was in den Ofen kommt, aufsetzen.</p>`;
  for (const slot of ['A', 'B']) {
    const x = lp[slot]; if (!x) continue;
    const r = x.recipe;
    h += `<section class="cook"><h3><span class="slot">${slot}</span> ${esc(r.title)}</h3>
      <p class="small">Menge: ×${fmt(x.scale, 2)} vom Grundrezept${x.mainTotal ? ` – passend zu ${fmt(x.mainTotal)} g ${esc(ING[r.main].n)}` : ''}</p>
      <ul class="ing">${L.scaledIngredients(r, x.scale).map(i => `<li class="${i.pantry ? 'pantry' : ''}"><b>${esc(i.label)}</b> ${esc(i.name)}${i.note ? ` <small>(${esc(i.note)})</small>` : ''}</li>`).join('')}</ul>
      <ol class="steps">${r.prep.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <h4>Abfüllen</h4>
      <label class="inline">Gesamtgewicht fertig (g) <input type="number" inputmode="numeric" data-a="pot" data-v="${slot}" value="${plan.pot?.[slot] || ''}" placeholder="z. B. 3200"></label>
      <table class="fill"><tr><th>Dose</th><th>Anteil</th><th>Gramm</th>${r.fresh ? '<th>roh</th>' : ''}<th>kcal</th></tr>
      ${x.eaters.map(e => `<tr><td>${e.day.toUpperCase()} ${L.personName(e.person)}${e.freeze ? ' ❄️' : ''}</td><td>${fmt(e.share * 100)} %</td><td>${plan.pot?.[slot] ? fmt(plan.pot[slot] * e.share) + ' g' : '–'}</td>${r.fresh ? `<td>${fmt((x.mainTotal || 0) * e.share)} g</td>` : ''}<td>${fmt(e.nut.kcal)}</td></tr>`).join('')}</table>
      <p class="small muted">Tipp: Topf vorher leer wiegen (Tara), dann fertig wiegen und das Gewicht eintragen.</p></section>`;
  }
  return h;
}

// ---- Rezepte ----
function viewRecipes() {
  const list = RECIPES.filter(r => r.meal === S.filter && (!S.search || r.title.toLowerCase().includes(S.search.toLowerCase())));
  return `<header class="hero"><h1>Rezepte</h1></header>
    <div class="chips">${Object.entries(MEAL_LABEL).map(([k, v]) => `<button class="${S.filter === k ? 'on' : ''}" data-a="filter" data-v="${k}">${v}</button>`).join('')}</div>
    <input class="search" placeholder="Suchen …" value="${esc(S.search)}" data-a="search">
    ${list.map(r => {
      const pp = L.perPortion(r); const a = avg(r.id);
      const bad = L.dislikeHit(r, dislikes());
      return `<button class="card rcard" data-a="recipe" data-v="${r.id}"><div class="grow"><b>${esc(r.title)}</b><br>${badge(r)} <small>${r.time} Min.${a ? ` · ★ ${fmt(a, 1)}` : ''}</small>${bad ? `<br><small class="warn-t">enthält ${esc(bad)}</small>` : ''}</div>
        <div class="rnut"><b>${fmt(pp.protein)} g</b><small>Eiweiß</small><b>${fmt(pp.kcal)}</b><small>kcal</small></div></button>`;
    }).join('')}
    <p class="small muted center-t">Werte je Portion des Grundrezepts. Keine Champignons 😉</p>`;
}

function recipeModal(id, scale = null) {
  const r = L.recipeById(id);
  const sc = scale || 1;
  const pp = L.perPortion(r);
  const mine = S.ratings.find(x => x.recipe_id === id && x.person === S.person);
  const other = S.ratings.filter(x => x.recipe_id === id && x.person !== S.person);
  return `<div class="mhead"><h2>${esc(r.title)}</h2><button class="icon" data-a="close">✕</button></div>
    <p>${badge(r)} <small>${MEAL_LABEL[r.meal]} · ${r.time} Min.${r.shelf ? ` · ${r.shelf} Tage haltbar` : ''}${r.freeze ? ' · einfrierbar' : ''}</small></p>
    <p class="small">Pro Portion (Grundrezept, ${r.portions} ${r.meal === 'dessert' ? 'Stück' : 'Portionen'}):<br>${nutLine(pp)}</p>
    <h4>Zutaten ${scale ? `(für euch beide, ×${fmt(sc, 2)})` : `(${r.portions} ${r.meal === 'dessert' ? 'Stück' : 'Portionen'})`}</h4>
    <ul class="ing">${L.scaledIngredients(r, sc).map(i => `<li class="${i.pantry ? 'pantry' : ''}"><b>${esc(i.label)}</b> ${esc(i.name)}${i.note ? ` <small>(${esc(i.note)})</small>` : ''}</li>`).join('')}</ul>
    <h4>Zubereitung</h4><ol class="steps">${r.prep.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    ${r.finish ? `<div class="finish">👩‍🍳 Am Tag: ${esc(r.finish)}</div>` : ''}
    <h4>Bewertung</h4>
    <div class="rate"><span>${esc(L.personName(S.person))}:</span> ${stars(mine?.stars || 0, id, S.person, true)}</div>
    <textarea data-a="note" data-v="${id}" placeholder="Notiz (z. B. weniger Chili, mehr Sauce)">${esc(mine?.note || '')}</textarea>
    ${other.map(o => `<div class="rate"><span>${esc(L.personName(o.person))}:</span> ${stars(o.stars)} ${o.note ? `<small>„${esc(o.note)}“</small>` : ''}</div>`).join('') || `<p class="small muted">${esc(L.personName(S.person === 'rene' ? 'nadine' : 'rene'))} hat noch nicht bewertet.</p>`}`;
}

function chooseModal(meal, slot) {
  const list = RECIPES.filter(r => r.meal === meal);
  return `<div class="mhead"><h2>Gericht wählen</h2><button class="icon" data-a="close">✕</button></div>
    ${list.map(r => { const pp = L.perPortion(r); const a = avg(r.id); return `<button class="card rcard" data-a="pick" data-v="${slot}" data-r="${r.id}"><div class="grow"><b>${esc(r.title)}</b><br>${badge(r)} <small>${r.time} Min.${a ? ` · ★ ${fmt(a, 1)}` : ''}</small></div><div class="rnut"><b>${fmt(pp.protein)} g</b><small>Eiweiß</small></div></button>`; }).join('')}`;
}

// ---- Einkauf ----
const SRC = { mealprep: 'Meal Prep', abend: 'Abendessen', fruehstueck: 'Frühstück', nachspeise: 'Nachspeise', alltag: 'Alltag', woche: 'Plan', manuell: 'Eigene' };
function viewShopping() {
  const f = S.shopFilter || 'alle';
  const all = [...S.shopping];
  const items = all.filter(i => f === 'alle' || (f === 'eigene' ? (i.source || 'manuell') === 'manuell' : i.source === f));
  const open = items.filter(i => !i.done);
  const byShop = S.shopGroup !== 'regal';
  const catGroups = list => CATS.filter(([k]) => k !== 'vorrat').map(([k, n]) => [k, n, list.filter(i => (i.cat || 'sonstiges') === k)]).filter(g => g[2].length);
  const nonPantry = open.filter(i => i.cat !== 'vorrat');
  let groups;
  if (byShop) {
    const order = ['Hofer', 'Spar', 'dm', 'Asia-Shop', 'Fischhändler', 'Eigene Einträge'];
    const buckets = {};
    for (const i of nonPantry) { const sh = itemShop(i); const key = sh ? sh.split(/ |·/)[0] : 'Eigene Einträge'; (buckets[key] = buckets[key] || []).push(i); }
    groups = Object.keys(buckets).sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99).map(k => [k, `🏪 ${k === 'Eigene Einträge' ? k : k}`, buckets[k]]);
  } else groups = catGroups(nonPantry);
  const pantry = open.filter(i => i.cat === 'vorrat');
  const done = items.filter(i => i.done);
  const cnt = k => all.filter(i => !i.done && (k === 'eigene' ? (i.source || 'manuell') === 'manuell' : i.source === k)).length;
  return `<header class="hero"><h1>Einkauf</h1><small class="muted">${open.length} offen</small></header>
    <div class="chips wrap">${[['alle', 'Alle', open.length], ['mealprep', '🍱 Meal Prep', cnt('mealprep')], ['abend', '🍽 Abendessen', cnt('abend')], ['fruehstueck', '🥣 Frühstück', cnt('fruehstueck')], ['nachspeise', '🍰 Nachspeise', cnt('nachspeise')], ['eigene', '✏️ Eigene', cnt('eigene')], ...(cnt('alltag') ? [['alltag', 'Alt (Alltag)', cnt('alltag')]] : [])]
      .map(([k, t, c]) => `<button class="${f === k ? 'on' : ''}" data-a="shopfilter" data-v="${k}">${t}${k !== 'alle' && c ? ` <b>${c}</b>` : ''}</button>`).join('')}</div>
    <form id="additem" class="card addrow"><input name="text" placeholder="Hinzufügen, z. B. Zahnpasta" autocomplete="off" required>
      <select name="cat">${CATS.map(([k, n]) => `<option value="${k}" ${k === 'sonstiges' ? 'selected' : ''}>${n.split(' (')[0]}</option>`).join('')}</select>
      <button class="btn primary" type="submit">+</button></form>
    <div class="seg small groupsel"><button class="${byShop ? 'on' : ''}" data-a="shopgroup" data-v="laden">Nach Geschäft</button><button class="${byShop ? '' : 'on'}" data-a="shopgroup" data-v="regal">Nach Regal</button></div>
    ${groups.map(([k, n, list]) => byShop
      ? `<section class="card list"><h3 class="shophead">${esc(n)}</h3>${catGroups(list).map(([ck, cn, cl]) => `<h4>${cn}</h4>${cl.map(itemRow).join('')}`).join('')}</section>`
      : `<section class="card list"><h4>${n}</h4>${list.map(itemRow).join('')}</section>`).join('') || (pantry.length ? '' : '<p class="muted center-t">Alles erledigt 🎉</p>')}
    ${byShop && nonPantry.length ? '<p class="small muted center-t">Geschäfte sind Richtwerte – Sortimente wechseln.</p>' : ''}
    ${pantry.length ? `<details class="card list"><summary><b>Vorrat prüfen (${pantry.length})</b> <small class="muted">– meist daheim: Gewürze, Öl, Saucen</small></summary>${pantry.map(itemRow).join('')}</details>` : ''}
    ${done.length ? `<section class="card list done"><div class="row between"><h4>Erledigt (${done.length})</h4><button class="btn small ghost" data-a="cleardone">Löschen</button></div>${done.map(itemRow).join('')}</section>` : ''}`;
}
const itemShop = i => (i.source && i.source !== 'manuell' && NAME2ID[i.text]) ? shopOf(NAME2ID[i.text]) : null;
const itemRow = i => `<div class="item ${i.done ? 'done' : ''}" data-a="toggle" data-v="${i.id}"><span class="box">${i.done ? '✓' : ''}</span><span class="grow">${esc(i.text)}${i.qty ? `<small>${esc(i.qty)}</small>` : ''}${itemShop(i) && itemShop(i) !== 'Hofer' ? `<small class="shop">🏪 ${esc(itemShop(i))}</small>` : ''}${NAME2ID[i.text] && productFor(NAME2ID[i.text]) ? `<small class="prod">🏷 ${esc(productLabel(NAME2ID[i.text]))}</small>` : ''}</span>${NAME2ID[i.text] && ING[NAME2ID[i.text]].cat !== 'vorrat' && !i.done ? `<button class="icon assign" data-a="assign" data-v="${NAME2ID[i.text]}" title="Unser Produkt festlegen">🏷</button>` : ''}${S.shopFilter === 'alle' || !S.shopFilter ? `<span class="tag src-${esc(i.source || 'manuell')}">${SRC[i.source] || 'Eigene'}</span>` : ''}<button class="icon del" data-a="delitem" data-v="${i.id}">🗑</button></div>`;

// ---- Ziele ----
function viewProfile() {
  return `<header class="hero"><h1>Ziele</h1></header>
    ${L.PERSONS.map(([pid, pn]) => {
      const p = S.profiles[pid]; const t = L.targets(p);
      const f = (k, label, type = 'number', step = '1') => `<label>${label}<input type="${type}" step="${step}" inputmode="decimal" name="${k}" value="${esc(p[k])}"></label>`;
      return `<form class="card profile" data-person="${pid}"><h3>${pn}${p.placeholder ? ' <small class="note">Platzhalter – bitte anpassen</small>' : ''}</h3>
        <div class="grid2">
          <label>Geschlecht<select name="sex"><option value="m" ${p.sex === 'm' ? 'selected' : ''}>männlich</option><option value="w" ${p.sex === 'w' ? 'selected' : ''}>weiblich</option></select></label>
          ${f('age', 'Alter')}${f('weight', 'Gewicht (kg)', 'number', '0.1')}${f('height', 'Größe (cm)')}
          ${f('trainings', 'Trainings / Woche', 'number', '0.5')}
          <label>Ziel<select name="goal"><option value="abnehmen" ${p.goal === 'abnehmen' ? 'selected' : ''}>Fett abbauen</option><option value="halten" ${p.goal === 'halten' ? 'selected' : ''}>Halten</option><option value="aufbauen" ${p.goal === 'aufbauen' ? 'selected' : ''}>Aufbauen</option></select></label>
          ${f('delta', 'Defizit/Überschuss (kcal)', 'number', '50')}${f('proteinPerKg', 'Eiweiß g/kg', 'number', '0.1')}${f('fatPerKg', 'Fett g/kg', 'number', '0.1')}
          <label class="span2">Mag ich nicht (mit Komma trennen)<input type="text" name="dislikes" value="${esc(p.dislikes || '')}" placeholder="z. B. Champignons, Oliven"></label>
        </div>
        <div class="calc"><div><small>Grundumsatz</small><b>${fmt(t.bmr)}</b></div><div><small>Bedarf</small><b>${fmt(t.tdee)}</b></div><div><small>Ziel</small><b>${fmt(t.kcal)}</b></div></div>
        <p class="small">Täglich: <b>${t.protein} g</b> Eiweiß · ${t.fat} g Fett · ${t.carbs} g Kohlenhydrate<br>
        Frühstück ${fmt(t.meals.breakfast.kcal)} · Mittag ${fmt(t.meals.lunch.kcal)} · Abend ${fmt(t.meals.dinner.kcal)} · Snack/Nachspeise ${fmt(t.meals.snack.kcal)} kcal</p>
        <button class="btn primary" type="submit">Speichern & neu berechnen</button></form>`;
    }).join('')}
    <section class="card small muted"><p>Berechnung: Mifflin-St Jeor × Aktivitätsfaktor (1,2 + 0,1 je Training). Startwerte – nach 2–3 Wochen anhand der Waage anpassen (z. B. Defizit ±100–200 kcal).</p>
    <p>Angemeldet als ${esc(S.session?.user?.email)} (${esc(L.personName(S.person))})</p><p>App-Version ${APP_VERSION}</p><button class="btn ghost" data-a="logout">Abmelden</button></section>`;
}

// ---------------- Speichern ----------------
async function savePlan(plan, off = S.weekOffset) {
  const ws = weekStartIso(off);
  S.plans[ws] = plan;
  render();
  const { error } = await S.sb.from('week_plans').upsert({ week_start: ws, data: plan, updated_at: new Date().toISOString() });
  if (error) toast('Speichern fehlgeschlagen: ' + error.message);
}
const dislikes = () => L.PERSONS.flatMap(([p]) => String(S.profiles[p].dislikes || '').split(',')).map(x => x.trim().toLowerCase()).filter(Boolean);
const previousPlans = () => [1, 2, 3].map(i => S.plans[weekStartIso(S.weekOffset - i)]).filter(Boolean);

async function generateList() {
  const ws = weekStartIso();
  const plan = planOf();
  const bf = plan.breakfast || {};
  const p2 = { ...plan, breakfast: { ...bf, days: Object.fromEntries(L.DAYS.map(([d], i) => [d, bf.weekend === false && i >= 5 ? '' : (bf.default || '')])) } };
  const parts = L.LIST_PARTS.map(([k, n]) => [k, n, L.shoppingList(p2, tg(), k)]);
  if (!confirm(`Einkaufsliste für die Woche ab ${new Date(ws + 'T12:00').toLocaleDateString('de-AT')} erzeugen?\n\n${parts.map(([, n, l]) => `${n}: ${l.length} Einträge`).join('\n')}\n\nBisherige Plan-Einträge dieser Woche werden ersetzt, eure eigenen bleiben.`)) return;
  await S.sb.from('shopping_items').delete().in('source', ['woche', 'mealprep', 'alltag', 'abend', 'fruehstueck', 'nachspeise']).eq('week_start', ws);
  const row = src => i => ({ text: i.text, qty: [i.qty, i.for ? `für ${i.for}` : ''].filter(Boolean).join(' · '), cat: i.cat, source: src, week_start: ws, done: false });
  const { error } = await S.sb.from('shopping_items').insert(parts.flatMap(([k, , l]) => l.map(row(k))));
  if (error) { toast('Fehler: ' + error.message); return; }
  await loadShopping();
  S.tab = 'einkauf'; S.shopFilter = 'alle'; render(); toast('Einkaufsliste erstellt');
}

async function saveRating(rid, starsN, note) {
  const cur = S.ratings.find(x => x.recipe_id === rid && x.person === S.person) || { recipe_id: rid, person: S.person };
  const row = { recipe_id: rid, person: S.person, stars: starsN ?? cur.stars ?? 3, note: note ?? cur.note ?? null, updated_at: new Date().toISOString() };
  S.ratings = [...S.ratings.filter(x => !(x.recipe_id === rid && x.person === S.person)), row];
  const { error } = await S.sb.from('ratings').upsert(row);
  if (error) toast('Fehler: ' + error.message);
}

// ---------------- Ereignisse ----------------
document.addEventListener('click', async ev => {
  const el = ev.target.closest('[data-a]');
  if (!el) return;
  const a = el.dataset.a, v = el.dataset.v;
  if (a === 'close-bg' && ev.target !== el) return;
  const plan = planOf();
  switch (a) {
    case 'tab': S.tab = v; S.modal = null; render(); window.scrollTo(0, 0); break;
    case 'viewas': S.viewAs = v; render(); break;
    case 'week': S.weekOffset = +v; S.tab = 'woche'; render(); break;
    case 'close': case 'close-bg': T.stopScanner(); S.add = null; S.modal = null; render(); break;
    case 'logout': await S.sb.auth.signOut(); location.reload(); break;
    case 'signup': {
      const f = document.getElementById('login');
      const email = f.email.value.trim(), pw = f.pw.value;
      if (!email || pw.length < 6) return renderLogin('Bitte E-Mail und ein Passwort mit mind. 6 Zeichen eingeben.');
      const { error } = await S.sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: location.href } });
      renderLogin(error ? error.message : 'Konto angelegt. Falls eine Bestätigungs-Mail kommt: Link öffnen, dann hier anmelden.');
      break;
    }
    case 'propose': {
      if (plan && !confirm('Den Plan dieser Woche durch einen neuen Vorschlag ersetzen?')) return;
      await savePlan(L.propose({ dislikes: dislikes(), ratings: S.ratings, previous: previousPlans(), days: plan?.days || 5 }));
      toast('Vorschlag erstellt'); break;
    }
    case 'days': await savePlan({ ...plan, days: +v }); break;
    case 'swap': {
      const other = v === 'A' ? 'B' : 'A';
      const np = L.propose({ dislikes: dislikes(), ratings: S.ratings, previous: [plan, ...previousPlans()], keep: { [other]: plan.lunch[other], dinners: plan.dinners, dessert: plan.dessert, breakfast: plan.breakfast } });
      await savePlan({ ...plan, lunch: { ...plan.lunch, [v]: np.lunch[v] } }); break;
    }
    case 'swapdinner': {
      const keep = { ...plan.dinners }; delete keep[v];
      const np = L.propose({ dislikes: dislikes(), ratings: S.ratings, previous: [plan], keep: { A: plan.lunch.A, B: plan.lunch.B, dinners: keep } });
      await savePlan({ ...plan, dinners: { ...plan.dinners, [v]: np.dinners[v] || plan.dinners[v] } }); break;
    }
    case 'choose': { const [meal, slot] = v.split(':'); S.modal = () => chooseModal(meal, slot); render(); break; }
    case 'pick': S.modal = null; await savePlan({ ...plan, lunch: { ...plan.lunch, [v]: el.dataset.r } }); break;
    case 'cook': S.modal = cookModal; render(); break;
    case 'recipe': { const sc = el.dataset.scale ? +el.dataset.scale : null; S.modal = () => recipeModal(v, sc); render(); break; }
    case 'rate': await saveRating(el.dataset.r, +v); render(); break;
    case 'filter': S.filter = v; render(); break;
    case 'shopfilter': S.shopFilter = v; render(); break;
    case 'shopgroup': S.shopGroup = v; render(); break;
    case 'eat': {
      const ok = await addLog({ day: todayIso(), meal: el.dataset.meal, name: el.dataset.name, ref: el.dataset.ref, grams: el.dataset.g ? +el.dataset.g : null, kcal: el.dataset.k, protein: el.dataset.p, carbs: el.dataset.c, fat: el.dataset.f, source: 'plan' });
      if (ok) { toast('Eingetragen'); render(); } break;
    }
    case 'dday': { const nd = L.isoDate(L.addDays(new Date(diaryIso() + 'T12:00'), +v)); S.diaryDate = nd > todayIso() ? todayIso() : nd; render(); break; }
    case 'dellog': S.log = S.log.filter(e => e.id !== v); render(); await S.sb.from('food_log').delete().eq('id', v); break;
    case 'addfood': openAdd(v); break;
    case 'assign': S.add = { mode: 'assign', ingId: v, step: 'search', query: '' }; S.modal = addModal; render(); break;
    case 'unassign': { const f = productFor(v); if (f) { await S.sb.from('foods').delete().eq('id', f.id); S.foods = S.foods.filter(x => x.id !== f.id); } S.add = null; S.modal = null; render(); break; }
    case 'closeadd': T.stopScanner(); S.add = null; S.modal = null; render(); break;
    case 'addstep': addStep(v); break;
    case 'offsearch': {
      S.add.loading = true; S.add.online = null; document.getElementById('foodresults').innerHTML = foodResults();
      try { S.add.online = await T.offSearch(S.add.query); } catch (e) { toast(e.message); S.add.online = []; }
      S.add.loading = false; const r = document.getElementById('foodresults'); if (r) r.innerHTML = foodResults(); break;
    }
    case 'pickfood': {
      let food = (el.dataset.src === 'online' ? S.add.online : S.add.local)[+v];
      if (food.source === 'off' && food.barcode && !S.foods.some(f => f.barcode === food.barcode)) {
        const { data } = await S.sb.from('foods').insert({ barcode: food.barcode, name: food.name, brand: food.brand, kcal: food.per100.kcal, protein: food.per100.protein, carbs: food.per100.carbs, fat: food.per100.fat, serving_g: food.serving, source: 'off' }).select().single();
        if (data) { S.foods.push(data); food = T.fromDB(data); }
      }
      chooseFood(food); break;
    }
    case 'setgrams': { const gi = document.getElementById('grams'); gi.value = v; gi.dispatchEvent(new Event('input', { bubbles: true })); break; }
    case 'readd': {
      const e = S.add.recentList[+v];
      const ok = await addLog({ meal: S.add.meal, name: e.name, grams: e.grams, kcal: e.kcal, protein: e.protein, carbs: e.carbs, fat: e.fat, source: e.source, ref: e.ref });
      if (ok) { toast('Eingetragen'); S.add = null; S.modal = null; render(); } break;
    }
    case 'weight2profile': {
      const p = me(); S.profiles[p] = { ...S.profiles[p], weight: +v }; delete S.profiles[p].placeholder;
      await S.sb.from('profiles').upsert({ person: p, data: S.profiles[p], updated_at: new Date().toISOString() });
      toast('Ziele neu berechnet'); render(); break;
    }
    case 'genlist': await generateList(); break;
    case 'toggle': {
      if (ev.target.closest('.del, .assign')) return;
      const it = S.shopping.find(i => i.id === v); if (!it) return;
      it.done = !it.done; render();
      await S.sb.from('shopping_items').update({ done: it.done }).eq('id', v); break;
    }
    case 'delitem': S.shopping = S.shopping.filter(i => i.id !== v); render(); await S.sb.from('shopping_items').delete().eq('id', v); break;
    case 'cleardone': {
      const f = S.shopFilter || 'alle';
      const vis = i => f === 'alle' || (f === 'eigene' ? (i.source || 'manuell') === 'manuell' : i.source === f);
      const ids = S.shopping.filter(i => i.done && vis(i)).map(i => i.id);
      S.shopping = S.shopping.filter(i => !ids.includes(i.id)); render();
      if (ids.length) await S.sb.from('shopping_items').delete().in('id', ids); break;
    }
  }
});

document.addEventListener('change', async ev => {
  const el = ev.target.closest('[data-a]'); if (!el) return;
  const plan = planOf();
  const a = el.dataset.a, v = el.dataset.v;
  if (a === 'dinner') await savePlan({ ...plan, dinners: { ...plan.dinners, [v]: el.value || null } });
  if (a === 'breakfast') await savePlan({ ...plan, breakfast: { ...plan.breakfast, default: el.value || null } });
  if (a === 'bfshop') await savePlan({ ...plan, breakfast: { ...plan.breakfast, shop: el.checked } });
  if (a === 'bfweekend') await savePlan({ ...plan, breakfast: { ...plan.breakfast, weekend: el.checked } });
  if (a === 'dessert') await savePlan({ ...plan, dessert: el.value || null });
  if (a === 'pot') { const np = { ...plan, pot: { ...(plan.pot || {}), [v]: +el.value || null } }; S.plans[weekStartIso()] = np; await savePlan(np); S.modal = cookModal; render(); }
  if (a === 'note') await saveRating(v, null, el.value);
});

let searchTimer = null;
document.addEventListener('input', ev => {
  const el = ev.target;
  if (el.id === 'foodsearch') {
    S.add.query = el.value; S.add.online = null;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { const r = document.getElementById('foodresults'); if (r) r.innerHTML = foodResults(); }, 150);
    return;
  }
  if (el.id === 'grams') {
    S.add.grams = +el.value || 0;
    const n = document.getElementById('amountnut'); if (n) n.innerHTML = nutLine(T.nutFor(S.add.food, S.add.grams));
    return;
  }
  if (el.dataset?.a === 'search') {
    S.search = el.value;
    const pos = el.selectionStart; render();
    const n = document.querySelector('[data-a="search"]'); n.focus(); n.setSelectionRange(pos, pos);
  }
});

document.addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target;
  if (f.id === 'login') {
    const { error } = await S.sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.pw.value });
    if (error) renderLogin(error.message === 'Invalid login credentials' ? 'E-Mail oder Passwort falsch.' : error.message);
  }
  if (f.id === 'barcodeform') { T.stopScanner(); await lookupBarcode(f.code.value); return; }
  if (f.id === 'amountform') {
    const A = S.add; const g = +f.grams.value; const n = T.nutFor(A.food, g);
    const ok = await addLog({ meal: document.getElementById('addmeal').value, name: A.food.name + (A.food.brand && A.food.brand !== 'Grundzutat' ? ` (${A.food.brand})` : ''), grams: g, ...n, source: A.food.source, ref: A.food.key });
    if (ok) { toast('Eingetragen'); S.add = null; S.modal = null; S.tab = 'tagebuch'; render(); }
    return;
  }
  if (f.id === 'quickform') {
    const ok = await addLog({ meal: document.getElementById('addmeal').value, name: f.name.value.trim(), kcal: f.kcal.value, protein: f.protein.value, carbs: f.carbs.value, fat: f.fat.value, source: 'schnell' });
    if (ok) { toast('Eingetragen'); S.add = null; S.modal = null; render(); }
    return;
  }
  if (f.id === 'customform') {
    const v = k => Number(String(f[k].value || 0).replace(',', '.'));
    const row = { name: f.name.value.trim(), brand: f.brand.value.trim() || null, barcode: f.barcode.value.trim() || null, kcal: v('kcal'), protein: v('protein'), carbs: v('carbs'), fat: v('fat'), serving_g: v('serving') || null, source: 'eigen' };
    const { data, error } = await S.sb.from('foods').insert(row).select().single();
    if (error) return toast('Fehler: ' + (error.message.includes('duplicate') ? 'Dieser Barcode ist schon angelegt' : error.message));
    S.foods.push(data); chooseFood(T.fromDB(data));
    return;
  }
  if (f.id === 'weight') {
    const kg = Number(String(f.kg.value).replace(',', '.')); if (!kg) return;
    const row = { person: me(), day: todayIso(), kg };
    const { error } = await S.sb.from('weight_log').upsert(row);
    if (error) return toast('Fehler: ' + error.message);
    S.weights = [...S.weights.filter(w => !(w.person === row.person && w.day === row.day)), row].sort((a, b) => a.day.localeCompare(b.day));
    toast('Gewicht gespeichert'); render(); return;
  }
  if (f.id === 'additem') {
    const text = f.text.value.trim(); if (!text) return;
    const { data, error } = await S.sb.from('shopping_items').insert({ text, cat: f.cat.value, source: 'manuell' }).select().single();
    if (error) return toast('Fehler: ' + error.message);
    S.shopping.push(data); render();
    document.querySelector('#additem input[name=text]')?.focus();
  }
  if (f.classList.contains('profile')) {
    const pid = f.dataset.person;
    const fd = new FormData(f);
    const p = { ...S.profiles[pid] };
    for (const [k, val] of fd.entries()) p[k] = ['sex', 'goal', 'dislikes'].includes(k) ? val : Number(String(val).replace(',', '.'));
    delete p.placeholder;
    S.profiles[pid] = p;
    const { error } = await S.sb.from('profiles').upsert({ person: pid, data: p, updated_at: new Date().toISOString() });
    toast(error ? 'Fehler: ' + error.message : 'Gespeichert – Portionen werden neu berechnet');
    render();
  }
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
start();
