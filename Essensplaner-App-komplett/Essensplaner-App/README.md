# Essensplaner René & Nadine

Aktuelle Version: **20** – Änderungen siehe `VERSIONSVERLAUF.md`.

Web-App fürs iPhone: Meal Prep fürs Mittagessen (2 Rezepte pro Woche), Abendessen-Vorschläge, Frühstück, Nachspeise, gemeinsame Einkaufsliste nach Packungsgrößen, Kalorienziele je Person und Rezeptbewertungen.

## Aufbau
- `index.html`, `css/`, `js/`: die App (ohne Build-Schritt, läuft direkt auf GitHub Pages)
- `js/data.js`: Zutatenkatalog (Nährwerte, Packungsgrößen) und alle Rezepte
- `js/logic.js`: Kalorienziele, Portionen je Person, Packungsrundung, Einkaufsliste, Wochenvorschlag
- `js/config.js`: Supabase Project URL und anon/publishable Key
- `supabase/schema.sql`: Tabellen und Zugriffsregeln (nur die zwei freigeschalteten E-Mail-Adressen)

## Einrichtung
1. Supabase: `supabase/schema.sql` im SQL Editor ausführen (E-Mail-Adressen vorher eintragen).
2. Supabase → Authentication → Sign In / Providers → Email: „Confirm email“ ausschalten (optional, spart die Bestätigungs-Mail).
3. `js/config.js` mit Project URL und anon/publishable Key füllen.
4. GitHub → Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
5. Am iPhone die Pages-Adresse in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Beim ersten Mal „Konto anlegen“, danach anmelden.

## Tracking (Update 2)
- `supabase/update-2-tracking.sql` einmal im SQL Editor ausführen (Tabellen foods, food_log, weight_log).
- Lebensmittel: Barcode-Scanner (ZXing, lokal in `js/vendor/zxing.js`), Online-Suche über Open Food Facts, eigene Lebensmittel, Grundzutaten aus dem Katalog.
- „Gegessen“-Knöpfe in „Heute“ tragen Meal-Prep-Dosen und Rezepte mit den berechneten Nährwerten ein.
- Gewicht mit Verlauf, auf Knopfdruck ins Profil übernehmen.

## Rechenweg
- Grundumsatz nach Mifflin-St Jeor, Aktivitätsfaktor 1,2 + 0,1 je Training pro Woche.
- Ziel = Bedarf − Defizit (bzw. + Überschuss). Eiweiß und Fett pro kg Körpergewicht, Rest Kohlenhydrate.
- Mahlzeiten-Anteile: Frühstück 25 %, Mittag 35 %, Abend 30 %, Snack 10 %.
- Meal Prep: Jede Person bekommt ihren Anteil am Topf entsprechend ihrem Mittags-Kalorienziel. Die Hauptzutat wird auf ganze Packungen gerundet (z. B. 1 kg Hühnerbrust), der Rest des Rezepts wird mitskaliert.
- Nährwerte sind Richtwerte aus typischen Packungsangaben.
