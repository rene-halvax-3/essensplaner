# Essensplaner – Versionsverlauf

Jede Version wird als komplettes Paket geliefert – Dateiname immer gleich: `Essensplaner-App-komplett.zip` (die Versionsnummer steht hier und in der App unter „Ziele“).
Einspielen: alte ZIP/Ordner im Download-Ordner löschen → ZIP entpacken → den Ordner **„Essensplaner-App-komplett“** auf die Startseite des GitHub-Repositorys ziehen → „Commit changes“ (Text z. B. „Version 6“).
Datenbank-Updates (SQL) stehen bei der jeweiligen Version und müssen **nur einmal** im Supabase SQL Editor ausgeführt werden.

App-Adresse: https://rene-halvax-3.github.io/essensplaner/Essensplaner-App-komplett/Essensplaner-App/

---

## Version 21 – 15.12.2026
- **Stück statt Gramm:** Beim Eintragen gibt es Einheiten, z. B. Eier in S/M/L/XL, Banane und Apfel klein/mittel/groß, Scheibe Brot/Toast/Käse, Semmel, Stück laut Packung. Dann einfach „5“ eingeben – die Gramm rechnet die App
- **Einträge ändern:** Im Tagebuch einen Eintrag antippen → Menge (Gramm) oder Mahlzeit ändern, oder löschen
- **Eigene Gerichte:** Unter „📖 Gerichte“ → „＋ Eigenes Gericht anlegen“ (Name, Zutaten suchen/scannen, Portionen). Oder im Tagebuch bei einer Mahlzeit „💾 Als Gericht speichern“ – z. B. Nadines Frühstück einmal anlegen, danach mit einem Tipp eintragen. Gerichte lassen sich bearbeiten (✏️) und löschen
- **Mehrere hintereinander eintragen:** Das Eintragen-Fenster bleibt offen – bei „Zuletzt gegessen“ mehrere „+“ antippen, nach jedem Lebensmittel geht es zurück zur Suche. Schließen mit „✓ Fertig“
- **Barcode-Scanner neu:** viel bessere Erkennung (zxing-cpp/WebAssembly), schärferes Kamerabild, Zielrahmen, Licht-Knopf (wo das Handy es kann) und „📸 Foto vom Barcode“ – das iPhone stellt dabei scharf, das klappt fast immer
- **Datenbank:** `supabase/update-4-gerichte.sql` einmal ausführen (für eigene Gerichte)

## Version 20 – 14.12.2026
- Kalender wieder wie vorher: Im Reiter Woche gibt es nur den Knopf „📅 Erinnerungen dieser Woche in den Kalender“ (einmal pro Woche antippen). Das automatische Kalender-Abo aus Version 18 ist aus der App entfernt
- **Datenbank:** keine Änderung (die Kalender-Funktion in Supabase kann bleiben oder gelöscht werden)

## Version 19 – 14.12.2026
- **Fertige Rezepte im Tagebuch eintragen:** Bei „+ Eintragen“ gibt es den neuen Knopf „📖 Rezept“ mit allen Gerichten (Frühstück, Meal Prep, Abendessen, Nachspeisen). Rezepte erscheinen auch in der normalen Suche (z. B. „Chili“)
- Eine Portion ist passend zu deinem Kalorienziel für diese Mahlzeit berechnet, bei Nachspeisen 1 Stück. Menge wählbar: 0,5 / 0,75 / 1 / 1,25 / 1,5 / 2 Portionen
- **Geplantes Essen im Tagebuch:** Bei Frühstück, Mittag, Abendessen und Nachspeise steht das Gericht laut Wochenplan mit Knopf „✓ Gegessen“ – auch für vergangene Tage. Was schon eingetragen ist, verschwindet dort (gleich wie in „Heute“)
- **Datenbank:** keine Änderung

## Version 18 – 14.12.2026
- **Kalender-Abo (automatisch):** Einmal pro iPhone abonnieren – danach erscheinen alle geplanten Wochen von selbst im iPhone-Kalender, mit Hinweis: am Vorabend 19:30 „Auftauen“ (nur wenn etwas eingefroren ist) und 11:45 „Mittag“ mit Zubereitung. Ändert ihr den Plan, aktualisiert sich der Kalender (iPhone holt stündlich)
- Neuer Knopf im Reiter Woche: „📅 Kalender abonnieren (automatisch)“; das einmalige Eintragen einer Woche gibt es weiterhin
- **Datenbank:** `supabase/update-3-kalender.sql` einmal ausführen
- **Supabase einmalig:** Edge Function „kalender“ anlegen (Code: `supabase/functions/kalender/index.ts`), JWT-Prüfung aus – Anleitung siehe „Essensplaner-Kalender-Einrichtung.md“

## Version 17 – 14.12.2026
- **Immer abwechselnd A-B-A-B** (Mo, Mi, Fr das eine Gericht, Di, Do das andere), für beide gleich
- Die App wählt nur noch, welches der beiden Gerichte am Montag beginnt – so, dass möglichst wenig eingefroren werden muss (Gerichte mit rohem Fleisch kommen eher auf Di/Do)
- Ersetzt die Tagesverteilung aus Version 12
- **Datenbank:** keine Änderung

## Version 16 – 13.12.2026
- „Vorrat prüfen“ in der Einkaufsliste bleibt beim Abhaken offen (vorher klappte es nach jedem Haken zu). Gleiches gilt für die aufgeklappten Zutaten im Kochplan
- Zur Erinnerung (seit Version 15): „Einkaufsliste erzeugen“ ersetzt alle Plan-Einträge der alten Woche (Meal Prep, Abendessen, Frühstück, Nachspeise) – nur eure eigenen Einträge bleiben stehen
- **Datenbank:** keine Änderung

## Version 15 – 13.12.2026
- **Fehler behoben: doppelte Einträge in der Einkaufsliste.** Ursache: Wurde die Liste für zwei verschiedene Wochen erzeugt (z. B. Samstag „Diese Woche“, Sonntag „Nächste Woche“), blieben beide Listen stehen und Zutaten erschienen doppelt. Jetzt ersetzt „Einkaufsliste erzeugen“ **alle** bisherigen Plan-Einträge, egal welcher Woche; eigene Einträge bleiben
- Sicherheitsnetz: identische Plan-Einträge werden beim Laden automatisch zusammengeführt
- Einkauf zeigt, für welche Woche die Einträge sind, und dass die Mengen die **Gesamtmenge für beide** sind; bei Einträgen aus mehreren Wochen erscheint ein Knopf „Ältere Wochen entfernen“
- In „Alle“ steht jede Zutat nur noch **einmal**: Wird sie in mehreren Listen gebraucht (z. B. Zwiebel für Meal Prep und Abendessen), stehen die Mengen je Liste in derselben Zeile – ein Haken hakt alles ab
- Rezeptansicht: Hinweis, dass dort das Grundrezept steht – die echte Wochenmenge steht im Kochplan und in der Einkaufsliste
- **Datenbank:** keine Änderung

## Version 14 – 13.12.2026
- **Timer in der App:** Jede Zeitangabe in einem Schritt („22 Min.“, „12–14 Min.“) hat einen orangen ⏱-Knopf – im Sonntags-Kochplan, in allen Rezepten (auch Abendessen und Nachspeisen) und bei der Zubereitung am Tag in „Heute“ (z. B. Huhn in den Airfryer)
- Mehrere Timer gleichzeitig, unten als Leiste mit Restzeit, „+1“ Minute und ✕
- Wenn ein Timer abläuft: Ton (und Vibration, wo das Handy es kann) plus blinkender Hinweis
- Timer laufen weiter, wenn man die App schließt und wieder öffnet. Hinweis: Bei gesperrtem iPhone kann die App keinen Ton ausgeben – dafür den Airfryer-/iPhone-Timer nutzen
- Meldungen erscheinen jetzt oben, damit sie die Timer nicht verdecken
- **Datenbank:** keine Änderung

## Version 13 – 13.12.2026
- **Sonntags-Ablauf zum Abarbeiten:** Der Kochplan ist jetzt eine durchnummerierte Liste von oben nach unten
  1. „Zuerst starten – läuft nebenbei“: alles mit Wartezeit aus beiden Gerichten (Ofen, Ofengemüse, Reis, Quinoa, Bulgur, Nudelwasser, Airfryer, Schmoren), das Längste zuerst. Reis für beide Gerichte wird zusammengefasst, mit Gesamtmenge
  2. Dann die Arbeitsschritte des länger dauernden Gerichts, danach die des zweiten
  3. Abfüllen je Gericht
- Brauchen beide Gerichte den Ofen, gibt es nur einen Vorheiz-Schritt mit der niedrigeren Temperatur plus Hinweis
- Alle 28 Meal-Prep-Rezepte umgeschrieben: Wartezeiten zuerst, „Timer stellen“-Hinweise, „während … läuft“
- Auch in der Rezeptansicht steht „Zuerst starten“ vor den übrigen Schritten
- Zutaten im Kochplan zum Aufklappen, damit der Ablauf übersichtlich bleibt
- **Datenbank:** keine Änderung

## Version 12 – 13.12.2026
- **Möglichst wenig einfrieren:** Die App verteilt die Wochentage automatisch so auf Gericht A und B, dass am wenigsten in den Tiefkühler muss (kleines Gefrierfach). Gerichte mit rohem Fleisch (z. B. Hähnchen-Bowl) kommen an den ersten Tagen dran, damit das Fleisch frisch bleibt. Erst danach zählt das Abwechseln
- Beispiel: Hähnchen-Bowl + Chili → Mo, Di Bowl; Mi, Do, Fr Chili → nur die Freitags-Dosen vom Chili werden eingefroren
- Im Wochenplan steht, wie viele Dosen eingefroren werden, plus Tipp, wenn mit „Mo–Do“ gar nichts eingefroren werden müsste
- **Datenbank:** keine Änderung

## Version 11 – 13.12.2026
- **Einfrier-Übersicht** ganz oben im Sonntags-Kochplan: welche Schalen (Tag, Person, Gericht, Gewicht) in den Tiefkühler kommen – bei Gerichten mit rohem Fleisch nur die Fleischschale
- Hinweis: Dips/Joghurt/Skyr nicht einfrieren, für Freitag am Donnerstagabend frisch anrühren
- Regel sichtbar erklärt: Esstag (Mo = 1 … Fr = 5) größer als Haltbarkeit des Rezepts → einfrieren; im Rezept steht „hält X Tage im Kühlschrank“
- **Datenbank:** keine Änderung

## Version 10 – 13.12.2026
- **Gleicher Rhythmus:** René und Nadine essen am gleichen Tag das gleiche Gericht (Mo A, Di B, Mi A, Do B, Fr A). Das länger haltbare bzw. einfrierbare Gericht wird automatisch zu A
- **Abfüllen mit getrennten Schalen:** Pro Dose stehen eigene Gewichte für Hauptdose, rohes Fleisch (z. B. mariniertes Huhn für den Airfryer), Backfisch aus der Packung und kleine Extra-Dosen (Tzatziki, Skyr, Dips). Das eingegebene Topfgewicht gilt nur fürs Hauptgericht
- „Heute“ zeigt dieselben Gewichte für die eigene Dose
- **Auftau-Hinweise:** „Heute“ erinnert am Vortag: „Heute Abend Dosen für morgen in den Kühlschrank legen“
- **Kalender-Erinnerungen:** Knopf im Reiter Woche legt Termine mit Hinweis im iPhone-Kalender an (19:30 am Vorabend „Auftauen“, 11:45 „Mittag“ mit Zubereitung) – an beiden Handys einmal pro Woche antippen
- Am Sonntag öffnet „Woche“ automatisch die nächste Woche
- **Datenbank:** keine Änderung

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
