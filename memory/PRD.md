# McMailys — Portfolio Graphic Design (FR)

## Problème / Objectif
Site portfolio vitrine pour une activité de design graphique & marketing digital.
Thème sombre + néon jaune clair (#f0eea5). Langue : FRANÇAIS uniquement.
Frontend-only (React + Tailwind + CSS custom + framer-motion). Données dans `mock.js`.
**Communiquer avec l'utilisateur en FRANÇAIS.**

## Stack & Architecture
- React (HashRouter), TailwindCSS, App.css (styles custom), framer-motion.
- Pages : `src/pages/HomePage.js`, `src/pages/AboutPage.js` (formulaire contact mocké).
- Données : `src/mock.js` (services x6, portfolioItems x9, clientLogos x12, testimonials x3).
- Slides "Supports Publicitaires" (x7) définis inline dans HomePage.js.
- Police : Syne (titres) + Manrope (corps). PUBLIC_URL = /Portfolio (GitHub Pages homepage).
- Pas de backend ni DB pour l'instant.

## Implémenté (à jour 29/06/2026)
- **Refonte "épuré"** : typo premium (Syne/Manrope), néon restreint (bordures fines, glow subtil),
  espacements généreux (section-pad), grain léger, boutons pill, overlines de section numérotées.
- **Animations au scroll** (framer-motion) : reveals fadeUp/stagger `whileInView` sur toutes les sections.
- **Vidéo Hero pilotée par le scroll (scroll-scrubbing)** : hero = piste de scroll 230vh avec conteneur
  sticky ; `useScroll`+`useMotionValueEvent` règlent `video.currentTime = progress * duration`.
  Plus d'autoplay. Parallax scale sur la vidéo. Texte qui se fond au scroll. (logique correcte ;
  non vérifiable en headless faute de codec H.264, OK en vrai navigateur).
- **Barre de progression néon** fixe en haut (scaleX selon le scroll).
- **Fix navigation** : remplacé les ancres `href="#..."` (qui blanchissaient la page sous HashRouter)
  par des boutons `onClick` + `scrollIntoView` (desktop + menu mobile + bouton hero).
- Slider 7 slides (incl. "Spécial Restauration", "Textile & Goodies"), filtres portfolio, logos clients,
  témoignages, bannière flyers (CTA responsive), formulaire contact mocké + toast.
- data-testid ajoutés (nav, sections, items, slider, filtres, formulaire contact).

## Testing
- testing_agent iteration_1 : 70% (frontend). Toutes sections rendues, scrollHeight 9331px,
  reveals OK, progress bar OK, slider/filtres/contact OK. Bug critique nav (ancres) CORRIGÉ ensuite.
- Vidéo scrub : à valider visuellement en navigateur réel.

## Backlog / Prochaines étapes
- P1 : Faire valider visuellement à l'utilisateur le scrub vidéo + le rendu épuré sur preview réveillé.
- P2 : Backend FastAPI + MongoDB pour rendre le formulaire de contact fonctionnel (sauvegarde + email Resend/SendGrid).
- P2 : Refacto HomePage.js (déplacer pubSlides dans mock.js, découper en composants Hero/Services/Portfolio…).
- P3 : Harmoniser AboutPage avec le nouveau style épuré.

## Notes
- URL preview live : REACT_APP_BACKEND_URL = https://graphic-showcase-lab.preview.emergentagent.com
  (l'ancienne URL design-hub-64 sert un snapshot dormant — l'ignorer).
