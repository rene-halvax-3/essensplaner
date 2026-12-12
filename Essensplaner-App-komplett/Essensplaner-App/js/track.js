// Essensplaner – Tracking-Helfer: Open Food Facts, Lebensmittel, Barcode-Scanner
import { ING } from './data.js';
import { GENERIC } from './foods.js';

const OFF_FIELDS = 'code,product_name,product_name_de,generic_name_de,brands,nutriments,serving_quantity,quantity';
const num = v => { const n = Number(v); return Number.isFinite(n) ? n : 0; };

// Einheitliches Format: { key, name, brand, per100: {kcal, protein, carbs, fat}, serving, unit, unitW, barcode, source, foodId }
export function fromOFF(p, code) {
  const n = p.nutriments || {};
  let kcal = num(n['energy-kcal_100g']);
  if (!kcal && n.energy_100g) kcal = num(n.energy_100g) / 4.184;
  const name = (p.product_name_de || p.product_name || p.generic_name_de || '').trim();
  if (!name) return null;
  return {
    key: 'off:' + (code || p.code), name, brand: (p.brands || '').split(',')[0].trim(),
    per100: { kcal, protein: num(n.proteins_100g), carbs: num(n.carbohydrates_100g), fat: num(n.fat_100g) },
    serving: num(p.serving_quantity) || null, barcode: code || p.code, source: 'off',
  };
}

export function fromDB(f) {
  return {
    key: 'db:' + f.id, foodId: f.id, name: f.name, brand: f.brand || '', barcode: f.barcode,
    per100: { kcal: num(f.kcal), protein: num(f.protein), carbs: num(f.carbs), fat: num(f.fat) },
    serving: num(f.serving_g) || null, source: f.source || 'eigen',
  };
}

export function fromING(id) {
  const i = ING[id];
  return {
    key: 'ing:' + id, name: i.n, brand: 'Grundzutat',
    per100: { kcal: i.k, protein: i.p, carbs: i.c, fat: i.f },
    serving: ['g', 'ml'].includes(i.u) ? 100 : i.w, unit: i.u, unitW: i.w, source: 'katalog',
  };
}

export function fromGeneric(g, i) {
  return { key: 'gen:' + i, name: g.n, brand: 'Richtwert', per100: { kcal: g.k, protein: g.p, carbs: g.c, fat: g.f }, serving: g.s, servingLabel: g.sl, source: 'richtwert' };
}

export function searchLocal(q, dbFoods) {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  const words = t.split(/\s+/);
  const hit = s => words.every(w => s.toLowerCase().includes(w));
  const own = dbFoods.filter(f => hit(`${f.name} ${f.brand || ''}`)).map(fromDB);
  const gen = GENERIC.map((g, i) => [g, i]).filter(([g]) => hit(g.n)).map(([g, i]) => fromGeneric(g, i));
  const cat = Object.values(ING).filter(i => i.cat !== 'vorrat' && hit(i.n)).map(i => fromING(i.id));
  return [...own, ...gen, ...cat].slice(0, 40);
}

export async function offByBarcode(code) {
  const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_FIELDS}`);
  if (!r.ok) return null;
  const j = await r.json();
  if (j.status !== 1 || !j.product) return null;
  return fromOFF(j.product, code);
}

export async function offSearch(q) {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=25&lc=de&fields=${OFF_FIELDS}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error('Online-Suche nicht erreichbar');
  const j = await r.json();
  return (j.products || []).map(p => fromOFF(p)).filter(x => x && x.per100.kcal > 0);
}

export function nutFor(food, grams) {
  const f = grams / 100;
  const p = food.per100;
  return { kcal: Math.round(p.kcal * f), protein: Math.round(p.protein * f * 10) / 10, carbs: Math.round(p.carbs * f * 10) / 10, fat: Math.round(p.fat * f * 10) / 10 };
}

// ---------- Barcode-Scanner (Kamera) ----------
let controls = null;
export async function startScanner(video, onCode, onError) {
  try {
    const { BrowserMultiFormatReader } = await import('./vendor/zxing.js');
    const reader = new BrowserMultiFormatReader();
    controls = await reader.decodeFromConstraints({ video: { facingMode: { ideal: 'environment' } } }, video, (result, _err, ctrl) => {
      if (result) { ctrl.stop(); controls = null; onCode(result.getText()); }
    });
  } catch (e) {
    onError(e && e.name === 'NotAllowedError' ? 'Kamera-Zugriff wurde nicht erlaubt. In den iPhone-Einstellungen bei Safari die Kamera erlauben oder den Code unten eintippen.' : 'Kamera konnte nicht gestartet werden. Gib den Barcode unten ein.');
  }
}
export function stopScanner() { try { controls?.stop(); } catch (_) {} controls = null; }
