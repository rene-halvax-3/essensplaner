# Essensplaner – Versionsverlauf

Jede Version wird als komplettes Paket geliefert (`Essensplaner-App-komplett-vX.zip`).
Einspielen: ZIP entpacken → darin den Ordner **„Essensplaner-App-komplett“** (ohne Versionsnummer) auf die Startseite des GitHub-Repositorys ziehen → „Commit changes“ (Text z. B. „Version 6“).
Datenbank-Updates (SQL) stehen bei der jeweiligen Version und müssen **nur einmal** im Supabase SQL Editor ausgeführt werden.

App-Adresse: https://rene-halvax-3.github.io/essensplaner/Essensplaner-App-komplett/Essensplaner-App/

---

## Version 9 – 12.12.2026
- **8 neue Abendessen:** Airfryer-Hähnchenspieße mit Tzatziki, Lachs-Poke-Bowl, Burger-Bowl mit Airfryer-Erdäpfeln, Gebratener Reis mit Huhn & Ei, Ofen-Süßkartoffel mit Bohnen & Hüttenkäse, Putensteak mit Gurkensalat, Garnelen-Zucchini-Pasta, Kichererbsen-Salat mit Feta & Ei
- **6 neue Nachspeisen:** Protein-Tiramisu im Glas, Protein-Bananenbrot, Schoko-Protein-Muffins, Topfen-Palatschinken mit Beeren, Zimt-Äpfel aus dem Airfryer, Schoko-Bananen-Eis
- „Neu“-Markierung nur noch bei diesen Gerichten
- Stand: 76 Rezepte (28 Meal Prep, 30 Abendessen, 13 Nachspeisen, 5 Frühstück) – alle mit Zutaten und Schritt-für-Schritt-Anleitung im Reiter „Rezepte“
- **Datenbank:** keine Änderung (setzt Update 2 aus Version 4 voraus)

## Version 8 – 12.12.2026
- **Tiefkühlware**, wo sie die Qualität nicht verschlechtert: Blattspinat (TK, portioniert) in allen gekochten Gerichten, Paprikastreifen (TK) in Pfannen, Currys und Chili. Frische Paprika bleibt bei gefüllten Paprika, Salaten und Gemüsesticks
- Genauere Produktangaben im Namen (z. B. „Frischkäse light (ca. 15 % Fett)“, „Kokosmilch light (ca. 7 % Fett)“, „Milch (1,5 %)“)
- **Unser Produkt festlegen:** In der Einkaufsliste bei jeder Zutat auf 🏷 tippen, die Packung im Regal scannen (oder suchen/von Hand eintragen). Ab dann steht das konkrete Produkt mit Marke bei dieser Zutat in jeder Einkaufsliste
- **Datenbank:** keine Änderung (setzt Update 2 aus Version 4 voraus)

## Version 7 – 12.12.2026
- Grammangaben überall, wo es geht: Gemüse und Obst in Stück zeigen zusätzlich das Gewicht, z. B. „2 Stk (ca. 500 g)“ – in der Einkaufsliste, im Kochplan und in den Rezepten
- Brokkoli wird als **TK-Brokkoli in Gramm** geführt (Packung 450 g), Rezeptschritte angepasst
- **Datenbank:** keine Änderung (setzt Update 2 aus Version 4 voraus)

## Version 6 – 12.12.2026
- Einkaufsliste in **vier feste Teile** aufgeteilt: 🍱 Meal Prep (Sonntag), 🍽 Abendessen, 🥣 Frühstück, 🍰 Nachspeise – dazu ✏️ Eigene
- Oben umschaltbar, in „Alle“ trägt jeder Eintrag ein Etikett, wofür er ist
- Bei jedem Eintrag steht weiterhin das konkrete Gericht („für Chili, Burrito-Bowl“)
- Frühstück lässt sich im Wochenplan weiterhin ganz aus dem Einkauf nehmen
- **Datenbank:** keine Änderung (setzt Update 2 aus Version 4 voraus)

## Version 5 – 12.12.2026
- Einkaufsliste nach Geschäft gruppiert (Hofer, Spar, dm …), Umschalter „Nach Regal“
- Hinweis bei Zutaten, die es eher woanders gibt (z. B. Skyr-Kübel bei Spar, Tempeh bei Spar oder dm)
- Lebensmittel ohne Barcode eintippen: eingebaute Liste mit rund 80 typischen Lebensmitteln (Gebäck wie Laugenstriezel, Obst, Snacks, Getränke, Unterwegs-Essen)
- Bei leerer Suche: direkt „selbst anlegen“ oder „nur kcal eintragen“
- Versionsnummer in der App (Reiter „Ziele“, ganz unten)
- **Datenbank:** keine Änderung (setzt Update 2 aus Version 4 voraus)

## Version 4 – 12.12.2026
- Neuer Reiter **Tagebuch**: Frühstück, Mittag, Abend, Snacks mit Kalorien, Eiweiß, KH und Fett gegen das Tagesziel
- Barcode-Scanner (iPhone-Kamera), Online-Suche über Open Food Facts, eigene Lebensmittel, „Zuletzt gegessen“
- „✓ Gegessen“-Knöpfe in „Heute“ für Meal-Prep-Dose, Abendessen, Frühstück und Nachspeise
- Gewicht eintragen mit Verlaufskurve, Ziele per Knopfdruck neu berechnen
- „Mag ich nicht“ je Person (bei Nadine: Champignons) – Vorschläge lassen solche Gerichte weg
- 8 weitere Rezepte (Gnocchi-Pfanne, Rindsgulasch light, Thai-Basilikum-Huhn, Ofen-Feta-Pasta, Caesar-Salat, Tuna-Melt, Omelett, Protein-Kaiserschmarrn)
- **Datenbank:** `supabase/update-2-tracking.sql` einmal ausführen

## Version 3 – 12.12.2026
- Einkaufsliste getrennt in „Meal Prep“ und „Alltag“ (Abend, Frühstück, Nachspeise) plus „Eigene“
- Bei jedem Eintrag steht, wofür er gebraucht wird
- Gewürze/Öl eingeklappt unter „Vorrat prüfen“
- Schalter „Frühstück mit einkaufen“ und „auch fürs Wochenende“
- 12 neue Rezepte (u. a. Korean Beef Bowl, Burrito-Bowl, Lachs Teriyaki, Kichererbsen-Curry, Puten-Kebab, Tempeh-Gyros-Bowl, Protein-Pancakes, Nice Cream)

## Version 2 – 12.12.2026
- Supabase-Zugang eingetragen, App online auf GitHub Pages
- App-Symbol für den iPhone-Home-Bildschirm

## Version 1 – 12.12.2026
- Erste Version: Heute, Wochenplan (2 Meal-Prep-Gerichte, Abendessen, Frühstück, Nachspeise), Sonntags-Kochplan mit Abfüllen nach Gewicht, gemeinsame Einkaufsliste nach Packungsgrößen, Rezeptbuch mit Bewertungen, Kalorienziele je Person
- **Datenbank:** `supabase/schema.sql` (bereits ausgeführt)
