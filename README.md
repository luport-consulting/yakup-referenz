# Yakup – Schmerzfrei durch Bewegung (Referenzseite)

Projektseite zur Kundenreferenz „Yakup – Schmerzfrei durch Bewegung“ (Website für ein Bewegungs- und Mobilitätscoaching), statisch, ohne externe Requests. Die Website selbst liegt in einem eigenen privaten Repo; diese Seite verlinkt nur auf https://www.yakup-bewegung.de/ (neuer Tab).
Project page for the client reference “Yakup – Schmerzfrei durch Bewegung”, static, no external requests. The website itself lives in a separate private repo; this page only links to https://www.yakup-bewegung.de/ (new tab).

- Wird als GitHub Project Page unter https://luport.de/yakup-referenz/ ausgeliefert (die Organisations-Page `luport-consulting.github.io` ist luport.de) und auf https://consulting.luport.de/ im Viewer geöffnet, also **cross-origin**. Die Seite meldet ihre Höhe per `postMessage` an `https://consulting.luport.de` und nimmt die Sprache nur von dort an.
- Direktaufruf auf luport.de leitet auf `https://consulting.luport.de/#yakup` um (lokal nicht).
- Aufbau wie die anderen Detailseiten (z. B. `file-aggregator`): Kopf mit Schlagwörtern, nummerierte Abschnitte 01–04, gleiche `css/detail-base.css`.
- Dateien: `index.html`, `css/`, `media/` (zwei Aufnahmen der Website, WebP). Alle Pfade relativ.
- Lokal ansehen: `python3 -m http.server` im Ordner. Tests: `npm test`.

Adresse / URL: https://luport.de/yakup-referenz/

Impressum und Datenschutz: https://luport.de/impressum.html, https://luport.de/datenschutz.html

© Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.
© Luport. All rights reserved. The code and content of this repo are publicly viewable but not freely licensed.
