// Essensplaner – Rechenlogik (ohne Oberfläche, testbar mit Node)
import { ING, RECIPES } from './data.js';

export const DAYS = [
  ['mo', 'Montag'], ['di', 'Dienstag'], ['mi', 'Mittwoch'], ['do', 'Donnerstag'],
  ['fr', 'Freitag'], ['sa', 'Samstag'], ['so', 'Sonntag'],
];
export const PERSONS = [['rene', 'René'], ['nadine', 'Nadine']];
export const personName = id => (PERSONS.find(p => p[0] === id) || [id, id])[1];

export const recipeById = id => RECIPES.find(r => r.id === id);

// ---------- Profile & Ziele ----------
export const DEFAULT_PROFILES = {
  rene: { sex: 'm', weight: 100, height: 189, age: 31, trainings: 3.5, goal: 'abnehmen', delta: 500, proteinPerKg: 1.8, fatPerKg: 0.8, shares: { breakfast: 25, lunch: 35, dinner: 30, snack: 10 } },
  nadine: { sex: 'w', weight: 65, height: 168, age: 30, trainings: 3.5, goal: 'abnehmen', delta: 400, proteinPerKg: 1.8, fatPerKg: 0.8, dislikes: 'Champignons', shares: { breakfast: 25, lunch: 35, dinner: 30, snack: 10 }, placeholder: true },
};

export function activityFactor(trainings) {
  // Bürojob als Basis (1,2) plus ca. 0,1 je Trainingseinheit pro Woche
  return Math.min(1.9, Math.max(1.2, 1.2 + 0.1 * (Number(trainings) || 0)));
}

export function targets(p) {
  const w = +p.weight, h = +p.height, a = +p.age;
  const bmr = 10 * w + 6.25 * h - 5 * a + (p.sex === 'm' ? 5 : -161);
  const tdee = bmr * activityFactor(p.trainings);
  const adj = p.goal === 'abnehmen' ? -Math.abs(+p.delta || 0) : p.goal === 'aufbauen' ? Math.abs(+p.delta || 0) : 0;
  const kcal = Math.round((tdee + adj) / 10) * 10;
  const protein = Math.round(w * (+p.proteinPerKg || 1.8));
  const fat = Math.round(w * (+p.fatPerKg || 0.8));
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const s = p.shares || DEFAULT_PROFILES.rene.shares;
  const meal = k => ({ kcal: Math.round(kcal * (s[k] || 0) / 100), protein: Math.round(protein * (s[k] || 0) / 100) });
  return {
    bmr: Math.round(bmr), tdee: Math.round(tdee), kcal, protein, fat, carbs,
    meals: { breakfast: meal('breakfast'), lunch: meal('lunch'), dinner: meal('dinner'), snack: meal('snack') },
  };
}

// ---------- Nährwerte ----------
export function ingGrams(id, amount) {
  const i = ING[id];
  if (!i) throw new Error('Unbekannte Zutat: ' + id);
  return amount * i.w;
}

export function nutritionOf(recipe, scale = 1) {
  const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  for (const [id, amt] of recipe.ing) {
    const i = ING[id];
    const g = ingGrams(id, amt * scale);
    t.kcal += g * i.k / 100; t.protein += g * i.p / 100; t.carbs += g * i.c / 100; t.fat += g * i.f / 100;
  }
  return t;
}

export function perPortion(recipe) {
  const t = nutritionOf(recipe, 1);
  const n = recipe.portions || 1;
  return { kcal: t.kcal / n, protein: t.protein / n, carbs: t.carbs / n, fat: t.fat / n };
}

const roundN = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)]));

// ---------- Packungen ----------
// Alle Kombinationen aus bis zu zwei Packungsgrößen (je 0..12 Stück)
function packCombos(packs) {
  const ps = [...new Set(packs)].sort((a, b) => b - a).slice(0, 2);
  const out = [];
  const [p1, p2] = ps;
  for (let a = 0; a <= 12; a++) {
    if (p2 === undefined) { if (a > 0) out.push({ total: a * p1, parts: [[a, p1]] }); continue; }
    for (let b = 0; b <= 12; b++) {
      if (a + b === 0) continue;
      out.push({ total: a * p1 + b * p2, parts: [[a, p1], [b, p2]].filter(x => x[0] > 0) });
    }
  }
  return out;
}

// Kleinste Kombination, die den Bedarf deckt (5 % Toleranz nach unten), bei Gleichstand weniger Packungen
export function buyPacks(id, need) {
  const i = ING[id];
  if (!i || !i.packs || need <= 0) return null;
  const goal = (i.u === 'g' || i.u === 'ml') ? need * 0.95 : Math.max(0.01, need - 0.25);
  let best = null;
  for (const c of packCombos(i.packs)) {
    if (c.total + 1e-9 < goal) continue;
    const n = c.parts.reduce((s, x) => s + x[0], 0);
    if (!best || c.total < best.total || (c.total === best.total && n < best.n)) best = { ...c, n };
  }
  if (!best) { const p = Math.max(...i.packs); const n = Math.ceil(need / p); best = { total: n * p, parts: [[n, p]], n }; }
  return best;
}

// Hauptzutat: Packungsmenge, die dem Bedarf am nächsten liegt (damit die Rezepte zu den Packungen passen)
export function nearestPacks(id, need) {
  const i = ING[id];
  if (!i || !i.packs) return need;
  let best = null;
  for (const c of packCombos(i.packs)) {
    const d = Math.abs(c.total - need);
    if (!best || d < best.d - 1e-9 || (Math.abs(d - best.d) < 1e-9 && c.total > best.total)) best = { total: c.total, d };
  }
  return best.total;
}

export function fmtNum(v, dec = 0) {
  return Number(v).toLocaleString('de-AT', { maximumFractionDigits: dec, minimumFractionDigits: 0 });
}

function fmtQty(u, v) {
  if (u === 'g' || u === 'ml') return v >= 1000 && v % 1000 === 0 ? `${fmtNum(v / 1000)} ${u === 'g' ? 'kg' : 'l'}` : `${fmtNum(v)} ${u}`;
  return `${fmtNum(v, 1)} ${u}`;
}

export function packLabel(id, buy) {
  const i = ING[id];
  if (!buy) return '';
  if (i.pl === 'Dose') return `${buy.n} ${buy.n === 1 ? 'Dose' : 'Dosen'}`;
  if (i.pl === 'Stk') return `${buy.total} Stk${i.w > 1 ? ` (ca. ${fmtNum(buy.total * i.w)} g)` : ''}`;
  if (i.pl === 'er-Packung') return buy.parts.map(([n, p]) => `${n} × ${p}er`).join(' + ');
  if (i.pl === 'Knolle') return `${buy.n} Knolle${buy.n > 1 ? 'n' : ''}`;
  if (i.pl === 'Scheiben-Packung') return `${buy.n} Packung${buy.n > 1 ? 'en' : ''} (${buy.total} Scheiben)`;
  if (i.u === 'g' || i.u === 'ml') {
    if (i.pl) return buy.parts.map(([n]) => `${n} × ${i.pl}`).join(' + ');
    return buy.parts.map(([n, p]) => `${n} × ${fmtQty(i.u, p)}`).join(' + ');
  }
  const g = i.w > 1 ? ` (ca. ${fmtNum(Math.round(buy.total * i.w / 10) * 10)} g)` : '';
  if (i.u === 'Bund') return `${buy.total} Bund${g}`;
  return `${buy.total} Stk${g}`;
}

// Anzeige einer Rezeptmenge
export function amountLabel(id, amount) {
  const i = ING[id];
  let v = amount;
  if (i.u === 'g' || i.u === 'ml') {
    v = v >= 100 ? Math.round(v / 10) * 10 : Math.round(v / 5) * 5;
    if (v === 0) v = Math.round(amount);
    return fmtQty(i.u, v);
  }
  v = Math.round(v * 2) / 2;
  if (v === 0) v = 0.5;
  const s = fmtNum(v, 1).replace(',5', '½').replace(/^0½$/, '½');
  const plural = { Zehe: 'Zehen', Scheibe: 'Scheiben', Dose: 'Dosen' };
  const grams = (i.u === 'Stk' || i.u === 'Bund') && i.w > 1 ? ` (ca. ${fmtNum(Math.round(amount * i.w / 10) * 10)} g)` : '';
  return `${s} ${v > 1 && plural[i.u] ? plural[i.u] : i.u}${grams}`;
}

// ---------- Wochenplan: Mittag ----------
// Tage auf Gericht A und B verteilen: möglichst wenig einfrieren, dann möglichst abwechseln.
// Beide essen am gleichen Tag das gleiche.
export function bestSchedule(rA, rB, days) {
  if (!rB) return Array.from({ length: days }, () => 'A');
  if (!rA) return Array.from({ length: days }, () => 'B');
  const shelf = { A: rA.shelf || 4, B: rB.shelf || 4 };
  // rohes Fleisch einfrieren vermeiden wir noch stärker als fertige Dosen
  const cost = { A: rA.fresh ? 150 : 100, B: rB.fresh ? 150 : 100 };
  const minEach = days >= 4 ? 2 : 1;
  let best = null;
  for (let m = 0; m < (1 << days); m++) {
    const sch = Array.from({ length: days }, (_, d) => (m >> d) & 1 ? 'B' : 'A');
    const nA = sch.filter(x => x === 'A').length, nB = days - nA;
    if (nA < minEach || nB < minEach) continue;
    const freezes = sch.reduce((t, sl, d) => t + (d + 1 > shelf[sl] ? cost[sl] : 0), 0);
    const repeats = sch.reduce((t, sl, d) => t + (d > 0 && sch[d - 1] === sl ? 1 : 0), 0);
    const score = freezes + repeats * 2 + (nA < nB ? 1 : 0) + (sch[0] === 'A' ? 0 : 0.5);
    if (!best || score < best.score) best = { sch, score, freezes };
  }
  return best.sch;
}

export function lunchContainers(days, sched) {
  const out = [];
  for (let d = 0; d < days; d++) {
    const slot = sched ? sched[d] : (d % 2 === 0 ? 'A' : 'B');
    out.push({ day: DAYS[d][0], idx: d + 1, person: 'rene', slot });
    out.push({ day: DAYS[d][0], idx: d + 1, person: 'nadine', slot });
  }
  return out;
}

// Skaliert ein Rezept auf eine Liste von Essern (je Person Kalorienziel der Mahlzeit)
// roundMain: Hauptzutat auf ganze Packungen runden
export function scaleForEaters(recipe, eaters, tg, mealKey, roundMain = true) {
  const pp = perPortion(recipe);
  const withF = eaters.map(e => ({ ...e, f: Math.max(0.5, tg[e.person].meals[mealKey].kcal / pp.kcal) }));
  const units = withF.reduce((s, e) => s + e.f, 0);
  let scale = units / recipe.portions;
  let mainTotal = null;
  if (roundMain && recipe.main) {
    const base = recipe.ing.find(x => x[0] === recipe.main);
    if (base && ING[recipe.main].packs && ING[recipe.main].cat !== 'vorrat') {
      const want = base[1] * scale;
      const near = nearestPacks(recipe.main, want);
      if (Math.abs(near - want) / want <= 0.3) { mainTotal = near; scale = near / base[1]; }
    }
  }
  const total = nutritionOf(recipe, scale);
  const eatersOut = withF.map(e => {
    const share = e.f / units;
    return { ...e, share, nut: roundN({ kcal: total.kcal * share, protein: total.protein * share, carbs: total.carbs * share, fat: total.fat * share }) };
  });
  return { recipe, scale, units, mainTotal, total: roundN(total), eaters: eatersOut };
}

export function lunchPlan(plan, tg) {
  const days = plan.days || 5;
  const sched = bestSchedule(recipeById(plan.lunch?.A), recipeById(plan.lunch?.B), days);
  const conts = lunchContainers(days, sched);
  const res = {};
  for (const slot of ['A', 'B']) {
    const r = recipeById(plan.lunch?.[slot]);
    if (!r) continue;
    const eaters = conts.filter(c => c.slot === slot).map(c => ({ ...c, freeze: c.idx > (r.shelf || 4) }));
    res[slot] = scaleForEaters(r, eaters, tg, 'lunch', true);
  }
  return res;
}

// Inhalt der Extra-Schalen je Dose (share = Anteil der Person am Topf)
export function partContents(recipe, scale, share) {
  return (recipe.parts || []).map(p => {
    const items = p.ings.map(id => {
      const base = recipe.ing.find(x => x[0] === id);
      const amt = base ? base[1] * scale * share : 0;
      const i = ING[id];
      const grams = amt * i.w;
      return { id, name: i.n, grams, label: ['g', 'ml'].includes(i.u) ? `${fmtNum(Math.round(grams / 5) * 5)} g` : amountLabel(id, amt) };
    });
    const grams = items.reduce((t, x) => t + x.grams, 0);
    return { ...p, items, grams: Math.round(grams / 5) * 5 };
  });
}

export function scaledIngredients(recipe, scale) {
  return recipe.ing.map(([id, amt, note]) => ({ id, name: ING[id].n, amount: amt * scale, label: amountLabel(id, amt * scale), note: note || '', pantry: ING[id].cat === 'vorrat' }));
}

// ---------- Einkaufsliste ----------
// part: 'mealprep' | 'abend' | 'fruehstueck' | 'nachspeise' | undefined (alles)
export const LIST_PARTS = [['mealprep', 'Meal Prep'], ['abend', 'Abendessen'], ['fruehstueck', 'Frühstück'], ['nachspeise', 'Nachspeise']];
export function shoppingNeeds(plan, tg, part) {
  const need = {};
  const want = k => !part || part === k;
  const add = (recipe, scale) => {
    for (const [id, amt] of recipe.ing) {
      const n = need[id] || (need[id] = { amount: 0, for: new Set() });
      n.amount += amt * scale; n.for.add(recipe.short || recipe.title.split(/ mit | aus | \(| – /)[0]);
    }
  };
  if (want('mealprep')) {
    const lp = lunchPlan(plan, tg);
    for (const s of Object.values(lp)) add(s.recipe, s.scale);
  }
  const bf = plan.breakfast || {};
  for (const [day] of DAYS) {
    if (want('abend')) {
      const r = recipeById(plan.dinners?.[day]);
      if (r) add(r, scaleForEaters(r, [{ person: 'rene' }, { person: 'nadine' }], tg, 'dinner', true).scale);
    }
    if (want('fruehstueck') && bf.shop !== false) {
      const bid = bf.days?.[day] ?? (bf.everyDay ? bf.default : null);
      const b = recipeById(bid);
      if (b) add(b, scaleForEaters(b, [{ person: 'rene' }, { person: 'nadine' }], tg, 'breakfast', false).scale);
    }
  }
  if (want('nachspeise')) {
    const d = recipeById(plan.dessert);
    if (d) add(d, 1);
  }
  return need;
}

export function shoppingList(plan, tg, part) {
  const need = shoppingNeeds(plan, tg, part);
  const items = [];
  for (const [id, { amount, for: f }] of Object.entries(need)) {
    const i = ING[id];
    const forTxt = [...f].join(', ');
    if (i.cat === 'vorrat') { items.push({ id, cat: 'vorrat', text: i.n, qty: '', for: forTxt }); continue; }
    const buy = buyPacks(id, amount);
    items.push({ id, cat: i.cat, text: i.n, qty: buy ? packLabel(id, buy) : amountLabel(id, amount), need: amountLabel(id, amount), for: forTxt });
  }
  return items.sort((a, b) => a.text.localeCompare(b.text, 'de'));
}

// ---------- Wochenvorschlag ----------
function avgRating(ratings, rid) {
  const rs = ratings.filter(r => r.recipe_id === rid);
  if (!rs.length) return { avg: 3.5, min: 5, n: 0 };
  return { avg: rs.reduce((s, r) => s + r.stars, 0) / rs.length, min: Math.min(...rs.map(r => r.stars)), n: rs.length };
}

function pickWeighted(list, rnd) {
  const tot = list.reduce((s, x) => s + x.w, 0);
  let t = rnd() * tot;
  for (const x of list) { t -= x.w; if (t <= 0) return x.item; }
  return list[list.length - 1]?.item;
}

export function dislikeHit(recipe, dislikes = []) {
  if (!dislikes.length) return null;
  const names = [recipe.title, ...recipe.ing.map(([id]) => ING[id].n)].join(' | ').toLowerCase();
  return dislikes.find(d => names.includes(d)) || null;
}

export function propose({ ratings = [], previous = [], days = 5, rnd = Math.random, keep = {}, dislikes = [] } = {}) {
  const recent = new Set(previous.slice(0, 2).flatMap(p => [p.lunch?.A, p.lunch?.B]));
  const recentDinner = new Set(previous.slice(0, 1).flatMap(p => Object.values(p.dinners || {})));
  const lastHadLight = previous.length === 0 || ['fisch', 'veggie'].some(t => [previous[0].lunch?.A, previous[0].lunch?.B].map(recipeById).some(r => r?.type === t));
  const ok = r => avgRating(ratings, r.id).min > 2 && !dislikeHit(r, dislikes);
  const weight = r => Math.pow(avgRating(ratings, r.id).avg, 2) * (recent.has(r.id) ? 0.05 : 1);

  const lunches = RECIPES.filter(r => r.meal === 'lunch' && ok(r));
  let A = keep.A ? recipeById(keep.A) : null;
  if (!A) {
    const pool = lastHadLight ? lunches : lunches.filter(r => ['fisch', 'veggie'].includes(r.type));
    A = pickWeighted(pool.map(r => ({ item: r, w: weight(r) })), rnd);
  }
  let B = keep.B ? recipeById(keep.B) : null;
  if (!B) {
    const meatish = t => ['huhn', 'pute', 'rind'].includes(t);
    const pool = lunches.filter(r => r.id !== A.id && r.type !== A.type && !(meatish(r.type) && meatish(A.type) && r.type === A.type));
    B = pickWeighted(pool.map(r => ({ item: r, w: weight(r) })), rnd);
  }

  const dinnersAll = RECIPES.filter(r => r.meal === 'dinner' && ok(r));
  const dinners = {};
  const used = new Set(Object.values(keep.dinners || {}).filter(Boolean));
  let lastType = null;
  const loopDays = keep.dinners ? DAYS.map(d => d[0]).filter(d => !(d in keep.dinners)) : DAYS.slice(0, 5).map(d => d[0]);
  for (const [day] of DAYS) {
    if (keep.dinners && keep.dinners[day] !== undefined) { dinners[day] = keep.dinners[day]; continue; }
    if (!loopDays.includes(day)) { dinners[day] = null; continue; }
    const pool = dinnersAll.filter(r => !used.has(r.id) && r.type !== lastType);
    const r = pickWeighted(pool.map(x => ({ item: x, w: Math.pow(avgRating(ratings, x.id).avg, 2) * (recentDinner.has(x.id) ? 0.2 : 1) })), rnd);
    if (r) { dinners[day] = r.id; used.add(r.id); lastType = r.type; }
  }

  const desserts = RECIPES.filter(r => r.meal === 'dessert' && ok(r) && r.id !== previous[0]?.dessert);
  const dessert = keep.dessert || pickWeighted(desserts.map(r => ({ item: r, w: Math.pow(avgRating(ratings, r.id).avg, 2) })), rnd)?.id;

  // Gericht A wird an mehr Tagen gegessen (Mo, Mi, Fr) – dafür das länger haltbare bzw. einfrierbare nehmen
  const keepScore = r => (r.shelf || 4) + (r.freeze ? 1 : 0) - (r.fresh ? 1 : 0);
  if (!keep.A && !keep.B && keepScore(B) > keepScore(A)) [A, B] = [B, A];
  return {
    days,
    lunch: { A: A.id, B: B.id },
    dinners,
    dessert,
    breakfast: keep.breakfast || { default: 'skyr_bowl', everyDay: true, days: {} },
    pot: {},
  };
}

// ---------- Datum ----------
export function mondayOf(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const wd = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - wd);
  return d;
}
export function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
export function dayKeyOf(date = new Date()) { return DAYS[(date.getDay() + 6) % 7][0]; }
