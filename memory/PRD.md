# McMailys — Portfolio Graphic Design (PRD)

## Problème / Objectif
Site portfolio sombre, minimaliste, néon jaune clair, animations au scroll, pour une graphiste.
Langue : **FRANÇAIS uniquement**.

## Stack
- Frontend only : React + Tailwind + CSS custom (App.css), framer-motion, embla-carousel.
- Pas de backend (contact = redirection réseaux sociaux). Médias hébergés en local dans `/app/frontend/public/media` (optimisés via ffmpeg/cwebp).
- `homepage` = github.io/Portfolio → `process.env.PUBLIC_URL` = `/Portfolio` pour les fichiers de `public/`.

## Sections (HomePage.js)
1. Hero — vidéo scrub au scroll (`public/hero.mp4`, optimisée 588 Ko).
2. Ce Que Je Fais — timeline scroll-reveal.
3. Flyers — coverflow embla (`FlyersWheel.jsx`) + sous-section **Flyers Professionnels** marquee auto-scroll (`ProFlyers.jsx`).
4. Filtres Snapchat — `SnapPhone.jsx` (anti-flicker iOS appliqué : translateZ/backface/isolation).
5. **Mon Travail** (`Portfolio.jsx`) — COMPLET :
   - Chartes Graphiques : 4 vignettes horizontales cliquables → ouvrent le **PDF en plein écran (nouvel onglet)**. Ariyah/ISBM Auto/Valloop/Sustainable branchés.
   - Restaurant : layout "groups" (hauteur uniforme) — Street Food Valenciennes, Léo Pizza (Douchy), Blabla Pizza (Denain), La Tour de Pizz (Anzin).
   - Bâches : layout "rows" — image + vidéo même hauteur (ISBM, JUMS).
   - Kakemono : grille 3 col (5 visuels).
   - Papeterie : layout "bento" — 5 vidéos verticales autoplay/loop/mute.
6. CTA / footer — liens Instagram @mailys_ia + Snapchat mcmailys.
- Sections Clients + Témoignages : SUPPRIMÉES.

## Médias / Perf
- Toutes les vidéos de contenu : autoplay + loop + muted + playsInline, avec relance robuste (IntersectionObserver + muted DOM forcé) → `AutoplayVideo` (Portfolio) et `AutoVideo` (FlyersWheel).
- Médias lourds transcodés/compressés et servis en local (webp + mp4 720/540p, faststart).

## Reste à faire / Backlog
- P2 : refactor HomePage.js (extraire Hero/Timeline en composants).
- Vérif device réel : autoplay iOS (hors mode éco), scintillement filtres, temps de chargement.
- Éventuel : déploiement (GitHub Pages) + remplacement éventuel de visuels.

## Notes
- Vidéos noires dans les captures = navigateur headless sans codec H.264 (normal).
