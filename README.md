# Sperrstunde

Düsteres, kooperatives Zombie-Spiel in 3D für den Browser (ab 18). Allein mit KI-Mitspielern oder online mit Raumcode, auch mit Fernseher und Handys.

- `public/` – das Spiel (three.js, kein Build-Schritt)
- `src/worker.js` – Cloudflare-Worker mit Durable Object, vermittelt die Online-Räume
- `wrangler.jsonc` – Einstellungen für Cloudflare

Lokal testen: `npm install`, dann `npm run dev`. Veröffentlichen: `npm run deploy` oder Repository in Cloudflare unter „Workers & Pages“ verbinden, dann läuft es nach jedem Push von selbst.

Figuren: MakeHuman. Bewegungen, Requisiten, Texturen: Quaternius, 3DAssets.dev, Polyy.AI, Poly Haven, ambientCG. Töne: Kenney, OpenGameArt. Alles CC0. three.js, PeerJS und qrcode-generator: MIT.
