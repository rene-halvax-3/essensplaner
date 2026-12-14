// Essensplaner – Zutatenkatalog und Rezepte
// Nährwerte je 100 g (bzw. 100 ml), Richtwerte. w = Gramm je Stück/Einheit.
// packs = übliche Packungsgrößen in der Einheit der Zutat (Hofer, Spar-Kübel).

export const CATS = [
  ['obst', 'Obst & Gemüse'],
  ['brot', 'Brot & Gebäck'],
  ['kuehl', 'Kühlregal'],
  ['fleisch', 'Fleisch & Fisch'],
  ['tk', 'Tiefkühl'],
  ['trocken', 'Nudeln, Reis & Trockenware'],
  ['konserve', 'Konserven & Saucen'],
  ['vorrat', 'Vorrat prüfen (Gewürze, Öl …)'],
  ['sonstiges', 'Sonstiges'],
];

// id, Name, Kategorie, Einheit, w (g je Einheit), kcal, Eiweiß, KH, Fett, Packungen, Packungsbezeichnung
const C = (id, n, cat, u, w, k, p, c, f, packs = null, pl = null) => ({ id, n, cat, u, w, k, p, c, f, packs, pl });

export const ING = Object.fromEntries([
  // Fleisch & Fisch
  C('huhn', 'Hühnerbrust', 'fleisch', 'g', 1, 110, 23, 0, 1.5, [500, 1000]),
  C('pute', 'Putenbrust', 'fleisch', 'g', 1, 105, 24, 0, 1, [500, 1000]),
  C('rind_gulasch', 'Rindfleisch mager (Gulasch/Schulter)', 'fleisch', 'g', 1, 125, 21, 0, 4.5, [500, 1000]),
  C('rind_hack', 'Rinderfaschiertes mager (max. 5 % Fett)', 'fleisch', 'g', 1, 130, 21, 0, 5, [500, 1000]),
  C('lachs', 'Lachsfilet ohne Haut', 'fleisch', 'g', 1, 200, 20, 0, 13, [250, 500]),
  C('lachs_sushi', 'Lachs in Sushi-Qualität (frisch)', 'fleisch', 'g', 1, 200, 20, 0, 13, [250]),
  C('schinken', 'Schinkenwürfel, leicht', 'fleisch', 'g', 1, 105, 20, 1, 2.5, [125]),
  C('thunfisch', 'Thunfisch im eigenen Saft', 'konserve', 'Dose', 130, 110, 25, 0, 1, [1], 'Dose'),
  C('tempeh', 'Tempeh', 'kuehl', 'g', 1, 192, 20, 8, 11, [200]),
  C('tofu', 'Tofu natur', 'kuehl', 'g', 1, 120, 13, 2, 7, [200]),
  C('seelachs', 'Seelachs- oder Kabeljaufilet natur', 'tk', 'g', 1, 75, 17, 0, 0.8, [400]),
  C('backfisch', 'Backfisch (z. B. Iglo)', 'tk', 'g', 1, 200, 12, 15, 10, [300]),
  C('garnelen', 'Garnelen, geschält', 'tk', 'g', 1, 70, 16, 0, 1, [250]),
  C('eier', 'Eier', 'kuehl', 'Stk', 55, 145, 12.5, 0.7, 10, [6, 10], 'er-Packung'),
  C('eiklar', 'Eiklar (flüssig)', 'kuehl', 'g', 1, 48, 11, 0.7, 0.2, [500]),
  // Kühlregal
  C('skyr', 'Skyr natur', 'kuehl', 'g', 1, 63, 11, 4, 0.2, [1000], '1-kg-Kübel (Spar)'),
  C('topfen', 'Magertopfen', 'kuehl', 'g', 1, 70, 12, 4, 0.3, [250]),
  C('huettenkaese', 'Hüttenkäse / körniger Frischkäse (ca. 4 % Fett)', 'kuehl', 'g', 1, 90, 12.5, 3, 3.5, [200]),
  C('frischkaese', 'Frischkäse light (ca. 15 % Fett)', 'kuehl', 'g', 1, 150, 8, 5, 11, [175]),
  C('griech_joghurt', 'Joghurt griechische Art 2 %', 'kuehl', 'g', 1, 75, 9, 4, 2, [500]),
  C('sauerrahm', 'Sauerrahm light (ca. 10 % Fett)', 'kuehl', 'g', 1, 120, 3, 4, 10, [250]),
  C('parmesan', 'Parmesan', 'kuehl', 'g', 1, 400, 33, 0, 29, [100]),
  C('mozz_gerieben', 'Mozzarella light, gerieben (ca. 10 % Fett)', 'kuehl', 'g', 1, 210, 25, 1, 11, [200]),
  C('mozzarella', 'Mozzarella light (Kugel)', 'kuehl', 'Stk', 125, 160, 18, 1, 9, [1], 'Stk'),
  C('feta', 'Feta light (ca. 10 % Fett)', 'kuehl', 'g', 1, 180, 18, 1, 11, [200]),
  C('hummus', 'Hummus', 'kuehl', 'g', 1, 250, 7, 12, 18, [200]),
  C('milch', 'Milch (1,5 %)', 'kuehl', 'ml', 1, 64, 3.3, 4.8, 3.5, [1000]),
  C('kokosmilch', 'Kokosmilch light (ca. 7 % Fett)', 'konserve', 'ml', 1, 70, 0.7, 2, 7, [400], 'Dose'),
  // Obst & Gemüse
  C('zwiebel', 'Zwiebel', 'obst', 'Stk', 100, 40, 1, 8, 0, [1]),
  C('rote_zwiebel', 'Rote Zwiebel', 'obst', 'Stk', 100, 40, 1, 8, 0, [1]),
  C('knoblauch', 'Knoblauch', 'obst', 'Zehe', 4, 150, 6, 30, 0, [10], 'Knolle'),
  C('ingwer', 'Ingwer, frisch', 'obst', 'g', 1, 80, 2, 16, 0.8, [100]),
  C('paprika', 'Paprika', 'obst', 'Stk', 160, 30, 1, 5, 0.3, [1]),
  C('zucchini', 'Zucchini', 'obst', 'Stk', 250, 18, 1.5, 2, 0.3, [1]),
  C('brokkoli', 'Brokkoli (TK)', 'tk', 'g', 1, 35, 3.5, 3, 0.4, [450]),
  C('karotte', 'Karotten', 'obst', 'Stk', 80, 40, 1, 8, 0.2, [1]),
  C('spinat_tk', 'Blattspinat, portioniert (TK)', 'tk', 'g', 1, 23, 3, 1, 0.4, [450]),
  C('paprika_tk', 'Paprikastreifen (TK)', 'tk', 'g', 1, 30, 1, 5, 0.3, [450]),
  C('spinat', 'Blattspinat, frisch', 'obst', 'g', 1, 23, 3, 1, 0.4, [250]),
  C('cherrytomaten', 'Cherrytomaten', 'obst', 'g', 1, 20, 1, 3, 0.3, [250, 500]),
  C('tomaten', 'Tomaten', 'obst', 'Stk', 100, 18, 1, 3, 0.2, [1]),
  C('gurke', 'Salatgurke', 'obst', 'Stk', 400, 12, 0.6, 2, 0.1, [1]),
  C('suesskartoffel', 'Süßkartoffeln', 'obst', 'g', 1, 86, 1.6, 20, 0.1, [1000]),
  C('kartoffeln', 'Kartoffeln, festkochend', 'obst', 'g', 1, 75, 2, 16, 0.1, [1000, 2000]),
  C('kohlrabi', 'Kohlrabi', 'obst', 'Stk', 300, 27, 2, 4, 0.2, [1]),
  C('chicoree', 'Chicorée', 'obst', 'Stk', 150, 17, 1.3, 2.3, 0.2, [1]),
  C('avocado', 'Avocado', 'obst', 'Stk', 150, 160, 2, 2, 15, [1]),
  C('zitrone', 'Zitrone', 'obst', 'Stk', 100, 20, 0.6, 2, 0.2, [1]),
  C('limette', 'Limette', 'obst', 'Stk', 70, 20, 0.5, 2, 0.1, [1]),
  C('fruehlingszwiebel', 'Frühlingszwiebeln', 'obst', 'Bund', 100, 30, 2, 5, 0.3, [1]),
  C('petersilie', 'Petersilie', 'obst', 'Bund', 30, 40, 3, 6, 0.8, [1]),
  C('dill', 'Dill', 'obst', 'Bund', 20, 40, 3, 6, 0.8, [1]),
  C('schnittlauch', 'Schnittlauch', 'obst', 'Bund', 20, 30, 3, 2, 0.7, [1]),
  C('rucola', 'Rucola', 'obst', 'g', 1, 25, 2.6, 2, 0.7, [125]),
  C('salat', 'Blattsalat (Römer/Eisberg)', 'obst', 'Stk', 300, 15, 1, 2, 0.2, [1]),
  C('zuckerschoten', 'Zuckerschoten', 'obst', 'g', 1, 40, 3, 6, 0.2, [200]),
  C('rote_bete', 'Rote Rüben, gekocht (vakuumiert)', 'obst', 'g', 1, 45, 1.5, 9, 0.1, [500]),
  C('banane', 'Bananen', 'obst', 'Stk', 120, 90, 1, 21, 0.3, [1]),
  C('apfel', 'Äpfel', 'obst', 'Stk', 180, 55, 0.3, 12, 0.2, [1]),
  C('mango', 'Mango', 'obst', 'Stk', 300, 60, 0.8, 14, 0.4, [1]),
  // Tiefkühl
  C('erbsen', 'Erbsen (TK)', 'tk', 'g', 1, 80, 5.5, 11, 0.4, [450]),
  C('edamame', 'Edamame, geschält (TK)', 'tk', 'g', 1, 125, 11, 6, 5, [400]),
  C('beeren', 'Beerenmischung (TK)', 'tk', 'g', 1, 45, 1, 8, 0.5, [500]),
  // Trockenware
  C('reis', 'Basmatireis', 'trocken', 'g', 1, 350, 8, 77, 1, [500, 1000]),
  C('nudeln', 'Nudeln', 'trocken', 'g', 1, 355, 12.5, 70, 1.8, [500]),
  C('vk_nudeln', 'Vollkornnudeln', 'trocken', 'g', 1, 340, 13.5, 62, 2.5, [500]),
  C('linsennudeln', 'Nudeln aus roten Linsen', 'trocken', 'g', 1, 345, 24, 50, 2, [250]),
  C('lasagne', 'Lasagneblätter', 'trocken', 'g', 1, 355, 12, 70, 1.5, [250]),
  C('quinoa', 'Quinoa', 'trocken', 'g', 1, 365, 14, 64, 6, [500]),
  C('haferflocken', 'Haferflocken', 'trocken', 'g', 1, 370, 13.5, 59, 7, [500]),
  C('rote_linsen', 'Rote Linsen', 'trocken', 'g', 1, 340, 24, 50, 1.5, [500]),
  C('gnocchi', 'Gnocchi (Kühlregal)', 'kuehl', 'g', 1, 160, 3.5, 33, 0.6, [500]),
  C('bulgur', 'Bulgur', 'trocken', 'g', 1, 350, 12, 64, 1.5, [500]),
  C('reisnudeln', 'Reisnudeln', 'trocken', 'g', 1, 360, 7, 80, 1, [250]),
  C('griess', 'Weizengrieß', 'trocken', 'g', 1, 330, 11, 69, 1, [500]),
  C('mehl', 'Mehl', 'vorrat', 'g', 1, 345, 10, 72, 1),
  C('erdnussmus', 'Erdnussmus 100 %', 'trocken', 'g', 1, 600, 25, 14, 49, [250]),
  C('nuesse', 'Walnüsse', 'trocken', 'g', 1, 650, 15, 7, 62, [100]),
  C('wraps', 'Wraps (Vollkorn)', 'brot', 'Stk', 62, 300, 9, 48, 7, [6], 'er-Packung'),
  C('vk_brot', 'Vollkornbrot', 'brot', 'Scheibe', 50, 220, 8, 38, 3, [10], 'Scheiben-Packung'),
  // Konserven & Saucen
  C('kidney', 'Kidneybohnen', 'konserve', 'Dose', 240, 100, 8, 14, 0.5, [1], 'Dose'),
  C('kichererbsen', 'Kichererbsen', 'konserve', 'Dose', 240, 120, 7, 15, 2.5, [1], 'Dose'),
  C('weisse_bohnen', 'Weiße Bohnen', 'konserve', 'Dose', 240, 95, 7, 13, 0.5, [1], 'Dose'),
  C('baked_beans', 'Baked Beans', 'konserve', 'Dose', 415, 77, 4.7, 13, 0.2, [1], 'Dose'),
  C('mais', 'Mais', 'konserve', 'Dose', 140, 80, 2.5, 14, 1, [1], 'Dose'),
  C('tomaten_dose', 'Tomaten, gehackt', 'konserve', 'Dose', 400, 22, 1.2, 3.5, 0.2, [1], 'Dose'),
  C('passata', 'Passierte Tomaten', 'konserve', 'g', 1, 30, 1.3, 5, 0.2, [500]),
  C('tomatenmark', 'Tomatenmark', 'konserve', 'g', 1, 95, 4.5, 15, 0.5, [200]),
  C('orangensaft', 'Orangensaft', 'konserve', 'ml', 1, 45, 0.7, 10, 0.2, [1000]),
  C('biskotten', 'Biskotten', 'trocken', 'g', 1, 390, 8, 80, 4, [200]),
  C('apfelmus', 'Apfelmus ungesüßt', 'konserve', 'g', 1, 50, 0.3, 11, 0.1, [700]),
  // Vorrat (wird nur als „prüfen“ gelistet)
  C('olivenoel', 'Olivenöl', 'vorrat', 'EL', 10, 884, 0, 0, 100),
  C('rapsoel', 'Rapsöl', 'vorrat', 'EL', 10, 884, 0, 0, 100),
  C('butter', 'Butter', 'vorrat', 'g', 1, 740, 0.7, 0.6, 82),
  C('salz', 'Salz', 'vorrat', 'TL', 5, 0, 0, 0, 0),
  C('pfeffer', 'Pfeffer', 'vorrat', 'TL', 2, 0, 0, 0, 0),
  C('paprikapulver', 'Paprikapulver', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('paprika_geraeuchert', 'Paprikapulver, geräuchert', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('kreuzkuemmel', 'Kreuzkümmel', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('curry', 'Currypulver', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('garam_masala', 'Garam Masala', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('chili', 'Chiliflocken', 'vorrat', 'TL', 2, 0, 0, 0, 0),
  C('gyros', 'Gyrosgewürz', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('oregano', 'Oregano', 'vorrat', 'TL', 1, 0, 0, 0, 0),
  C('zimt', 'Zimt', 'vorrat', 'TL', 2, 0, 0, 0, 0),
  C('muskat', 'Muskat', 'vorrat', 'Prise', 1, 0, 0, 0, 0),
  C('zwiebelpulver', 'Zwiebelpulver', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('knoblauchpulver', 'Knoblauchpulver', 'vorrat', 'TL', 3, 0, 0, 0, 0),
  C('senf', 'Senf', 'vorrat', 'TL', 5, 100, 6, 5, 6),
  C('sojasauce', 'Sojasauce', 'vorrat', 'EL', 15, 60, 8, 5, 0),
  C('honig', 'Honig', 'vorrat', 'EL', 20, 300, 0.4, 80, 0),
  C('ahornsirup', 'Ahornsirup', 'vorrat', 'EL', 20, 260, 0, 67, 0),
  C('staerke', 'Speisestärke', 'vorrat', 'EL', 10, 350, 0, 86, 0),
  C('bruehe', 'Gemüsebrühe (Pulver)', 'vorrat', 'TL', 5, 200, 7, 25, 8),
  C('reisessig', 'Reisessig', 'vorrat', 'EL', 15, 20, 0, 4, 0),
  C('balsamico', 'Balsamico', 'vorrat', 'EL', 15, 100, 0.5, 20, 0),
  C('sesam', 'Sesam', 'vorrat', 'EL', 9, 570, 18, 10, 50),
  C('kakao', 'Backkakao', 'vorrat', 'EL', 8, 350, 23, 11, 11),
  C('pudding', 'Vanillepuddingpulver', 'vorrat', 'EL', 10, 350, 0.3, 86, 0.1),
  C('suesse', 'Süßungsmittel (Erythrit)', 'vorrat', 'EL', 12, 0, 0, 0, 0),
  C('zucker', 'Zucker', 'vorrat', 'g', 1, 400, 0, 100, 0),
  C('backpulver', 'Backpulver', 'vorrat', 'TL', 4, 0, 0, 0, 0),
  C('vanille', 'Vanillearoma', 'vorrat', 'TL', 4, 0, 0, 0, 0),
].map(x => [x.id, x]));

// Rezepte
// meal: lunch (Meal Prep) | dinner | dessert | breakfast
// type: huhn | pute | rind | fisch | veggie
// portions: Basisportionen, main: Hauptzutat für die Packungsrundung
// shelf: Tage haltbar im Kühlschrank ab Sonntag, fresh: frische Komponente am Tag selbst
// prep: Schritte (beim Meal Prep: Sonntag), finish: so wird es am Tag fertig gemacht
export const RECIPES = [
  // ---------- Mittag / Meal Prep ----------
  {
    id: 'chili', meal: 'lunch', type: 'rind', title: 'Protein-Chili con Carne mit Reis', portions: 4, main: 'rind_hack', shelf: 4, time: 60, freeze: true,
    ing: [['rind_hack', 800], ['rote_linsen', 100], ['kidney', 2], ['mais', 1], ['tomaten_dose', 2], ['paprika_tk', 320], ['zwiebel', 2], ['knoblauch', 3], ['tomatenmark', 40], ['kreuzkuemmel', 2], ['paprika_geraeuchert', 2], ['chili', 0.5], ['olivenoel', 1], ['bruehe', 1], ['reis', 280], ['skyr', 200, 'zum Toppen']],
    prep: ['Zwiebeln und Knoblauch hacken, Paprika würfeln, Bohnen und Mais abspülen.', 'Öl im großen Topf erhitzen, Faschiertes krümelig anbraten. Zwiebel, Knoblauch und Paprika 3 Min. mitbraten, Tomatenmark und Gewürze kurz mitrösten.', 'Tomaten, Linsen, Brühepulver und 400 ml Wasser dazu, zugedeckt 20 Min. köcheln, bis die Linsen zerfallen.', 'Reis kochen. Bohnen und Mais unterrühren, 5 Min. ziehen lassen, abschmecken.', 'Chili und Reis abfüllen, Skyr in kleine Dosen.'],
    finish: 'Mikrowelle 2–3 Min. (Deckel locker), umrühren, Skyr-Klecks drauf.',
  },
  {
    id: 'tuerkische_pasta', meal: 'lunch', type: 'rind', title: 'Türkische Pasta mit Knoblauch-Joghurt', portions: 4, main: 'rind_hack', shelf: 4, time: 40,
    ing: [['rind_hack', 800], ['nudeln', 400], ['griech_joghurt', 500], ['zwiebel', 2], ['knoblauch', 3], ['tomatenmark', 30], ['cherrytomaten', 250], ['petersilie', 1], ['paprikapulver', 2], ['curry', 1], ['zwiebelpulver', 1], ['chili', 0.5], ['olivenoel', 1]],
    prep: ['Nudeln bissfest kochen.', 'Zwiebeln hacken, Faschiertes mit Zwiebeln, Paprikapulver, Curry und Zwiebelpulver kräftig anbraten, Tomatenmark kurz mitrösten, halbierte Cherrytomaten 2 Min. mitbraten.', 'Joghurt mit 1 geriebenen Knoblauchzehe und Salz verrühren und separat in kleine Dosen füllen.', 'Restlichen Knoblauch und Chili kurz in Öl erhitzen (Chili-Öl) und über das Fleisch geben. Mit den Nudeln mischen und abfüllen, Petersilie darüber.'],
    finish: 'Pasta 2–3 Min. in der Mikrowelle erwärmen, Knoblauch-Joghurt kalt darübergeben.',
  },
  {
    id: 'butter_chicken', meal: 'lunch', type: 'huhn', title: 'High-Protein Butter Chicken mit Reis', portions: 4, main: 'huhn', shelf: 4, time: 45, freeze: true,
    ing: [['huhn', 900, 'in Würfeln'], ['griech_joghurt', 150], ['huettenkaese', 200], ['passata', 500], ['zwiebel', 1], ['knoblauch', 3], ['ingwer', 20], ['garam_masala', 2], ['kreuzkuemmel', 1], ['curry', 1], ['paprikapulver', 2], ['butter', 15], ['reis', 280], ['spinat_tk', 250]],
    prep: ['Hühnerbrust würfeln, mit Joghurt, 1 TL Garam Masala, Paprikapulver und Salz marinieren (15 Min. reichen).', 'Reis kochen. Hüttenkäse mit 100 ml Wasser glatt pürieren.', 'Butter erhitzen, Zwiebel, Knoblauch und Ingwer anschwitzen, Gewürze kurz mitrösten, Passata dazu und 10 Min. köcheln.', 'Huhn in einer zweiten Pfanne scharf anbraten, in die Sauce geben, 5 Min. ziehen lassen. Vom Herd nehmen, Hüttenkäse-Creme und Spinat unterrühren.', 'Mit Reis abfüllen.'],
    finish: 'Mikrowelle 2–3 Min., einmal umrühren.',
  },
  {
    id: 'gyros_pfanne', meal: 'lunch', type: 'huhn', title: 'Gyros-Hühnerpfanne mit Reis & Tzatziki', portions: 4, main: 'huhn', shelf: 4, time: 40,
    ing: [['huhn', 800, 'in Streifen'], ['reis', 240], ['zwiebel', 3], ['knoblauch', 3], ['paprika_tk', 320], ['sauerrahm', 100], ['mozz_gerieben', 120], ['gyros', 4], ['oregano', 1], ['olivenoel', 1], ['bruehe', 1], ['griech_joghurt', 250, 'für Tzatziki'], ['gurke', 0.5]],
    prep: ['Fleisch in Streifen schneiden und mit Gyrosgewürz, Oregano und 1 TL Öl mischen.', 'In einer großen Pfanne scharf anbraten, herausnehmen. Zwiebeln, Paprika und Knoblauch anbraten.', 'Reis, Brühepulver und ca. 700 ml Wasser dazu, zugedeckt 15 Min. garen (bei Bedarf Wasser nachgießen). Fleisch und Sauerrahm unterrühren, Käse darüber schmelzen lassen.', 'Tzatziki: Joghurt mit geriebener Gurke, Knoblauch und Salz verrühren, separat abfüllen.'],
    finish: 'Pfanne 2–3 Min. in der Mikrowelle erwärmen, Tzatziki kalt dazu.',
  },
  {
    id: 'orange_chicken', meal: 'lunch', type: 'huhn', title: 'Orange Chicken mit Reis & Brokkoli', portions: 4, main: 'huhn', shelf: 4, time: 40,
    ing: [['huhn', 900, 'in Würfeln'], ['staerke', 3], ['sojasauce', 6], ['orangensaft', 300], ['reisessig', 2], ['honig', 1], ['knoblauch', 3], ['ingwer', 20], ['chili', 0.5], ['brokkoli', 400], ['reis', 280], ['sesam', 1], ['fruehlingszwiebel', 1], ['rapsoel', 1]],
    prep: ['Reis kochen. TK-Brokkoli 4–5 Min. dämpfen.', 'Huhn würfeln, mit 2 EL Sojasauce und 2 EL Stärke mischen. Im Airfryer bei 200 °C 10–12 Min. knusprig garen (oder in der Pfanne mit dem Öl).', 'Sauce: Orangensaft, restliche Sojasauce, Reisessig, Honig, Knoblauch, Ingwer und Chili aufkochen, mit 1 EL Stärke in etwas Wasser binden.', 'Huhn in der Sauce schwenken, mit Reis und Brokkoli abfüllen, Sesam und Frühlingszwiebeln darüber.'],
    finish: 'Mikrowelle 2–3 Min.',
  },
  {
    id: 'protein_lasagne', meal: 'lunch', type: 'rind', title: 'Protein-Lasagne', portions: 4, main: 'rind_hack', shelf: 4, time: 75, freeze: true,
    ing: [['rind_hack', 800], ['lasagne', 200], ['passata', 500], ['tomatenmark', 70], ['karotte', 2], ['zucchini', 1], ['zwiebel', 1], ['knoblauch', 2], ['oregano', 1], ['bruehe', 1], ['griech_joghurt', 500], ['frischkaese', 100], ['parmesan', 40], ['mozz_gerieben', 100], ['muskat', 1]],
    prep: ['Ofen auf 180 °C Umluft vorheizen. Karotten, Zucchini, Zwiebel und Knoblauch fein würfeln.', 'Faschiertes anbraten, Gemüse 5 Min. mitbraten, Tomatenmark, Passata, Brühepulver, 200 ml Wasser und Oregano dazu, 10 Min. köcheln.', '„Béchamel“: Joghurt, Frischkäse, die Hälfte vom Parmesan, Salz, Pfeffer und Muskat verrühren.', 'In der Auflaufform schichten: Sauce – Blätter – Sauce – Joghurtcreme, mehrmals wiederholen. Mit Mozzarella und restlichem Parmesan bestreuen.', '35–40 Min. backen, 10 Min. ruhen lassen, in Stücke schneiden und abfüllen.'],
    finish: 'Mikrowelle 3 Min. oder Airfryer 8 Min. bei 170 °C.',
  },
  {
    id: 'huhn_curry', meal: 'lunch', type: 'huhn', title: 'Hühnercurry mit Gemüse & Reis', portions: 4, main: 'huhn', shelf: 4, time: 40, freeze: true,
    ing: [['huhn', 800, 'in Würfeln'], ['kokosmilch', 400], ['zucchini', 1], ['karotte', 2], ['paprika_tk', 160], ['brokkoli', 400], ['knoblauch', 2], ['ingwer', 15], ['curry', 3], ['rapsoel', 1], ['reis', 280], ['sesam', 1], ['limette', 1]],
    prep: ['Reis kochen. Gemüse klein schneiden.', 'Huhn im Öl anbraten, herausnehmen. Knoblauch, Ingwer und Curry kurz anrösten.', 'Karotten und Brokkoli 3 Min. anbraten, Kokosmilch und 150 ml Wasser dazu, 8 Min. köcheln. Zucchini und Paprika 3 Min. mitgaren.', 'Huhn zurück in die Sauce, mit Limette und Salz abschmecken, mit Reis abfüllen, Sesam darüber.'],
    finish: 'Mikrowelle 2–3 Min.',
  },
  {
    id: 'tempeh_erdnuss', meal: 'lunch', type: 'veggie', title: 'Tempeh mit Erdnusssauce, Brokkoli & Edamame', portions: 4, main: 'tempeh', shelf: 4, time: 35,
    ing: [['tempeh', 600], ['erdnussmus', 60], ['sojasauce', 4], ['zitrone', 1], ['ingwer', 15], ['knoblauch', 2], ['brokkoli', 800], ['edamame', 200], ['reis', 240], ['sesam', 1], ['rapsoel', 1]],
    prep: ['Reis kochen. Tempeh in Würfel schneiden, mit 1 EL Sojasauce und dem Öl mischen und im Airfryer 12 Min. bei 200 °C knusprig backen.', 'TK-Brokkoli und Edamame zusammen 5 Min. dämpfen.', 'Sauce: Erdnussmus, restliche Sojasauce, Zitronensaft, Ingwer, Knoblauch und ca. 8 EL warmes Wasser glatt rühren.', 'Alles abfüllen, Sauce separat oder darüber, Sesam darüberstreuen.'],
    finish: 'Mikrowelle 2 Min. – oder Tempeh kurz in den Airfryer (4 Min.), dann bleibt er knusprig.',
  },
  {
    id: 'loaded_sweet_potato', meal: 'lunch', type: 'rind', title: 'Loaded Sweet Potato mit Faschiertem', portions: 4, main: 'rind_hack', shelf: 4, time: 55,
    ing: [['suesskartoffel', 1200], ['rind_hack', 800], ['zwiebel', 2], ['knoblauch', 3], ['spinat_tk', 250], ['tomatenmark', 40], ['paprikapulver', 2], ['kreuzkuemmel', 1], ['mozz_gerieben', 150], ['skyr', 200, 'als Topping'], ['schnittlauch', 1], ['olivenoel', 1]],
    prep: ['Süßkartoffeln waschen, längs halbieren, mit etwas Öl einreiben und bei 200 °C ca. 35 Min. im Ofen (oder portionsweise im Airfryer) weich garen.', 'Faschiertes mit Zwiebel und Knoblauch anbraten, Tomatenmark und Gewürze mitrösten, Spinat zusammenfallen lassen.', 'Süßkartoffeln aufdrücken, Fülle darauf, Mozzarella darüber und 5 Min. überbacken.', 'Abfüllen, Skyr mit Schnittlauch separat.'],
    finish: 'Airfryer 8 Min. bei 180 °C (wird schön knusprig) oder Mikrowelle 3 Min., Schnittlauch-Skyr drauf.',
  },
  {
    id: 'huhn_wraps', meal: 'lunch', type: 'huhn', title: 'Knusprige Hühnchen-Wraps', portions: 4, main: 'huhn', shelf: 4, time: 40,
    ing: [['huhn', 800, 'klein gewürfelt'], ['reis', 120], ['tomaten_dose', 1], ['passata', 250], ['huettenkaese', 200], ['mozz_gerieben', 150], ['wraps', 8], ['knoblauch', 3], ['zwiebelpulver', 1], ['knoblauchpulver', 1], ['paprikapulver', 1], ['honig', 0.5], ['olivenoel', 1]],
    prep: ['Reis kochen. Huhn klein würfeln, mit Gewürzen anbraten.', 'Tomaten, Passata, Knoblauch und Honig dazu, 8 Min. einkochen lassen. Reis und Hüttenkäse unterrühren.', 'Füllung abfüllen, Wraps und Mozzarella separat lassen (bleiben so frisch).'],
    finish: 'Füllung 2 Min. erwärmen, in 2 Wraps mit Mozzarella einrollen, im Airfryer 4 Min. bei 200 °C knusprig backen.',
  },
  {
    id: 'lachsnudeln', meal: 'lunch', type: 'fisch', title: 'Cremige Protein-Lachsnudeln mit Spinat', portions: 4, main: 'lachs', shelf: 3, time: 30,
    ing: [['linsennudeln', 320], ['lachs', 500], ['skyr', 200], ['frischkaese', 100], ['parmesan', 40], ['spinat_tk', 250], ['erbsen', 150], ['cherrytomaten', 250], ['zwiebel', 1], ['knoblauch', 2], ['zitrone', 1], ['dill', 1], ['olivenoel', 1]],
    prep: ['Linsennudeln bissfest kochen, in den letzten 2 Min. die Erbsen mitkochen, 250 ml Nudelwasser aufheben.', 'Lachs würfeln, 3–4 Min. anbraten, herausnehmen.', 'Zwiebel, Knoblauch und Tomaten anbraten, Spinat zusammenfallen lassen, vom Herd nehmen.', 'Skyr, Frischkäse, Parmesan und Zitronenabrieb mit 100 ml heißem Nudelwasser glatt rühren, mit Nudeln unterheben, Lachs vorsichtig dazugeben, Dill und Zitronensaft.'],
    finish: 'Mit einem Schuss Wasser 2 Min. in der Mikrowelle erwärmen.',
  },
  {
    id: 'pute_paprika', meal: 'lunch', type: 'pute', title: 'Putengeschnetzeltes mit Paprika & Vollkornnudeln', portions: 4, main: 'pute', shelf: 4, time: 30,
    ing: [['pute', 800, 'in Streifen'], ['vk_nudeln', 320], ['paprika_tk', 320], ['zucchini', 1], ['zwiebel', 1], ['knoblauch', 1], ['skyr', 200], ['parmesan', 30], ['bruehe', 1], ['senf', 1], ['paprikapulver', 1], ['petersilie', 1], ['olivenoel', 1]],
    prep: ['Nudeln kochen, eine Tasse Nudelwasser aufheben.', 'Pute mit Paprikapulver, Salz und Pfeffer würzen und scharf anbraten, herausnehmen.', 'Paprika, Zucchini, Zwiebel und Knoblauch 5 Min. braten, mit 150 ml Wasser und Brühepulver ablöschen.', 'Vom Herd nehmen, Skyr, Senf und Parmesan mit etwas Nudelwasser glatt rühren und unterrühren. Fleisch und Nudeln untermischen, Petersilie darüber.'],
    finish: 'Mit einem Schuss Wasser 2–3 Min. in der Mikrowelle erwärmen.',
  },
  {
    id: 'haehnchen_bowl', meal: 'lunch', type: 'huhn', title: 'Airfryer-Hähnchen-Bowl mit Quinoa & Kräuter-Topfen', portions: 4, main: 'huhn', shelf: 2, time: 50, fresh: true,
    ing: [['huhn', 800, 'roh mariniert'], ['griech_joghurt', 150, 'Marinade'], ['paprika_geraeuchert', 2], ['knoblauch', 3], ['zitrone', 1], ['quinoa', 240], ['suesskartoffel', 600], ['zucchini', 1], ['rote_zwiebel', 1], ['kichererbsen', 1], ['topfen', 250], ['schnittlauch', 1], ['olivenoel', 2]],
    prep: ['Hühnerbrust in Streifen schneiden, mit Joghurt, Paprikapulver, 1 Knoblauchzehe, Zitronensaft und Salz marinieren und ROH portionsweise in Dosen füllen (Gramm je Person siehe Abfüllen). Portionen ab Tag 3 einfrieren.', 'Quinoa kochen. Süßkartoffel, Zucchini, Zwiebel und Kichererbsen mit Öl und Salz bei 220 °C 22 Min. im Ofen rösten.', 'Kräuter-Topfen: Topfen mit Schnittlauch, Knoblauch, Zitrone, Salz und etwas Wasser cremig rühren.', 'Quinoa und Ofengemüse als Bowl-Basis abfüllen, Topfen separat.'],
    finish: 'Mariniertes Huhn aus der Dose in den Airfryer: 12–14 Min. bei 200 °C, nach der Hälfte wenden. Bowl-Basis kalt oder 1 Min. Mikrowelle, Huhn und Topfen drauf.',
  },
  {
    id: 'backfisch_bowl', meal: 'lunch', type: 'fisch', title: 'Backfisch-Bowl mit Reis, Edamame & Dill-Skyr', portions: 4, main: 'backfisch', shelf: 4, time: 25, fresh: true,
    ing: [['backfisch', 600, 'tiefgekühlt lassen'], ['reis', 240], ['edamame', 400], ['gurke', 1], ['karotte', 2], ['skyr', 250], ['dill', 1], ['zitrone', 1], ['reisessig', 2], ['sesam', 1]],
    prep: ['Reis kochen. Edamame 4 Min. garen.', 'Gurke und Karotten in feine Streifen schneiden, mit Reisessig und einer Prise Salz mischen.', 'Dill-Skyr: Skyr mit gehacktem Dill, Zitronensaft und Salz verrühren, separat abfüllen.', 'Reis, Edamame und Gemüse als Bowl abfüllen. Backfisch bleibt im Tiefkühler.'],
    finish: 'Backfisch direkt gefroren in den Airfryer: 12–15 Min. bei 200 °C (Packungsangabe). Bowl kalt oder kurz erwärmt, Dill-Skyr drauf.',
  },
  {
    id: 'linsen_bolognese', meal: 'lunch', type: 'veggie', title: 'Linsen-Tofu-Bolognese mit Vollkornnudeln', portions: 4, main: 'tofu', shelf: 4, time: 40, freeze: true,
    ing: [['rote_linsen', 250], ['tofu', 400, 'zerbröselt'], ['passata', 500], ['tomaten_dose', 1], ['karotte', 2], ['zwiebel', 1], ['knoblauch', 2], ['tomatenmark', 40], ['oregano', 2], ['bruehe', 1], ['vk_nudeln', 320], ['parmesan', 40], ['olivenoel', 1]],
    prep: ['Tofu trocken tupfen und mit den Fingern fein zerbröseln, im Öl goldbraun anbraten.', 'Zwiebel, Karotten und Knoblauch fein würfeln und mitbraten, Tomatenmark kurz mitrösten.', 'Linsen, Passata, Tomaten, Brühepulver, Oregano und 400 ml Wasser dazu, 20 Min. köcheln.', 'Nudeln kochen, mit Sauce abfüllen, Parmesan separat.'],
    finish: 'Mikrowelle 2–3 Min., Parmesan drüber.',
  },
  {
    id: 'stir_fry', meal: 'lunch', type: 'huhn', title: 'Chicken Stir Fry mit Erdnuss-Soja-Sauce', portions: 4, main: 'huhn', shelf: 4, time: 35,
    ing: [['huhn', 800, 'in Würfeln'], ['reis', 280], ['zuckerschoten', 200], ['brokkoli', 400], ['karotte', 2], ['paprika_tk', 160], ['fruehlingszwiebel', 1], ['sojasauce', 5], ['erdnussmus', 30], ['staerke', 1], ['honig', 1], ['knoblauch', 2], ['ingwer', 15], ['rapsoel', 1]],
    prep: ['Reis kochen. Gemüse in Streifen schneiden, TK-Brokkoli bereitlegen.', 'Huhn mit 1 EL Sojasauce und der Stärke mischen und im Wok scharf anbraten, herausnehmen.', 'Gemüse 4–5 Min. pfannenrühren (Brokkoli zuerst).', 'Sauce aus restlicher Sojasauce, Erdnussmus, Honig, Knoblauch, Ingwer und 6 EL Wasser dazu, Huhn zurück, kurz einkochen. Mit Reis abfüllen.'],
    finish: 'Mikrowelle 2–3 Min.',
  },
  {
    id: 'gefuellte_paprika', meal: 'lunch', type: 'rind', title: 'Gefüllte Paprika in Tomatensauce', portions: 4, main: 'rind_hack', shelf: 4, time: 60, freeze: true,
    ing: [['paprika', 8], ['rind_hack', 800], ['reis', 150], ['eier', 1], ['zwiebel', 1], ['knoblauch', 1], ['passata', 500], ['tomatenmark', 40], ['paprikapulver', 2], ['mozz_gerieben', 100], ['bruehe', 1]],
    prep: ['Reis kochen und abkühlen lassen. Ofen auf 190 °C Umluft vorheizen.', 'Faschiertes mit Reis, Ei, gehackter Zwiebel, Knoblauch, Paprikapulver, Salz und Pfeffer verkneten.', 'Paprika köpfen, entkernen, füllen und in eine Form stellen. Passata mit Tomatenmark, Brühepulver und 200 ml Wasser verrühren und angießen.', 'Zugedeckt 35 Min., dann mit Mozzarella offen 10 Min. backen. Je 2 Paprika mit Sauce abfüllen.'],
    finish: 'Mikrowelle 3 Min.',
  },
  {
    id: 'kohlrabi_auflauf', meal: 'lunch', type: 'rind', title: 'Kohlrabi-Kartoffel-Auflauf mit Faschiertem (light)', portions: 4, main: 'rind_hack', shelf: 4, time: 60,
    ing: [['kohlrabi', 3], ['kartoffeln', 600], ['rind_hack', 800], ['knoblauch', 3], ['tomatenmark', 40], ['frischkaese', 175], ['milch', 200], ['mozz_gerieben', 120], ['muskat', 1], ['olivenoel', 1]],
    prep: ['Ofen auf 190 °C vorheizen. Kohlrabi und Kartoffeln schälen, in dünne Scheiben schneiden.', 'Faschiertes mit Knoblauch anbraten, Tomatenmark mitrösten, salzen und pfeffern.', 'Frischkäse mit Milch, Salz, Pfeffer und Muskat glatt rühren.', 'Form schichten: Kartoffeln/Kohlrabi – Fleisch – Creme, wiederholen. Mit Mozzarella bestreuen, abgedeckt 30 Min., offen 15 Min. backen.'],
    finish: 'Mikrowelle 3 Min. oder Airfryer 8 Min. bei 170 °C.',
  },

  // ---------- Abendessen (frisch, schnell) ----------
  {
    id: 'griechischer_salat', meal: 'dinner', type: 'huhn', title: 'Griechischer Salat mit Airfryer-Huhn', portions: 2, main: 'huhn', time: 20,
    ing: [['huhn', 300], ['tomaten', 3], ['gurke', 1], ['rote_zwiebel', 0.5], ['feta', 100], ['oregano', 1], ['olivenoel', 1], ['zitrone', 0.5], ['vk_brot', 2]],
    prep: ['Huhn würzen (Salz, Pfeffer, Oregano) und 14 Min. bei 200 °C in den Airfryer.', 'Tomaten, Gurke und Zwiebel schneiden, mit Öl, Zitronensaft und Oregano anmachen, Feta darüberbröseln.', 'Huhn aufschneiden und darauflegen, Brot dazu.'],
  },
  {
    id: 'hummus_ei', meal: 'dinner', type: 'veggie', title: 'Gemüsesticks mit Hummus, Ei & Hüttenkäse', portions: 2, main: 'eier', time: 15,
    ing: [['eier', 6], ['hummus', 200], ['huettenkaese', 200], ['karotte', 3], ['gurke', 1], ['paprika', 1], ['vk_brot', 2]],
    prep: ['Eier 9 Min. hart kochen, abschrecken.', 'Gemüse in Sticks schneiden.', 'Mit Hummus, Hüttenkäse und Brot anrichten.'],
  },
  {
    id: 'thunfisch_cottage', meal: 'dinner', type: 'fisch', title: 'Thunfisch-Cottage-Teller mit Brot', portions: 2, main: 'thunfisch', time: 10,
    ing: [['thunfisch', 2], ['huettenkaese', 200], ['gurke', 0.5], ['rote_zwiebel', 0.5], ['cherrytomaten', 250], ['senf', 1], ['vk_brot', 4]],
    prep: ['Thunfisch abtropfen lassen, mit Hüttenkäse, Senf, fein gehackter Zwiebel, Salz und Pfeffer mischen.', 'Gurke und Tomaten schneiden.', 'Mit Brot anrichten.'],
  },
  {
    id: 'bohnensalat', meal: 'dinner', type: 'fisch', title: 'Bohnensalat mit Thunfisch', portions: 2, main: 'thunfisch', time: 10,
    ing: [['weisse_bohnen', 1], ['kidney', 1], ['thunfisch', 2], ['rote_zwiebel', 1], ['paprika', 1], ['petersilie', 1], ['olivenoel', 1], ['balsamico', 2]],
    prep: ['Bohnen abspülen, Zwiebel fein, Paprika klein schneiden.', 'Alles mit Thunfisch, Öl, Balsamico, Salz, Pfeffer und Petersilie mischen. Kurz ziehen lassen.'],
  },
  {
    id: 'garnelensalat', meal: 'dinner', type: 'fisch', title: 'Garnelensalat mit Avocado & Mais', portions: 2, main: 'garnelen', time: 15,
    ing: [['garnelen', 250], ['eier', 2], ['salat', 1], ['avocado', 1], ['cherrytomaten', 250], ['gurke', 0.5], ['mais', 1], ['limette', 1], ['knoblauch', 1], ['olivenoel', 1], ['vk_brot', 2]],
    prep: ['Garnelen auftauen, mit Knoblauch in wenig Öl 3 Min. braten. Eier 8 Min. kochen.', 'Salat, Avocado, Tomaten und Gurke schneiden, Mais abspülen.', 'Mit Limettensaft, Öl, Salz und Pfeffer anmachen, Garnelen und Eier darauf.'],
  },
  {
    id: 'spiegelei_gemuese', meal: 'dinner', type: 'veggie', title: 'Spiegelei mit Ofengemüse & Airfryer-Kartoffeln', portions: 2, main: 'eier', time: 30,
    ing: [['eier', 6], ['kartoffeln', 400], ['zucchini', 1], ['paprika_tk', 160], ['cherrytomaten', 250], ['spinat_tk', 125], ['feta', 50], ['huettenkaese', 200], ['olivenoel', 1]],
    prep: ['Kartoffeln in Spalten schneiden, mit wenig Öl und Salz 20 Min. bei 200 °C in den Airfryer.', 'Zucchini und Paprika anbraten, Tomaten und Spinat kurz mitgaren, Feta darüber.', 'Eier als Spiegeleier braten, mit Gemüse, Kartoffeln und Hüttenkäse servieren.'],
  },
  {
    id: 'caprese_huhn', meal: 'dinner', type: 'huhn', title: 'Tomate-Mozzarella mit Huhn & Rucola', portions: 2, main: 'huhn', time: 20,
    ing: [['huhn', 300], ['mozzarella', 2], ['tomaten', 4], ['rucola', 125], ['balsamico', 2], ['olivenoel', 1], ['vk_brot', 2]],
    prep: ['Huhn würzen und 14 Min. bei 200 °C in den Airfryer.', 'Tomaten und Mozzarella in Scheiben schneiden, auf Rucola legen.', 'Huhn aufschneiden, alles mit Balsamico und Öl beträufeln, Brot dazu.'],
  },
  {
    id: 'flammkuchen_piccolini', meal: 'dinner', type: 'veggie', title: 'High-Protein Flammkuchen-Piccolinis (9 Stück)', portions: 2, main: 'huettenkaese', time: 30,
    ing: [['huettenkaese', 200], ['eier', 1], ['mozz_gerieben', 100], ['schinken', 75], ['zwiebel', 1], ['schnittlauch', 1], ['salat', 1], ['knoblauchpulver', 0.5]],
    prep: ['Hüttenkäse, Ei, 70 g Käse, Salz, Pfeffer und Knoblauchpulver verrühren, 9 kleine Fladen aufs Backpapier streichen.', 'Bei 200 °C ca. 12 Min. backen (Airfryer: 8–10 Min. in Etappen).', 'Mit Zwiebelringen, Schinken und restlichem Käse belegen, weitere 8 Min. backen. Mit Schnittlauch und Salat servieren.'],
  },
  {
    id: 'lachstatar', meal: 'dinner', type: 'fisch', title: 'Lachstatar mit Mango, Avocado & Edamame', portions: 2, main: 'lachs_sushi', time: 20,
    ing: [['lachs_sushi', 250], ['mango', 0.5], ['avocado', 1], ['edamame', 150], ['zwiebel', 0.5], ['limette', 1], ['chili', 0.25], ['dill', 1], ['vk_brot', 2]],
    prep: ['Wichtig: nur Lachs in Sushi-Qualität verwenden, am Einkaufstag zubereiten.', 'Lachs, Mango und Avocado fein würfeln, Schalotte/Zwiebel sehr fein hacken.', 'Mit Limettensaft, Salz, Chili und Dill mischen, im Ring anrichten. Edamame (2 Min. gegart) und Brot dazu.'],
  },
  {
    id: 'crispy_tuna', meal: 'dinner', type: 'fisch', title: 'Crispy-Rice-Tuna-Salat', portions: 2, main: 'thunfisch', time: 25,
    ing: [['thunfisch', 3], ['reis', 120, 'am besten vom Vortag'], ['gurke', 1], ['karotte', 2], ['avocado', 1], ['fruehlingszwiebel', 1], ['sojasauce', 3], ['reisessig', 2], ['honig', 0.5], ['ingwer', 5], ['skyr', 60], ['sesam', 1], ['rapsoel', 1]],
    prep: ['Gekochten Reis flach auf Backpapier drücken, mit 1 EL Soja und dem Öl beträufeln und 12–15 Min. bei 200 °C im Airfryer knusprig backen.', 'Dressing: Sojasauce, Reisessig, Honig, Ingwer und Skyr verrühren.', 'Gurke, Karotten, Avocado schneiden, Thunfisch darauf, Reis zerbröseln und drüber, Dressing, Sesam und Frühlingszwiebeln.'],
  },
  {
    id: 'fajita_wraps', meal: 'dinner', type: 'huhn', title: 'Fajita-Wraps mit Huhn & Paprika', portions: 2, main: 'huhn', time: 25,
    ing: [['huhn', 500], ['paprika_tk', 480], ['rote_zwiebel', 2], ['wraps', 4], ['skyr', 150], ['mais', 1], ['paprika_geraeuchert', 2], ['kreuzkuemmel', 1], ['limette', 1], ['olivenoel', 1]],
    prep: ['Huhn in Streifen mit Gewürzen und Öl mischen, Paprika und Zwiebel in Streifen schneiden.', 'Alles zusammen in der Pfanne 8–10 Min. braten (oder Airfryer 14 Min. bei 200 °C), mit Limette abschmecken.', 'Wraps kurz erwärmen, mit Füllung, Mais und Skyr belegen.'],
  },
  {
    id: 'shakshuka', meal: 'dinner', type: 'veggie', title: 'Shakshuka mit weißen Bohnen & Feta', portions: 2, main: 'eier', time: 30,
    ing: [['eier', 6], ['weisse_bohnen', 1], ['tomaten_dose', 2], ['paprika_tk', 320], ['zwiebel', 1], ['knoblauch', 2], ['feta', 50], ['huettenkaese', 200], ['kreuzkuemmel', 1], ['paprikapulver', 1], ['olivenoel', 1], ['vk_brot', 2]],
    prep: ['Zwiebel, Knoblauch und Paprika im Öl 5 Min. anbraten, Gewürze mitrösten.', 'Tomaten und Bohnen dazu, 10 Min. einkochen.', 'Mulden drücken, Eier hineinschlagen, zugedeckt 6–8 Min. stocken lassen. Feta und Hüttenkäse darüber, mit Brot servieren.'],
  },
  {
    id: 'ofen_kabeljau', meal: 'dinner', type: 'fisch', title: 'Ofen-Fisch mit Zitronen-Kartoffeln & Erbsen', portions: 2, main: 'seelachs', time: 40,
    ing: [['seelachs', 400], ['kartoffeln', 500], ['erbsen', 200], ['cherrytomaten', 250], ['topfen', 250], ['zitrone', 1], ['dill', 1], ['senf', 1], ['olivenoel', 1]],
    prep: ['Kartoffelspalten mit Öl, Salz und Zitronenabrieb 20 Min. bei 220 °C backen.', 'Fisch würzen, mit Tomaten dazulegen und 12–14 Min. mitbacken.', 'Erbsen 3 Min. garen. Topfen mit Senf, Dill, Zitronensaft und Wasser zur Sauce rühren.'],
  },
  {
    id: 'chicoree_hack', meal: 'dinner', type: 'rind', title: 'Überbackener Chicorée mit Faschiertem', portions: 2, main: 'rind_hack', time: 35,
    ing: [['rind_hack', 500], ['chicoree', 4], ['passata', 250], ['zwiebel', 1], ['knoblauch', 1], ['mozz_gerieben', 100], ['oregano', 1], ['olivenoel', 0.5]],
    prep: ['Ofen auf 200 °C vorheizen. Chicorée halbieren, bitteren Strunk keilförmig herausschneiden, in eine Form legen.', 'Faschiertes mit Zwiebel und Knoblauch anbraten, Passata und Oregano dazu, 5 Min. köcheln.', 'Über den Chicorée geben, mit Mozzarella bestreuen und 20 Min. überbacken.'],
  },
  {
    id: 'beef_pockets', meal: 'dinner', type: 'rind', title: 'Cheesy Beef Crunch Pockets aus dem Airfryer', portions: 2, main: 'rind_hack', time: 30,
    ing: [['rind_hack', 500], ['wraps', 4], ['mozz_gerieben', 100], ['mais', 1], ['paprika_tk', 320], ['zwiebel', 1], ['paprikapulver', 1], ['kreuzkuemmel', 1]],
    prep: ['Faschiertes mit Zwiebel, Paprika und Gewürzen anbraten, Mais unterheben.', 'Füllung und Käse in die Mitte der Wraps geben, zu Päckchen falten.', 'Mit der Naht nach unten 6–8 Min. bei 200 °C im Airfryer knusprig backen.'],
  },
  {
    id: 'rote_bete_salat', meal: 'dinner', type: 'huhn', title: 'Rucola-Rote-Rüben-Salat mit Feta & Huhn', portions: 2, main: 'huhn', time: 20,
    ing: [['huhn', 300], ['rucola', 125], ['rote_bete', 250], ['feta', 100], ['apfel', 1], ['nuesse', 20], ['senf', 1], ['honig', 0.5], ['olivenoel', 1], ['balsamico', 1]],
    prep: ['Huhn würzen und 14 Min. bei 200 °C in den Airfryer.', 'Rote Rüben und Apfel würfeln, mit Rucola mischen, Feta und Nüsse darüber.', 'Dressing aus Senf, Honig, Öl und Balsamico, Huhn aufschneiden und darauflegen.'],
  },

  // ---------- Nachspeisen ----------
  {
    id: 'cheesecake', meal: 'dessert', type: 'veggie', title: 'Protein-Cheesecake mit Beeren', portions: 8, time: 70,
    ing: [['topfen', 500], ['frischkaese', 175], ['eier', 3], ['pudding', 1], ['suesse', 4], ['vanille', 1], ['zitrone', 0.5], ['beeren', 200]],
    prep: ['Ofen auf 160 °C Ober-/Unterhitze vorheizen, kleine Springform mit Backpapier auslegen.', 'Topfen, Frischkäse, Eier, Puddingpulver, Süße, Vanille und Zitronenabrieb glatt rühren.', 'In die Form füllen, ca. 50 Min. backen, im offenen Ofen auskühlen lassen.', 'Beeren kurz aufkochen und darübergeben. Mind. 4 Std. kühlen.'],
  },
  {
    id: 'brownies', meal: 'dessert', type: 'veggie', title: 'Protein-Brownies', portions: 9, time: 35,
    ing: [['mehl', 80], ['eiklar', 150], ['eier', 2], ['huettenkaese', 100], ['kakao', 4], ['ahornsirup', 1], ['apfelmus', 20], ['suesse', 3], ['backpulver', 1], ['vanille', 1]],
    prep: ['Ofen auf 175 °C vorheizen, kleine eckige Form auslegen.', 'Hüttenkäse, Eiklar, Eier, Apfelmus, Ahornsirup und Vanille pürieren.', 'Mehl, Kakao, Süße und Backpulver unterrühren.', '18–20 Min. backen (innen noch leicht feucht), auskühlen lassen, in 9 Stücke schneiden.'],
  },
  {
    id: 'apfel_griess', meal: 'dessert', type: 'veggie', title: 'Apfel-Grieß-Kuchen (leichter)', portions: 12, time: 75,
    ing: [['apfel', 6], ['zitrone', 1], ['eier', 5], ['butter', 60], ['zucker', 60], ['suesse', 3], ['topfen', 500], ['griess', 100], ['vanille', 1]],
    prep: ['Ofen auf 180 °C vorheizen, Form fetten und mit Bröseln ausstreuen.', 'Äpfel schälen, in Spalten schneiden, mit Zitronensaft beträufeln.', 'Butter mit Zucker, Süße und Eigelb cremig rühren, Topfen, Grieß, Zitronenabrieb und Vanille unterrühren. Eiklar steif schlagen und unterheben.', 'Masse in die Form, Äpfel darauf, ca. 50 Min. backen.'],
  },
  {
    id: 'schoko_mousse', meal: 'dessert', type: 'veggie', title: 'Schoko-Skyr-Mousse mit Beeren', portions: 4, time: 10,
    ing: [['skyr', 500], ['kakao', 3], ['suesse', 2], ['vanille', 0.5], ['beeren', 200]],
    prep: ['Skyr mit Kakao, Süße und Vanille cremig rühren.', 'In 4 Gläser schichten mit Beeren (aufgetaut). Hält 3 Tage im Kühlschrank.'],
  },

  // ---------- Frühstück (je 1 Portion) ----------
  {
    id: 'skyr_bowl', meal: 'breakfast', type: 'veggie', title: 'Skyr-Bowl mit Beeren & Haferflocken', portions: 1, time: 3,
    ing: [['skyr', 250], ['haferflocken', 40], ['beeren', 80], ['honig', 0.25]],
    prep: ['Skyr in eine Schüssel, Haferflocken und Beeren darüber, etwas Honig.'],
  },
  {
    id: 'baked_beans_ei', meal: 'breakfast', type: 'veggie', title: 'Baked Beans mit Rührei', portions: 1, time: 10,
    ing: [['baked_beans', 0.5], ['eier', 2], ['vk_brot', 1]],
    prep: ['Bohnen erwärmen, Eier zu Rührei braten, mit Brot servieren.'],
  },
  {
    id: 'overnight_oats', meal: 'breakfast', type: 'veggie', title: 'Protein-Overnight-Oats', portions: 1, time: 5,
    ing: [['haferflocken', 50], ['skyr', 150], ['milch', 100], ['banane', 0.5], ['zimt', 0.5]],
    prep: ['Am Vorabend alles in einem Glas verrühren, über Nacht in den Kühlschrank.'],
  },
  {
    id: 'topfenbrot_ei', meal: 'breakfast', type: 'veggie', title: 'Vollkornbrot mit Kräuter-Topfen & Ei', portions: 1, time: 10,
    ing: [['vk_brot', 2], ['topfen', 125], ['eier', 2], ['tomaten', 1], ['schnittlauch', 0.25]],
    prep: ['Eier kochen. Topfen mit Schnittlauch, Salz und Pfeffer verrühren, aufs Brot streichen, Ei und Tomate darauf.'],
  },
];

// ---------- Neue Vorschläge (Dezember 2026) ----------
RECIPES.push(
  {
    id: 'korean_beef_bowl', meal: 'lunch', type: 'rind', title: 'Korean Beef Bowl mit Reis, Edamame & Gurke', portions: 4, main: 'rind_hack', shelf: 4, time: 30,
    ing: [['rind_hack', 800], ['reis', 280], ['edamame', 200], ['gurke', 1], ['karotte', 2], ['fruehlingszwiebel', 1], ['sojasauce', 5], ['honig', 1], ['knoblauch', 3], ['ingwer', 20], ['chili', 0.5], ['reisessig', 2], ['sesam', 1], ['rapsoel', 0.5]],
    prep: ['Reis kochen, Edamame 4 Min. garen.', 'Gurke und Karotten in feine Streifen schneiden und mit Reisessig und einer Prise Salz mischen (Quick-Pickles).', 'Faschiertes im Öl kräftig krümelig anbraten, Knoblauch und Ingwer 1 Min. mitbraten.', 'Sojasauce, Honig, Chili und 4 EL Wasser dazu, 3 Min. einkochen lassen. Frühlingszwiebeln unterheben.', 'Reis, Fleisch, Edamame und Pickles getrennt nebeneinander in die Dosen, Sesam darüber.'],
    finish: 'Reis und Fleisch 2 Min. in der Mikrowelle erwärmen, Pickles kalt dazu.',
  },
  {
    id: 'burrito_bowl', meal: 'lunch', type: 'huhn', title: 'Hähnchen-Burrito-Bowl mit Limetten-Skyr', portions: 4, main: 'huhn', shelf: 4, time: 35,
    ing: [['huhn', 800, 'klein gewürfelt'], ['reis', 240], ['kidney', 1], ['mais', 1], ['paprika_tk', 320], ['rote_zwiebel', 1], ['tomaten', 3], ['limette', 2], ['skyr', 250], ['paprika_geraeuchert', 2], ['kreuzkuemmel', 2], ['knoblauchpulver', 1], ['olivenoel', 1]],
    prep: ['Reis kochen und mit dem Saft einer Limette und etwas Salz mischen.', 'Huhn klein würfeln, mit Gewürzen und Öl mischen und im Airfryer 12 Min. bei 200 °C garen (oder in der Pfanne).', 'Paprika und halbe Zwiebel in Streifen 5 Min. anbraten, Bohnen und Mais abspülen und kurz mitwärmen.', 'Salsa: Tomaten und restliche Zwiebel fein würfeln, salzen. Limetten-Skyr: Skyr mit Saft der zweiten Limette und Salz.', 'Bowls abfüllen, Salsa und Skyr in kleine Extra-Dosen.'],
    finish: 'Bowl 2 Min. erwärmen, Salsa und Limetten-Skyr kalt darauf.',
  },
  {
    id: 'lachs_teriyaki', meal: 'lunch', type: 'fisch', title: 'Ofen-Lachs Teriyaki mit Reis & Brokkoli', portions: 4, main: 'lachs', shelf: 3, time: 30,
    ing: [['lachs', 500], ['reis', 280], ['brokkoli', 800], ['edamame', 200], ['sojasauce', 4], ['honig', 1], ['reisessig', 1], ['ingwer', 15], ['knoblauch', 2], ['staerke', 0.5], ['sesam', 1], ['fruehlingszwiebel', 1]],
    prep: ['Ofen auf 200 °C vorheizen, Reis kochen.', 'Teriyaki: Sojasauce, Honig, Reisessig, Ingwer, Knoblauch und 4 EL Wasser aufkochen, mit der Stärke in etwas Wasser binden.', 'Lachs in 4 Stücke teilen, mit der Hälfte der Sauce bestreichen, TK-Brokkoli und Edamame daneben aufs Blech, 12–14 Min. backen.', 'Mit Reis abfüllen, restliche Sauce, Sesam und Frühlingszwiebeln darüber.'],
    finish: 'Nur sanft erwärmen: 1½ Min. in der Mikrowelle bei mittlerer Stufe, damit der Lachs saftig bleibt. Schmeckt auch lauwarm.',
  },
  {
    id: 'kichererbsen_curry', meal: 'lunch', type: 'veggie', title: 'Kichererbsen-Spinat-Curry mit knusprigem Tofu', portions: 4, main: 'tofu', shelf: 4, time: 35, freeze: true,
    ing: [['tofu', 400], ['kichererbsen', 2], ['spinat_tk', 250], ['tomaten_dose', 1], ['kokosmilch', 400], ['zwiebel', 1], ['knoblauch', 3], ['ingwer', 20], ['curry', 2], ['garam_masala', 1], ['staerke', 1], ['reis', 240], ['griech_joghurt', 200], ['rapsoel', 1]],
    prep: ['Reis kochen. Tofu trocken tupfen, würfeln, mit Stärke, Salz und dem Öl mischen und 15 Min. bei 200 °C im Airfryer knusprig backen.', 'Zwiebel, Knoblauch und Ingwer anschwitzen, Curry und Garam Masala kurz mitrösten.', 'Tomaten, Kokosmilch und abgespülte Kichererbsen dazu, 12 Min. köcheln, Spinat unterrühren.', 'Curry und Reis abfüllen, Tofu obenauf, Joghurt separat.'],
    finish: 'Mikrowelle 2–3 Min., Joghurt drauf. Tofu bleibt knuspriger, wenn er 3 Min. in den Airfryer kommt.',
  },
  {
    id: 'puten_kebab', meal: 'lunch', type: 'pute', title: 'Puten-Kebab-Teller mit Airfryer-Wedges', portions: 4, main: 'pute', shelf: 4, time: 40,
    ing: [['pute', 800, 'in Streifen'], ['kartoffeln', 1000], ['griech_joghurt', 150, 'Marinade'], ['gyros', 3], ['paprikapulver', 2], ['knoblauch', 3], ['tomaten', 3], ['gurke', 1], ['rote_zwiebel', 1], ['skyr', 300], ['zitrone', 1], ['petersilie', 1], ['olivenoel', 2]],
    prep: ['Pute in Streifen mit Joghurt, Gyrosgewürz, Paprikapulver, 1 Knoblauchzehe und Salz marinieren.', 'Kartoffeln in Spalten schneiden, mit 1 EL Öl und Salz mischen und portionsweise 20 Min. bei 200 °C im Airfryer backen.', 'Pute in der Pfanne scharf anbraten (8 Min.).', 'Salat aus Tomaten, Gurke, Zwiebel, Petersilie und Zitrone getrennt abfüllen. Knoblauch-Skyr aus Skyr, Knoblauch und Salz.'],
    finish: 'Fleisch und Wedges 6 Min. bei 190 °C in den Airfryer (werden wieder knusprig), Salat und Knoblauch-Skyr kalt dazu.',
  },
  {
    id: 'tempeh_gyros_bowl', meal: 'lunch', type: 'veggie', title: 'Tempeh-Gyros-Bowl mit Bulgur & Tzatziki', portions: 4, main: 'tempeh', shelf: 4, time: 35,
    ing: [['tempeh', 600], ['bulgur', 240], ['gyros', 3], ['olivenoel', 2], ['tomaten', 3], ['gurke', 1], ['rote_zwiebel', 1], ['feta', 100], ['skyr', 300], ['knoblauch', 2], ['zitrone', 1], ['oregano', 1]],
    prep: ['Bulgur mit der doppelten Menge kochendem, gesalzenem Wasser übergießen und 15 Min. zugedeckt quellen lassen, mit Zitronensaft abschmecken.', 'Tempeh in dünne Scheiben schneiden, mit Öl und Gyrosgewürz mischen und 12 Min. bei 200 °C im Airfryer knusprig backen.', 'Tzatziki: Skyr mit halber geriebener Gurke, Knoblauch und Salz.', 'Tomaten, restliche Gurke und Zwiebel würfeln, mit Oregano und Feta mischen. Alles als Bowl abfüllen, Tzatziki separat.'],
    finish: 'Kalt essen oder nur Tempeh und Bulgur 1½ Min. erwärmen, Tzatziki drüber.',
  },
  {
    id: 'pizza_wrap', meal: 'dinner', type: 'huhn', title: 'Protein-Pizza-Wraps aus dem Airfryer', portions: 2, main: 'huhn', time: 20,
    ing: [['wraps', 4], ['passata', 150], ['huhn', 250, 'oder Schinken'], ['mozz_gerieben', 120], ['paprika', 1], ['rote_zwiebel', 0.5], ['oregano', 1], ['rucola', 125]],
    prep: ['Huhn in dünne Streifen schneiden und 5 Min. anbraten (oder Schinkenwürfel nehmen).', 'Wraps mit Passata bestreichen, mit Oregano würzen, Huhn, Paprika, Zwiebel und Mozzarella belegen.', 'Einzeln 5–6 Min. bei 190 °C im Airfryer knusprig backen, mit Rucola belegen.'],
  },
  {
    id: 'airfryer_lachs', meal: 'dinner', type: 'fisch', title: 'Airfryer-Lachs mit Süßkartoffel & Kräuter-Topfen', portions: 2, main: 'lachs', time: 25,
    ing: [['lachs', 250], ['suesskartoffel', 400], ['zucchini', 1], ['topfen', 250], ['schnittlauch', 1], ['zitrone', 0.5], ['olivenoel', 1], ['paprikapulver', 1]],
    prep: ['Süßkartoffel in Spalten, mit Öl, Paprikapulver und Salz 12 Min. bei 200 °C in den Airfryer.', 'Zucchini in Scheiben und den gesalzenen Lachs dazugeben, weitere 8–10 Min. garen.', 'Topfen mit Schnittlauch, Zitrone, Salz und etwas Wasser cremig rühren.'],
  },
  {
    id: 'garnelen_nudelsalat', meal: 'dinner', type: 'fisch', title: 'Asia-Nudelsalat mit Garnelen & Edamame', portions: 2, main: 'garnelen', time: 20,
    ing: [['garnelen', 250], ['reisnudeln', 100], ['edamame', 150], ['karotte', 2], ['gurke', 0.5], ['fruehlingszwiebel', 0.5], ['erdnussmus', 20], ['sojasauce', 2], ['limette', 1], ['honig', 0.25], ['chili', 0.25], ['sesam', 1]],
    prep: ['Reisnudeln nach Packung einweichen, Edamame 3 Min. garen.', 'Garnelen 3 Min. in einer Pfanne braten.', 'Dressing: Erdnussmus, Sojasauce, Limettensaft, Honig, Chili und 3 EL warmes Wasser.', 'Karotten und Gurke in Streifen, alles mit Dressing mischen, Sesam und Frühlingszwiebeln darüber.'],
  },
  {
    id: 'protein_pancakes', meal: 'breakfast', type: 'veggie', title: 'Protein-Pancakes mit Beeren-Skyr', portions: 1, time: 15,
    ing: [['haferflocken', 40], ['eier', 2], ['skyr', 150], ['banane', 0.5], ['beeren', 80], ['backpulver', 0.25], ['zimt', 0.25]],
    prep: ['Haferflocken, Eier, 50 g Skyr, Banane, Backpulver und Zimt mixen.', 'In einer beschichteten Pfanne kleine Pancakes ausbacken.', 'Mit restlichem Skyr und Beeren servieren. Tipp: am Sonntag doppelte Menge backen, halten 3 Tage.'],
  },
  {
    id: 'nice_cream', meal: 'dessert', type: 'veggie', title: 'Beeren-Skyr-Eis (Nice Cream)', portions: 4, time: 5,
    ing: [['beeren', 400], ['skyr', 300], ['banane', 1], ['suesse', 1], ['vanille', 0.5]],
    prep: ['Gefrorene Beeren, Skyr, Banane, Süße und Vanille im Mixer cremig pürieren.', 'Sofort essen oder 30 Min. in den Tiefkühler für festeres Eis.'],
  },
  {
    id: 'apfel_topfen', meal: 'dessert', type: 'veggie', title: 'Warme Zimtäpfel mit Vanille-Topfen & Crunch', portions: 4, time: 15,
    ing: [['apfel', 3], ['topfen', 500], ['milch', 100], ['haferflocken', 40], ['nuesse', 20], ['zimt', 1], ['honig', 1], ['vanille', 1], ['suesse', 1]],
    prep: ['Äpfel würfeln und mit Zimt und 3 EL Wasser 5 Min. weich dünsten.', 'Haferflocken und gehackte Nüsse in einer Pfanne ohne Fett rösten, mit Honig karamellisieren.', 'Topfen mit Milch, Vanille und Süße cremig rühren. In Gläser schichten: Topfen, Äpfel, Crunch.'],
  },
);

// ---------- Weitere Vorschläge ----------
RECIPES.push(
  {
    id: 'gnocchi_pfanne', meal: 'lunch', type: 'huhn', title: 'Hähnchen-Gnocchi-Pfanne mit Spinat & Tomaten', portions: 4, main: 'huhn', shelf: 3, time: 30,
    ing: [['huhn', 800, 'in Würfeln'], ['gnocchi', 800], ['spinat_tk', 250], ['cherrytomaten', 500], ['frischkaese', 100], ['parmesan', 30], ['knoblauch', 3], ['zwiebel', 1], ['oregano', 1], ['olivenoel', 1]],
    prep: ['Huhn würfeln, salzen und scharf anbraten, herausnehmen.', 'Gnocchi in derselben Pfanne ohne Kochen 6–8 Min. goldbraun braten (oder 12 Min. Airfryer bei 200 °C).', 'Zwiebel, Knoblauch und halbierte Tomaten 3 Min. mitbraten, Spinat zusammenfallen lassen.', 'Frischkäse mit 100 ml Wasser einrühren, Huhn zurück, Parmesan und Oregano darüber, abfüllen.'],
    finish: 'Mit einem Schuss Wasser 2–3 Min. in der Mikrowelle erwärmen.',
  },
  {
    id: 'rindsgulasch', meal: 'lunch', type: 'rind', title: 'Rindsgulasch light mit Kartoffeln', portions: 4, main: 'rind_gulasch', shelf: 4, time: 120, freeze: true,
    ing: [['rind_gulasch', 1000, 'in Würfeln'], ['zwiebel', 4], ['paprikapulver', 4], ['paprika_geraeuchert', 1], ['tomatenmark', 40], ['knoblauch', 2], ['kreuzkuemmel', 1], ['bruehe', 2], ['kartoffeln', 1000], ['rapsoel', 1], ['skyr', 200, 'zum Servieren']],
    prep: ['Zwiebeln fein schneiden und im Öl 15 Min. goldbraun rösten.', 'Tomatenmark und Paprikapulver kurz mitrösten (nicht anbrennen lassen), Fleisch, Knoblauch, Kümmel und Brühepulver dazu, mit 600 ml Wasser aufgießen.', 'Zugedeckt ca. 90 Min. schmoren, bis das Fleisch zart ist. Läuft parallel – in der Zeit das zweite Gericht kochen.', 'Kartoffeln schälen, würfeln, 15 Min. in Salzwasser kochen. Mit Gulasch abfüllen, Skyr separat.'],
    finish: 'Mikrowelle 3 Min., Skyr-Klecks drauf. Schmeckt aufgewärmt noch besser.',
  },
  {
    id: 'pad_krapow', meal: 'lunch', type: 'huhn', title: 'Thai-Basilikum-Huhn (Pad Krapow) mit Reis', portions: 4, main: 'huhn', shelf: 4, time: 25,
    ing: [['huhn', 800, 'fein gehackt'], ['reis', 280], ['paprika_tk', 320], ['zuckerschoten', 200], ['zwiebel', 1], ['knoblauch', 4], ['chili', 1], ['sojasauce', 4], ['honig', 0.5], ['limette', 1], ['rapsoel', 1], ['eier', 4, 'Spiegelei optional']],
    prep: ['Reis kochen. Huhn sehr klein hacken (oder Hühnerfaschiertes).', 'Knoblauch und Chili im Öl kurz anbraten, Huhn dazu und 5 Min. krümelig braten.', 'Zwiebel, Paprika und Zuckerschoten 3 Min. mitbraten, mit Sojasauce, Honig und Limette abschmecken.', 'Mit Reis abfüllen. Eier hart kochen (9 Min.) und halbiert dazugeben.'],
    finish: 'Mikrowelle 2 Min. – passt auch kalt als Bowl.',
  },
  {
    id: 'feta_pasta', meal: 'lunch', type: 'huhn', title: 'Ofen-Feta-Pasta mit Hühnchen', portions: 4, main: 'huhn', shelf: 4, time: 40,
    ing: [['huhn', 600, 'in Würfeln'], ['vk_nudeln', 320], ['feta', 200], ['cherrytomaten', 750], ['knoblauch', 4], ['spinat_tk', 250], ['oregano', 1], ['chili', 0.5], ['olivenoel', 1]],
    prep: ['Ofen auf 200 °C. Tomaten und Knoblauch in eine Form, Feta in die Mitte, mit Öl, Oregano und Chili 25 Min. backen.', 'Huhn würzen und 12 Min. im Airfryer bei 200 °C garen. Nudeln kochen.', 'Feta und Tomaten zu einer Sauce zerdrücken, Spinat unterrühren, mit Nudeln und Huhn mischen, abfüllen.'],
    finish: 'Mit einem Schuss Wasser 2–3 Min. in der Mikrowelle erwärmen.',
  },
  {
    id: 'caesar_salat', meal: 'dinner', type: 'huhn', title: 'Chicken-Caesar-Salat light', portions: 2, main: 'huhn', time: 20,
    ing: [['huhn', 300], ['salat', 1], ['vk_brot', 2, 'als Croutons'], ['parmesan', 30], ['skyr', 100], ['senf', 1], ['zitrone', 0.5], ['knoblauch', 1], ['cherrytomaten', 250]],
    prep: ['Huhn würzen und 14 Min. bei 200 °C in den Airfryer, Brotwürfel die letzten 4 Min. dazu.', 'Dressing: Skyr, Senf, Zitronensaft, geriebener Knoblauch, die Hälfte vom Parmesan, Salz, Pfeffer, etwas Wasser.', 'Salat und Tomaten mit Dressing mischen, Huhn und Croutons darauf, restlichen Parmesan darüber.'],
  },
  {
    id: 'tuna_melt', meal: 'dinner', type: 'fisch', title: 'Thunfisch-Melt-Toast aus dem Airfryer', portions: 2, main: 'thunfisch', time: 15,
    ing: [['thunfisch', 2], ['vk_brot', 4], ['huettenkaese', 100], ['mozz_gerieben', 80], ['rote_zwiebel', 0.5], ['tomaten', 2], ['senf', 1], ['gurke', 0.5]],
    prep: ['Thunfisch mit Hüttenkäse, Senf, fein gehackter Zwiebel, Salz und Pfeffer mischen.', 'Auf die Brotscheiben streichen, Tomatenscheiben und Mozzarella darauf.', '5–6 Min. bei 190 °C im Airfryer überbacken, mit Gurke servieren.'],
  },
  {
    id: 'omelett', meal: 'dinner', type: 'veggie', title: 'Gemüse-Omelett mit Hüttenkäse & Feta', portions: 2, main: 'eier', time: 15,
    ing: [['eier', 6], ['huettenkaese', 200], ['paprika_tk', 160], ['spinat_tk', 125], ['cherrytomaten', 250], ['feta', 50], ['fruehlingszwiebel', 0.5], ['vk_brot', 2], ['olivenoel', 0.5]],
    prep: ['Paprika würfeln und kurz anbraten, Spinat zusammenfallen lassen.', 'Eier mit der Hälfte vom Hüttenkäse, Salz und Pfeffer verquirlen, über das Gemüse gießen und bei mittlerer Hitze zugedeckt stocken lassen.', 'Feta, Tomaten, Frühlingszwiebeln und restlichen Hüttenkäse darauf, mit Brot servieren.'],
  },
  {
    id: 'kaiserschmarrn', meal: 'dessert', type: 'veggie', title: 'Protein-Kaiserschmarrn mit Apfelmus', portions: 4, time: 20,
    ing: [['eier', 4], ['topfen', 250], ['milch', 150], ['mehl', 80], ['suesse', 1], ['vanille', 0.5], ['butter', 10], ['apfelmus', 300]],
    prep: ['Eier trennen. Eigelb mit Topfen, Milch, Mehl, Süße und Vanille glatt rühren, Eiklar steif schlagen und unterheben.', 'Butter in einer beschichteten Pfanne schmelzen, Teig hineingeben und bei mittlerer Hitze 4 Min. backen, wenden.', 'Mit zwei Gabeln zerreißen, kurz fertig braten, mit Apfelmus servieren.'],
  },
);

// ---------- Version 9: weitere Abendessen & Nachspeisen ----------
RECIPES.push(
  {
    id: 'huhn_spiesse', neu: true, meal: 'dinner', type: 'huhn', title: 'Airfryer-Hähnchenspieße mit Gemüse & Tzatziki', portions: 2, main: 'huhn', time: 25,
    ing: [['huhn', 300], ['zucchini', 1], ['paprika', 1], ['rote_zwiebel', 1], ['skyr', 200], ['gurke', 0.5], ['knoblauch', 1], ['paprikapulver', 1], ['oregano', 1], ['olivenoel', 1], ['vk_brot', 2]],
    prep: ['Huhn, Zucchini, Paprika und Zwiebel in Stücke schneiden, mit Öl, Paprikapulver, Oregano und Salz mischen und abwechselnd auf Spieße stecken.', 'Im Airfryer 14–16 Min. bei 200 °C garen, nach der Hälfte wenden.', 'Tzatziki: Skyr mit geriebener Gurke, Knoblauch und Salz verrühren. Mit Brot servieren.'],
  },
  {
    id: 'lachs_poke', neu: true, meal: 'dinner', type: 'fisch', title: 'Lachs-Poke-Bowl mit Avocado & Edamame', portions: 2, main: 'lachs', time: 25,
    ing: [['lachs', 250], ['reis', 120], ['edamame', 150], ['avocado', 0.5], ['gurke', 0.5], ['karotte', 1], ['sojasauce', 2], ['reisessig', 1], ['honig', 0.25], ['sesam', 1], ['limette', 0.5]],
    prep: ['Reis kochen, Edamame 3 Min. garen.', 'Lachs würfeln, mit 1 EL Sojasauce marinieren und 3–4 Min. in der Pfanne oder 8 Min. im Airfryer (200 °C) garen.', 'Gurke, Karotte und Avocado schneiden. Dressing aus restlicher Sojasauce, Reisessig, Honig und Limette.', 'Alles in Schüsseln anrichten, Dressing und Sesam darüber.'],
  },
  {
    id: 'burger_bowl', neu: true, meal: 'dinner', type: 'rind', title: 'Burger-Bowl mit Airfryer-Erdäpfeln', portions: 2, main: 'rind_hack', time: 30,
    ing: [['rind_hack', 400], ['kartoffeln', 400], ['salat', 0.5], ['tomaten', 2], ['gurke', 0.5], ['rote_zwiebel', 0.5], ['mozz_gerieben', 60], ['skyr', 100], ['senf', 1], ['tomatenmark', 15], ['paprikapulver', 1], ['olivenoel', 0.5]],
    prep: ['Kartoffeln in Spalten schneiden, mit wenig Öl, Paprikapulver und Salz 20 Min. bei 200 °C in den Airfryer.', 'Faschiertes salzen und pfeffern, in der Pfanne flach drücken und kräftig krümelig braten, Käse darüber schmelzen lassen.', 'Burger-Sauce: Skyr, Senf, Tomatenmark und eine Prise Salz verrühren.', 'Salat, Tomaten, Gurke und Zwiebel in Schüsseln, Fleisch und Erdäpfel darauf, Sauce darüber.'],
  },
  {
    id: 'fried_rice', neu: true, meal: 'dinner', type: 'huhn', title: 'Gebratener Reis mit Huhn, Ei & Erbsen', portions: 2, main: 'huhn', time: 20,
    ing: [['reis', 150, 'am besten vom Vortag'], ['huhn', 250, 'klein gewürfelt'], ['eier', 4], ['erbsen', 150], ['karotte', 1], ['fruehlingszwiebel', 0.5], ['knoblauch', 2], ['sojasauce', 3], ['rapsoel', 1]],
    prep: ['Reis kochen und auskühlen lassen (oder Reste vom Vortag nehmen).', 'Huhn im Öl scharf anbraten, Karottenwürfel, Knoblauch und Erbsen 3 Min. mitbraten.', 'An den Rand schieben, Eier in die Mitte schlagen und stocken lassen, dann alles mit dem Reis vermischen.', 'Mit Sojasauce abschmecken, Frühlingszwiebeln darüber.'],
  },
  {
    id: 'loaded_veggie_kartoffel', neu: true, meal: 'dinner', type: 'veggie', title: 'Ofen-Süßkartoffel mit Bohnen, Mais & Hüttenkäse', portions: 2, main: 'huettenkaese', time: 35,
    ing: [['suesskartoffel', 600], ['huettenkaese', 200], ['kidney', 1], ['mais', 1], ['skyr', 100], ['paprika_geraeuchert', 1], ['kreuzkuemmel', 1], ['fruehlingszwiebel', 0.5], ['limette', 0.5]],
    prep: ['Süßkartoffeln halbieren und 25–30 Min. bei 200 °C im Airfryer oder Ofen weich garen.', 'Bohnen und Mais abspülen, mit Gewürzen und Limettensaft kurz in der Pfanne erwärmen.', 'Süßkartoffeln aufdrücken, Bohnen-Mais-Mischung und Hüttenkäse darauf, Skyr und Frühlingszwiebeln darüber.'],
  },
  {
    id: 'puten_gurkensalat', neu: true, meal: 'dinner', type: 'pute', title: 'Putensteak mit Gurkensalat & Petersilerdäpfeln', portions: 2, main: 'pute', time: 30,
    ing: [['pute', 350], ['kartoffeln', 400], ['gurke', 1], ['skyr', 100], ['dill', 0.5], ['petersilie', 0.5], ['knoblauch', 1], ['zitrone', 0.5], ['olivenoel', 1], ['butter', 5]],
    prep: ['Kartoffeln schälen, vierteln und 18 Min. in Salzwasser kochen, mit Butter und gehackter Petersilie schwenken.', 'Gurke dünn hobeln, salzen, mit Skyr, Dill, Knoblauch und Zitrone anmachen.', 'Putensteaks salzen und pfeffern und im Öl je Seite 3–4 Min. braten, kurz rasten lassen.'],
  },
  {
    id: 'garnelen_pasta', neu: true, meal: 'dinner', type: 'fisch', title: 'Garnelen-Zucchini-Pasta mit Knoblauch & Chili', portions: 2, main: 'garnelen', time: 20,
    ing: [['garnelen', 250], ['vk_nudeln', 140], ['zucchini', 1], ['cherrytomaten', 250], ['knoblauch', 2], ['chili', 0.25], ['parmesan', 20], ['zitrone', 0.5], ['olivenoel', 1]],
    prep: ['Nudeln kochen, eine Tasse Nudelwasser aufheben.', 'Zucchini würfeln und im Öl 4 Min. braten, Knoblauch, Chili und halbierte Tomaten 2 Min. mitbraten.', 'Garnelen dazu und 3 Min. garen, Nudeln mit etwas Nudelwasser untermischen, mit Zitrone und Parmesan abschmecken.'],
  },
  {
    id: 'kichererbsen_salat', neu: true, meal: 'dinner', type: 'veggie', title: 'Kichererbsen-Salat mit Feta & Ei', portions: 2, main: 'eier', time: 15,
    ing: [['kichererbsen', 1], ['eier', 4], ['feta', 100], ['gurke', 0.5], ['tomaten', 2], ['rote_zwiebel', 0.5], ['petersilie', 0.5], ['zitrone', 0.5], ['olivenoel', 1], ['vk_brot', 2]],
    prep: ['Eier 9 Min. hart kochen, abschrecken.', 'Kichererbsen abspülen, Gurke, Tomaten und Zwiebel würfeln, Petersilie hacken.', 'Alles mit Zitronensaft, Öl, Salz und Pfeffer mischen, Feta darüberbröseln, Eier halbiert darauf. Mit Brot servieren.'],
  },
  {
    id: 'protein_tiramisu', neu: true, meal: 'dessert', type: 'veggie', title: 'Protein-Tiramisu im Glas', portions: 4, time: 15,
    ing: [['skyr', 250], ['topfen', 250], ['biskotten', 60], ['kakao', 1], ['suesse', 2], ['vanille', 1]],
    prep: ['Skyr, Topfen, Süße und Vanille cremig rühren.', 'Biskotten kurz in starken, kalten Kaffee tauchen und in 4 Gläser legen.', 'Creme darauf, nochmals Biskotten und Creme schichten, mit Kakao bestäuben. Mind. 2 Std. kühlen – hält 2–3 Tage.'],
  },
  {
    id: 'bananenbrot', neu: true, meal: 'dessert', type: 'veggie', title: 'Protein-Bananenbrot (10 Scheiben)', portions: 10, time: 60,
    ing: [['banane', 3], ['haferflocken', 150], ['eier', 2], ['skyr', 150], ['nuesse', 30], ['backpulver', 2], ['zimt', 1], ['vanille', 0.5]],
    prep: ['Ofen auf 175 °C vorheizen, kleine Kastenform mit Backpapier auslegen.', 'Haferflocken fein mixen. Bananen zerdrücken, mit Eiern und Skyr verrühren.', 'Haferflocken, Backpulver, Zimt, Vanille und gehackte Nüsse unterheben.', 'Ca. 45 Min. backen (Stäbchenprobe), auskühlen lassen, in 10 Scheiben schneiden.'],
  },
  {
    id: 'schoko_muffins', neu: true, meal: 'dessert', type: 'veggie', title: 'Schoko-Protein-Muffins (8 Stück)', portions: 8, time: 30,
    ing: [['haferflocken', 100], ['eier', 2], ['skyr', 150], ['banane', 1], ['kakao', 3], ['backpulver', 1], ['suesse', 2]],
    prep: ['Ofen auf 180 °C vorheizen, Muffinform mit Papierförmchen auslegen.', 'Alles im Mixer zu einem glatten Teig pürieren.', 'In 8 Förmchen füllen und 18–20 Min. backen (oder 12 Min. bei 160 °C im Airfryer).'],
  },
  {
    id: 'topfen_palatschinken', neu: true, meal: 'dessert', type: 'veggie', title: 'Topfen-Palatschinken mit Beeren', portions: 4, time: 30,
    ing: [['eier', 3], ['mehl', 60], ['milch', 200], ['topfen', 250], ['beeren', 150], ['suesse', 2], ['vanille', 0.5], ['zitrone', 0.25], ['rapsoel', 0.5]],
    prep: ['Eier, Mehl, Milch und eine Prise Salz zu einem dünnen Teig verrühren, 10 Min. rasten lassen.', 'In einer beschichteten Pfanne mit ganz wenig Öl 4 dünne Palatschinken backen.', 'Topfen mit Süße, Vanille und Zitronenabrieb verrühren, aufstreichen, einrollen. Beeren (aufgetaut, kurz erwärmt) darüber.'],
  },
  {
    id: 'airfryer_aepfel', neu: true, meal: 'dessert', type: 'veggie', title: 'Zimt-Äpfel aus dem Airfryer mit Vanille-Skyr', portions: 4, time: 20,
    ing: [['apfel', 4], ['haferflocken', 40], ['nuesse', 20], ['honig', 1], ['zimt', 1], ['skyr', 300], ['vanille', 0.5], ['suesse', 1]],
    prep: ['Äpfel halbieren und das Kerngehäuse auslösen.', 'Haferflocken, gehackte Nüsse, Honig und Zimt mischen und in die Apfelhälften füllen.', '12–14 Min. bei 180 °C im Airfryer backen. Mit Vanille-Skyr (Skyr, Vanille, Süße) servieren.'],
  },
  {
    id: 'schoko_nicecream', neu: true, meal: 'dessert', type: 'veggie', title: 'Schoko-Bananen-Eis (Nice Cream)', portions: 3, time: 5,
    ing: [['banane', 3, 'in Scheiben eingefroren'], ['skyr', 200], ['kakao', 2], ['suesse', 0.5]],
    prep: ['Bananen am Vortag in Scheiben schneiden und einfrieren.', 'Gefrorene Bananen, Skyr, Kakao und Süße im Mixer cremig pürieren, sofort essen.'],
  },
);

// ---------- Abläufe: „Zuerst starten“ (läuft nebenbei) + Arbeitsschritte der Reihe nach ----------
const REIS = 'Reis aufsetzen: 1 Teil Reis, 2 Teile Salzwasser, aufkochen, dann zugedeckt ca. 15 Min. leise garen, Herd aus und ziehen lassen.';
const NUDELWASSER = 'Großen Topf mit Salzwasser für die Nudeln aufsetzen (Deckel drauf, dann kocht es schneller).';
const FLOW = {
  chili: { go: [[15, REIS]], prep: ['Zwiebeln und Knoblauch hacken, Paprika bereitlegen, Bohnen und Mais abspülen.', 'Öl im großen Topf erhitzen, Faschiertes krümelig anbraten. Zwiebel, Knoblauch und Paprika 3 Min. mitbraten, Tomatenmark und Gewürze kurz mitrösten.', 'Tomaten, Linsen, Brühepulver und 400 ml Wasser dazu, zugedeckt 20 Min. köcheln, bis die Linsen zerfallen.', 'Bohnen und Mais unterrühren, 5 Min. ziehen lassen, abschmecken.', 'Chili und Reis abfüllen, Skyr in kleine Dosen.'] },
  tuerkische_pasta: { go: [[10, NUDELWASSER]], prep: ['Zwiebeln hacken, Faschiertes mit Zwiebeln, Paprikapulver, Curry und Zwiebelpulver kräftig anbraten, Tomatenmark kurz mitrösten, halbierte Cherrytomaten 2 Min. mitbraten.', 'Sobald das Wasser kocht: Nudeln bissfest kochen und abgießen.', 'Joghurt mit 1 geriebenen Knoblauchzehe und Salz verrühren und in kleine Dosen füllen.', 'Restlichen Knoblauch und Chili kurz in Öl erhitzen und über das Fleisch geben. Mit den Nudeln mischen, Petersilie darüber, abfüllen.'] },
  butter_chicken: { go: [[15, REIS]], prep: ['Hühnerbrust würfeln, mit Joghurt, 1 TL Garam Masala, Paprikapulver und Salz marinieren.', 'Hüttenkäse mit 100 ml Wasser glatt pürieren.', 'Butter erhitzen, Zwiebel, Knoblauch und Ingwer anschwitzen, Gewürze kurz mitrösten, Passata dazu und 10 Min. köcheln.', 'Währenddessen das Huhn in einer zweiten Pfanne scharf anbraten, in die Sauce geben, 5 Min. ziehen lassen.', 'Vom Herd nehmen, Hüttenkäse-Creme und Spinat unterrühren, mit Reis abfüllen.'] },
  gyros_pfanne: { go: [], prep: ['Fleisch in Streifen schneiden und mit Gyrosgewürz, Oregano und 1 TL Öl mischen.', 'In einer großen Pfanne scharf anbraten, herausnehmen. Zwiebeln, Paprika und Knoblauch anbraten.', 'Reis, Brühepulver und ca. 700 ml Wasser dazu, zugedeckt 15 Min. garen (bei Bedarf Wasser nachgießen).', 'Währenddessen Tzatziki: Joghurt mit geriebener Gurke, Knoblauch und Salz verrühren, in kleine Dosen füllen.', 'Fleisch und Sauerrahm unterrühren, Käse darüber schmelzen lassen, abfüllen.'] },
  orange_chicken: { go: [[15, REIS]], prep: ['Huhn würfeln, mit 2 EL Sojasauce und 2 EL Stärke mischen und im Airfryer bei 200 °C 10–12 Min. knusprig garen.', 'Währenddessen Sauce: Orangensaft, restliche Sojasauce, Reisessig, Honig, Knoblauch, Ingwer und Chili aufkochen, mit 1 EL Stärke in etwas Wasser binden.', 'TK-Brokkoli 4–5 Min. dämpfen.', 'Huhn in der Sauce schwenken, mit Reis und Brokkoli abfüllen, Sesam und Frühlingszwiebeln darüber.'] },
  protein_lasagne: { go: [[15, 'Ofen auf 180 °C Umluft vorheizen.']], prep: ['Karotten, Zucchini, Zwiebel und Knoblauch fein würfeln.', 'Faschiertes anbraten, Gemüse 5 Min. mitbraten, Tomatenmark, Passata, Brühepulver, 200 ml Wasser und Oregano dazu, 10 Min. köcheln.', 'Währenddessen „Béchamel“: Joghurt, Frischkäse, die Hälfte vom Parmesan, Salz, Pfeffer und Muskat verrühren.', 'In der Auflaufform schichten: Sauce – Blätter – Sauce – Joghurtcreme, mehrmals wiederholen. Mozzarella und restlichen Parmesan darüber.', 'In den Ofen: 35–40 Min. backen – in der Zeit das andere Gericht kochen.', '10 Min. rasten lassen, in Stücke schneiden und abfüllen.'] },
  huhn_curry: { go: [[15, REIS]], prep: ['Gemüse klein schneiden.', 'Huhn im Öl anbraten, herausnehmen. Knoblauch, Ingwer und Curry kurz anrösten.', 'Karotten und Brokkoli 3 Min. anbraten, Kokosmilch und 150 ml Wasser dazu, 8 Min. köcheln. Zucchini und Paprika 3 Min. mitgaren.', 'Huhn zurück in die Sauce, mit Limette und Salz abschmecken, mit Reis abfüllen, Sesam darüber.'] },
  tempeh_erdnuss: { go: [[15, REIS], [12, 'Tempeh würfeln, mit 1 EL Sojasauce und dem Öl mischen und im Airfryer 12 Min. bei 200 °C knusprig backen.']], prep: ['TK-Brokkoli und Edamame zusammen 5 Min. dämpfen.', 'Sauce: Erdnussmus, restliche Sojasauce, Zitronensaft, Ingwer, Knoblauch und ca. 8 EL warmes Wasser glatt rühren, in kleine Dosen füllen.', 'Reis, Tempeh, Brokkoli und Edamame abfüllen, Sesam darüber.'] },
  loaded_sweet_potato: { go: [[35, 'Ofen auf 200 °C. Süßkartoffeln waschen, längs halbieren, mit etwas Öl einreiben und ca. 35 Min. weich backen.']], prep: ['Faschiertes mit Zwiebel und Knoblauch anbraten, Tomatenmark und Gewürze mitrösten, Spinat zusammenfallen lassen.', 'Schnittlauch-Skyr anrühren und in kleine Dosen füllen.', 'Wenn die Süßkartoffeln weich sind: aufdrücken, Fülle darauf, Mozzarella darüber und 5 Min. überbacken, abfüllen.'] },
  huhn_wraps: { go: [[15, REIS]], prep: ['Huhn klein würfeln und mit den Gewürzen anbraten.', 'Tomaten, Passata, Knoblauch und Honig dazu, 8 Min. einkochen lassen.', 'Reis und Hüttenkäse unterrühren, Füllung abfüllen. Wraps und Mozzarella separat lassen.'] },
  lachsnudeln: { go: [[10, NUDELWASSER]], prep: ['Lachs würfeln, 3–4 Min. anbraten, herausnehmen.', 'Sobald das Wasser kocht: Linsennudeln bissfest kochen, in den letzten 2 Min. Erbsen mitkochen, 250 ml Nudelwasser aufheben.', 'Zwiebel, Knoblauch und Tomaten anbraten, Spinat zusammenfallen lassen, vom Herd nehmen.', 'Skyr, Frischkäse, Parmesan und Zitronenabrieb mit 100 ml heißem Nudelwasser glatt rühren, mit Nudeln unterheben, Lachs vorsichtig dazugeben, Dill und Zitronensaft.'] },
  pute_paprika: { go: [[10, NUDELWASSER]], prep: ['Pute würzen und scharf anbraten, herausnehmen.', 'Sobald das Wasser kocht: Nudeln bissfest kochen, eine Tasse Nudelwasser aufheben.', 'Paprika, Zucchini, Zwiebel und Knoblauch 5 Min. braten, mit 150 ml Wasser und Brühepulver ablöschen.', 'Vom Herd nehmen, Skyr, Senf und Parmesan mit etwas Nudelwasser glatt rühren und unterrühren. Fleisch und Nudeln untermischen, Petersilie darüber.'] },
  haehnchen_bowl: { go: [[25, 'Ofen auf 220 °C Umluft. Süßkartoffel würfeln, Zucchini und rote Zwiebel schneiden, Kichererbsen abspülen, alles mit Öl und Salz aufs Blech – sobald der Ofen heiß ist 22 Min. rösten.'], [15, 'Quinoa gründlich abspülen und mit der doppelten Menge Salzwasser 15 Min. kochen, dann 5 Min. quellen lassen.']], prep: ['Hühnerbrust in Streifen schneiden, mit Joghurt, Paprikapulver, 1 Knoblauchzehe, Zitronensaft und Salz marinieren und ROH in eigene Schalen füllen (Gramm siehe Abfüllen).', 'Kräuter-Topfen: Topfen mit Schnittlauch, Knoblauch, Zitrone, Salz und etwas Wasser cremig rühren, in kleine Dosen.', 'Quinoa und Ofengemüse als Bowl-Basis abfüllen.'] },
  backfisch_bowl: { go: [[15, REIS]], prep: ['Edamame 4 Min. garen.', 'Gurke und Karotten in feine Streifen schneiden, mit Reisessig und einer Prise Salz mischen.', 'Dill-Skyr: Skyr mit gehacktem Dill, Zitronensaft und Salz verrühren, in kleine Dosen.', 'Reis, Edamame und Gemüse als Bowl abfüllen. Backfisch bleibt im Tiefkühler.'] },
  linsen_bolognese: { go: [], prep: ['Tofu trocken tupfen, fein zerbröseln und im Öl goldbraun anbraten.', 'Zwiebel, Karotten und Knoblauch fein würfeln und mitbraten, Tomatenmark kurz mitrösten.', 'Linsen, Passata, Tomaten, Brühepulver, Oregano und 400 ml Wasser dazu, 20 Min. köcheln.', 'Gleich jetzt Nudelwasser aufsetzen, Nudeln kochen, sobald es kocht.', 'Nudeln mit Sauce abfüllen, Parmesan separat.'] },
  stir_fry: { go: [[15, REIS]], prep: ['Gemüse in Streifen schneiden, TK-Brokkoli bereitlegen.', 'Huhn mit 1 EL Sojasauce und der Stärke mischen und im Wok scharf anbraten, herausnehmen.', 'Gemüse 4–5 Min. pfannenrühren (Brokkoli zuerst).', 'Sauce aus restlicher Sojasauce, Erdnussmus, Honig, Knoblauch, Ingwer und 6 EL Wasser dazu, Huhn zurück, kurz einkochen. Mit Reis abfüllen.'] },
  gefuellte_paprika: { go: [[15, REIS + ' Danach etwas abkühlen lassen.'], [15, 'Ofen auf 190 °C Umluft vorheizen.']], prep: ['Faschiertes mit dem Reis, Ei, gehackter Zwiebel, Knoblauch, Paprikapulver, Salz und Pfeffer verkneten.', 'Paprika köpfen, entkernen, füllen und in eine Form stellen. Passata mit Tomatenmark, Brühepulver und 200 ml Wasser verrühren und angießen.', 'In den Ofen: zugedeckt 35 Min., dann mit Mozzarella offen 10 Min. backen – in der Zeit das andere Gericht kochen.', 'Je 2 Paprika mit Sauce abfüllen.'] },
  kohlrabi_auflauf: { go: [[15, 'Ofen auf 190 °C vorheizen.']], prep: ['Kohlrabi und Kartoffeln schälen, in dünne Scheiben schneiden.', 'Faschiertes mit Knoblauch anbraten, Tomatenmark mitrösten, salzen und pfeffern.', 'Frischkäse mit Milch, Salz, Pfeffer und Muskat glatt rühren.', 'Form schichten: Kartoffeln/Kohlrabi – Fleisch – Creme, wiederholen, Mozzarella darüber.', 'In den Ofen: abgedeckt 30 Min., offen 15 Min. – in der Zeit das andere Gericht kochen. Dann abfüllen.'] },
  korean_beef_bowl: { go: [[15, REIS]], prep: ['Edamame 4 Min. garen.', 'Gurke und Karotten in feine Streifen schneiden und mit Reisessig und einer Prise Salz mischen.', 'Faschiertes im Öl kräftig krümelig anbraten, Knoblauch und Ingwer 1 Min. mitbraten.', 'Sojasauce, Honig, Chili und 4 EL Wasser dazu, 3 Min. einkochen lassen, Frühlingszwiebeln unterheben.', 'Reis, Fleisch, Edamame und Pickles nebeneinander in die Dosen, Sesam darüber.'] },
  burrito_bowl: { go: [[15, REIS], [12, 'Huhn klein würfeln, mit Gewürzen und Öl mischen und im Airfryer 12 Min. bei 200 °C garen.']], prep: ['Paprika und halbe Zwiebel in Streifen 5 Min. anbraten, Bohnen und Mais abspülen und kurz mitwärmen.', 'Salsa: Tomaten und restliche Zwiebel fein würfeln, salzen. Limetten-Skyr: Skyr mit Saft einer Limette und Salz – beides in kleine Dosen.', 'Reis mit dem Saft der zweiten Limette mischen, Bowls abfüllen.'] },
  lachs_teriyaki: { go: [[15, REIS], [15, 'Ofen auf 200 °C vorheizen.']], prep: ['Teriyaki: Sojasauce, Honig, Reisessig, Ingwer, Knoblauch und 4 EL Wasser aufkochen, mit der Stärke in etwas Wasser binden.', 'Lachs in Stücke teilen, mit der Hälfte der Sauce bestreichen, TK-Brokkoli und Edamame daneben aufs Blech, 12–14 Min. backen.', 'Mit Reis abfüllen, restliche Sauce, Sesam und Frühlingszwiebeln darüber.'] },
  kichererbsen_curry: { go: [[15, REIS], [15, 'Tofu trocken tupfen, würfeln, mit Stärke, Salz und dem Öl mischen und 15 Min. bei 200 °C im Airfryer knusprig backen.']], prep: ['Zwiebel, Knoblauch und Ingwer anschwitzen, Curry und Garam Masala kurz mitrösten.', 'Tomaten, Kokosmilch und abgespülte Kichererbsen dazu, 12 Min. köcheln, Spinat unterrühren.', 'Curry und Reis abfüllen, Tofu obenauf, Joghurt in kleine Dosen.'] },
  puten_kebab: { go: [[20, 'Kartoffeln in Spalten schneiden, mit 1 EL Öl und Salz mischen und portionsweise 20 Min. bei 200 °C im Airfryer backen.']], prep: ['Pute in Streifen mit Joghurt, Gyrosgewürz, Paprikapulver, 1 Knoblauchzehe und Salz marinieren.', 'Pute in der Pfanne scharf anbraten (8 Min.).', 'Salat aus Tomaten, Gurke, Zwiebel, Petersilie und Zitrone in eigene Dosen. Knoblauch-Skyr aus Skyr, Knoblauch und Salz.', 'Fleisch und Wedges abfüllen.'] },
  tempeh_gyros_bowl: { go: [[15, 'Bulgur mit der doppelten Menge kochendem, gesalzenem Wasser übergießen und 15 Min. zugedeckt quellen lassen.'], [12, 'Tempeh in dünne Scheiben schneiden, mit Öl und Gyrosgewürz mischen und 12 Min. bei 200 °C im Airfryer knusprig backen.']], prep: ['Tzatziki: Skyr mit halber geriebener Gurke, Knoblauch und Salz, in kleine Dosen.', 'Tomaten, restliche Gurke und Zwiebel würfeln, mit Oregano und Feta mischen.', 'Bulgur mit Zitronensaft abschmecken, alles als Bowl abfüllen.'] },
  gnocchi_pfanne: { go: [], prep: ['Huhn würfeln, salzen und scharf anbraten, herausnehmen.', 'Gnocchi in derselben Pfanne ohne Kochen 6–8 Min. goldbraun braten (oder 12 Min. Airfryer bei 200 °C).', 'Zwiebel, Knoblauch und halbierte Tomaten 3 Min. mitbraten, Spinat zusammenfallen lassen.', 'Frischkäse mit 100 ml Wasser einrühren, Huhn zurück, Parmesan und Oregano darüber, abfüllen.'] },
  rindsgulasch: { go: [[110, 'Zuerst das Gulasch: Zwiebeln fein schneiden und im Öl 15 Min. goldbraun rösten, Tomatenmark und Paprikapulver kurz mitrösten, Fleisch, Knoblauch, Kümmel und Brühepulver dazu, mit 600 ml Wasser aufgießen und zugedeckt ca. 90 Min. schmoren.']], prep: ['Während das Gulasch schmort: das andere Gericht kochen.', '20 Min. vor Schluss: Kartoffeln schälen, würfeln, 15 Min. in Salzwasser kochen.', 'Gulasch und Kartoffeln abfüllen, Skyr in kleine Dosen.'] },
  pad_krapow: { go: [[15, REIS], [10, 'Eier in kochendes Wasser legen, 9 Min. hart kochen, abschrecken.']], prep: ['Huhn sehr klein hacken (oder Hühnerfaschiertes).', 'Knoblauch und Chili im Öl kurz anbraten, Huhn dazu und 5 Min. krümelig braten.', 'Zwiebel, Paprika und Zuckerschoten 3 Min. mitbraten, mit Sojasauce, Honig und Limette abschmecken.', 'Mit Reis abfüllen, Eier halbiert dazu.'] },
  feta_pasta: { go: [[25, 'Ofen auf 200 °C. Tomaten und Knoblauch in eine Form, Feta in die Mitte, mit Öl, Oregano und Chili 25 Min. backen.'], [12, 'Huhn würzen und 12 Min. im Airfryer bei 200 °C garen.'], [10, NUDELWASSER]], prep: ['Sobald das Wasser kocht: Nudeln bissfest kochen und abgießen.', 'Feta und Tomaten zu einer Sauce zerdrücken, Spinat unterrühren, mit Nudeln und Huhn mischen, abfüllen.'] },
};
for (const r of RECIPES) if (FLOW[r.id]) { r.go = FLOW[r.id].go; r.prep = FLOW[r.id].prep; }

// Extra-Schalen beim Abfüllen (nicht in die Hauptdose)
// kind: side = kleine Extra-Dose (Dip, Topping), raw = roh vorbereitet (am Tag frisch garen), frozen = bleibt in der TK-Packung
const PARTS = {
  chili: [{ label: 'Skyr-Topping', ings: ['skyr'], kind: 'side' }],
  tuerkische_pasta: [{ label: 'Knoblauch-Joghurt', ings: ['griech_joghurt'], kind: 'side' }],
  gyros_pfanne: [{ label: 'Tzatziki', ings: ['griech_joghurt', 'gurke'], kind: 'side' }],
  loaded_sweet_potato: [{ label: 'Schnittlauch-Skyr', ings: ['skyr'], kind: 'side' }],
  huhn_wraps: [{ label: 'Wraps & Mozzarella (zum Einrollen am Tag)', ings: ['wraps', 'mozz_gerieben'], kind: 'side' }],
  haehnchen_bowl: [
    { label: 'Huhn roh, mariniert (Airfryer am Tag)', ings: ['huhn', 'griech_joghurt'], kind: 'raw' },
    { label: 'Kräuter-Topfen', ings: ['topfen'], kind: 'side' },
  ],
  backfisch_bowl: [
    { label: 'Backfisch', ings: ['backfisch'], kind: 'frozen' },
    { label: 'Dill-Skyr', ings: ['skyr'], kind: 'side' },
  ],
  linsen_bolognese: [{ label: 'Parmesan', ings: ['parmesan'], kind: 'side' }],
  burrito_bowl: [{ label: 'Salsa & Limetten-Skyr', ings: ['tomaten', 'skyr'], kind: 'side' }],
  kichererbsen_curry: [{ label: 'Joghurt', ings: ['griech_joghurt'], kind: 'side' }],
  puten_kebab: [
    { label: 'Salat (Tomate, Gurke, Zwiebel)', ings: ['tomaten', 'gurke', 'rote_zwiebel'], kind: 'side' },
    { label: 'Knoblauch-Skyr', ings: ['skyr'], kind: 'side' },
  ],
  tempeh_gyros_bowl: [{ label: 'Tzatziki', ings: ['skyr'], kind: 'side' }],
  rindsgulasch: [{ label: 'Skyr', ings: ['skyr'], kind: 'side' }],
  tempeh_erdnuss: [{ label: 'Erdnusssauce', ings: ['erdnussmus', 'sojasauce'], kind: 'side' }],
};
for (const r of RECIPES) r.parts = PARTS[r.id] || [];

// Wo es das am ehesten gibt (Richtwert – Sortimente wechseln). Alles andere: Hofer.
export const SHOP = {
  skyr: 'Spar · 1-kg-Kübel',
  tempeh: 'Spar oder dm',
  tofu: 'Hofer oder Spar',
  spinat_tk: 'Hofer',
  paprika_tk: 'Hofer oder Spar',
  edamame: 'Spar oder Asia-Shop',
  lachs_sushi: 'Spar · Fischtheke oder Fischhändler',
  reisnudeln: 'Spar oder Asia-Shop',
  reisessig: 'Spar oder Asia-Shop',
  garam_masala: 'Spar',
  erdnussmus: 'dm oder Spar',
  eiklar: 'Spar',
  suesse: 'dm',
  linsennudeln: 'dm oder Spar',
  quinoa: 'Hofer oder dm',
  bulgur: 'Spar',
  biskotten: 'Hofer oder Spar',
  kokosmilch: 'Hofer oder Spar',
  chicoree: 'Hofer oder Spar',
  hummus: 'Hofer oder Spar',
  pudding: 'Hofer oder Spar',
};
export const shopOf = id => SHOP[id] || 'Hofer';

export const TYPE_LABEL = { huhn: 'Huhn', pute: 'Pute', rind: 'Rind', fisch: 'Fisch', veggie: 'Vegetarisch' };
export const MEAL_LABEL = { lunch: 'Mittag (Meal Prep)', dinner: 'Abendessen', dessert: 'Nachspeise', breakfast: 'Frühstück' };
