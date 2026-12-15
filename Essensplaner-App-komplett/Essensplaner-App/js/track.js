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

// ---------- Einheiten (Stück statt Gramm) ----------
// Essbares Gewicht je Stück (Richtwerte)
const SIZES = [
  [/(^|[^a-zäöü])(eier?|hühnereier?|freilandeier?|bio-?eier?)([^a-zäöü]|$)/i, [['Ei S', 45], ['Ei M', 53], ['Ei L', 62], ['Ei XL', 70]]],
  [/banane/i, [['Banane klein', 90], ['Banane mittel', 120], ['Banane groß', 150]]],
  [/apfel|äpfel/i, [['Apfel klein', 120], ['Apfel mittel', 170], ['Apfel groß', 220]]],
  [/orange/i, [['Orange klein', 130], ['Orange groß', 200]]],
  [/kiwi/i, [['Kiwi', 70]]],
  [/toast/i, [['Scheibe Toast', 25]]],
  [/(brot|vollkornbrot|schwarzbrot)(?!.*(aufstrich|chips))/i, [['Scheibe Brot', 45]]],
  [/käse|kaese|gouda|emmentaler/i, [['Scheibe Käse', 20]]],
  [/schinken|salami|wurst|putenbrust aufschnitt/i, [['Scheibe', 15]]],
  [/zwieback|knäckebrot|reiswaffel/i, [['Stück', 10]]],
];
export function unitsFor(f) {
  const out = [];
  if (f.unit && f.unitW && !['g', 'ml', 'EL', 'TL', 'Prise'].includes(f.unit)) out.push([`1 ${f.unit}`, f.unitW]);
  if (f.serving && !(f.portion)) out.push([f.servingLabel || 'Portion', Math.round(f.serving)]);
  for (const [re, list] of SIZES) if (re.test(f.name || '')) {
    // Größen zuerst; allgemeine Stück-/Portionsangaben mit fast gleichem Gewicht weglassen
    return [...list, ...out.filter(o => !list.some(u => Math.abs(u[1] - o[1]) <= 10))];
  }
  return out.filter((o, i) => !out.slice(0, i).some(x => x[1] === o[1]));
}

// ---------- Barcode-Scanner (Kamera) ----------
// zxing-cpp (WebAssembly) erkennt deutlich besser als die alte JS-Version; die alte bleibt als Notlösung.
const WASM = 'https://cdn.jsdelivr.net/npm/zxing-wasm@3.1.9/dist/es/reader/index.js';
const OPTS = { formats: ['EAN13', 'EAN8', 'UPCA', 'UPCE'], tryHarder: true, maxNumberOfSymbols: 1 };
const CROPS = [[0.85, 0.55], [0.6, 0.35], [0.95, 0.3], [1, 1], [0.75, 0.45]];
let zx = null, stream = null, track = null, running = false;
async function lib() { if (!zx) zx = await import(WASM); return zx; }
async function oldReader() { const m = await import('./vendor/zxing.js'); return new m.BrowserMultiFormatReader(); }

export async function startScanner(video, onCode, onMsg, onTorch) {
  stopScanner(); running = true;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  } catch (e) {
    running = false;
    onMsg(e && e.name === 'NotAllowedError' ? 'Kamera-Zugriff wurde nicht erlaubt. In den iPhone-Einstellungen die Kamera erlauben – oder „Foto vom Barcode“ nehmen bzw. die Nummer eintippen.' : 'Kamera konnte nicht gestartet werden – nimm „Foto vom Barcode“ oder tipp die Nummer ein.');
    return;
  }
  if (!running) { stream.getTracks().forEach(t => t.stop()); return; }
  video.srcObject = stream; video.muted = true; video.setAttribute('playsinline', '');
  try { await video.play(); } catch (_) {}
  track = stream.getVideoTracks()[0];
  try {
    const c = track.getCapabilities ? track.getCapabilities() : {};
    const adv = {};
    if (c.focusMode && c.focusMode.includes('continuous')) adv.focusMode = 'continuous';
    if (c.zoom && c.zoom.max >= 2) adv.zoom = 1.5;
    if (Object.keys(adv).length) await track.applyConstraints({ advanced: [adv] });
    if (onTorch) onTorch(!!c.torch);
  } catch (_) {}
  let wasm = null, old = null;
  try { wasm = await lib(); } catch (_) { try { old = await oldReader(); } catch (_) {} }
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  let n = 0;
  onMsg('Barcode waagrecht in den Rahmen halten, ca. 10–15 cm Abstand …');
  const tick = async () => {
    if (!running) return;
    const w = video.videoWidth, h = video.videoHeight;
    if (w && h) {
      n++;
      const [fw, fh] = CROPS[n % CROPS.length]; // abwechselnd verschiedene Ausschnitte
      const cw = Math.round(w * fw), ch = Math.round(h * fh);
      cv.width = cw; cv.height = ch;
      ctx.drawImage(video, (w - cw) / 2, (h - ch) / 2, cw, ch, 0, 0, cw, ch);
      let text = null;
      try {
        if (wasm) { const r = await wasm.readBarcodes(ctx.getImageData(0, 0, cw, ch), OPTS); text = (r.find(x => x.isValid) || {}).text || null; }
        else if (old) text = old.decodeFromCanvas(cv).getText();
      } catch (_) {}
      if (text && running) { stopScanner(); try { navigator.vibrate && navigator.vibrate(80); } catch (_) {} onCode(text); return; }
    }
    setTimeout(tick, 60);
  };
  tick();
}
export async function setTorch(on) { try { await track.applyConstraints({ advanced: [{ torch: on }] }); return true; } catch (_) { return false; } }
export function stopScanner() {
  running = false;
  try { stream && stream.getTracks().forEach(t => t.stop()); } catch (_) {}
  stream = null; track = null;
}
// Foto vom Barcode (iPhone-Kamera mit Autofokus, volle Auflösung) – am zuverlässigsten
export async function decodeFile(file) {
  let bmp;
  try { bmp = await createImageBitmap(file); } catch (_) { return null; }
  let w = null; try { w = await lib(); } catch (_) {}
  let old = null;
  for (const max of [1600, 1000, 2400]) {
    const sc = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const W = Math.round(bmp.width * sc), H = Math.round(bmp.height * sc);
    for (const [fw, fh] of [[1, 1], ...CROPS]) {
      const cw = Math.round(W * fw), ch = Math.round(H * fh);
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bmp, (bmp.width - cw / sc) / 2, (bmp.height - ch / sc) / 2, cw / sc, ch / sc, 0, 0, cw, ch);
      try {
        if (w) { const r = await w.readBarcodes(ctx.getImageData(0, 0, cw, ch), OPTS); const ok = r.find(x => x.isValid); if (ok) return ok.text; }
        else { old = old || await oldReader(); return old.decodeFromCanvas(cv).getText(); }
      } catch (_) {}
    }
  }
  return null;
}
