# CLAUDE.md - CheckandMate Survey

## Projet

Questionnaire stratégique pour Chess Finder. Collecte les préférences des joueurs d'échecs IRL pour orienter le développement de l'app.

**URL production** : https://checkandmate-survey.vercel.app
**Repo GitHub** : https://github.com/Raik93600/ChecandMate-Survey-VF
**Déploiement** : `vercel --prod` (pas de lien GitHub auto, deploy CLI direct)

## Stack technique

- **Framework** : Next.js 16.2.2 (App Router) + TypeScript
- **Style** : Tailwind CSS 4 + inline styles (design tokens custom)
- **Fonts** : Cinzel (titres) + Outfit (corps)
- **Backend** : Google Apps Script (collecte réponses dans Google Sheet)
- **Hébergement** : Vercel
- **i18n** : bilingue FR/EN, système de traductions maison (objet `i18n` centralisé, pas de next-intl)

## Structure

```
app/
  layout.tsx     → Layout racine (fonts Cinzel + Outfit)
  page.tsx       → Import du composant Survey
  survey.tsx     → TOUT le questionnaire (composant unique, bilingue FR/EN)
  globals.css    → Reset, animations (welcomeIn, slideIn, fadeUp)
  favicon.ico
public/
  screenshot.png → Capture d'écran de l'app Chess Finder
```

## Architecture du survey.tsx

Fichier unique "use client" contenant :
- **Design tokens** : `T` (couleurs dark/gold), `font` (Cinzel/Outfit)
- **Types** : `Locale` ("fr" | "en"), `FormData` avec tous les champs du questionnaire
- **Traductions** : objet `i18n` avec clés `fr` et `en` pour tous les textes UI
- **Données localisées** : fonctions `getAgeOptions(locale)`, `getLevels(locale)`, etc.
- **Clés stables** : `WANT_IRL_EXIT_KEY`, `PITCH_REJECT_KEY`, `RECORD_YES_KEYS`, `ALL_FEATURES_KEY` pour la logique conditionnelle indépendante de la langue
- **Styles** : objet `s` avec fonctions de style (card, btnPrimary, etc.)
- **Composants internes** : Header, ProgressBar, RadioCards, PitchRadioCards, ChipGrid, Slider, AppScreenshot, CopyLinkButton, CommunityBlock, DiscoverButton
- **Steps** : tableau de ~15 étapes avec `id`, `title`, `validate`, `render`
- **Flow** : Langue → Welcome → Questions → Récap → Envoi Google Sheet → Merci

## Flow utilisateur

1. **Écran de langue** : choix 🇫🇷 Français / 🇬🇧 English (logo ♚ CHESS.FINDER)
2. **Welcome** : présentation + screenshot + bouton "C'est parti" / "Let's go"
3. **Questions** : ~15 étapes adaptatives (localisation, niveau, fréquence, habitudes, plateforme, envie IRL, freins, pitch, spots, créneaux, enregistrement, analyse, échiquier)
4. **Récap** : résumé des réponses + email optionnel (pour suivre le projet)
5. **Merci** : badge confirmation + message communautaire + bouton copier lien + bouton créer compte bêta

## Logique de sortie anticipée

- **"Non merci"/"No thanks"** sur "Tu aimerais jouer plus en vrai" → `rejectAndSubmit()` → récap → écran Merci (rejet)
- **"Bof, je préfère en ligne"/"Meh, I prefer online"** → continue normalement (PAS de sortie)
- **"Pas intéressé"/"Not interested"** (étape "Ce qui t'empêche") → visible UNIQUEMENT si `wantIRLKey === WANT_IRL_EXIT_KEY`
- **"Pas pour moi"/"Not for me"** (étape Pitch) → `rejectAndSubmit()` → récap → écran Merci (rejet)
- Les chemins de sortie redirigent vers le récap pour envoyer les réponses avant de quitter
- La logique conditionnelle utilise des **clés stables** (pas les labels traduits)

## Google Sheet

- **URL Apps Script** : définie dans `GOOGLE_SCRIPT_URL` (ligne 5 de survey.tsx)
- **Onglet "Réponses"** : Date, Heure, Localisation, Âge, Niveau, Fréquence, Habitudes (/10), Plateforme, etc.
- **Champ `locale`** : ajouté au payload pour distinguer les réponses FR/EN
- **Onglet "Events"** : tracking clics (clicked_share, clicked_discover) avec timestamp
- **Fonction `sendEvent(action)`** : envoie un event au Sheet sans bloquer le flow

## Écran de remerciement

Présent sur les deux parcours (normal + sortie anticipée) :
1. Badge "Merci !" + texte de remerciement
2. Screenshot de l'app (avec indicateur "🔍 Touche pour agrandir")
3. **Bloc communautaire** : message doré incitant au partage
4. **Bouton "Copier le lien"** : style secondaire, copie l'URL du sondage, feedback vert "✓ Lien copié !" pendant 2s
5. **Bouton "Créer mon compte bêta"** : ouvre la modale d'explication avant redirection vers l'app

## Modale "Créer mon compte bêta"

Le composant `DiscoverButton` affiche une modale d'explication avant de rediriger vers l'app :
1. Créer son compte (email + mot de passe)
2. Email de confirmation → cliquer sur le lien
3. La page affichera une erreur → c'est normal
4. Retourner sur le site, se connecter, remplir profil

Utilisé sur TOUS les parcours (page rejet + page Merci finale).

## Compatibilité iOS

- **iOS 16.3.1** : le mode `next dev` (Turbopack + HMR) ne fonctionne PAS
- **Solution** : tester sur iPhone avec `npm run build && npx next start -p 3002`
- Le build production fonctionne correctement sur ancien iOS
- Le bouton "C'est parti" est un `<button>` (pas un `<a href="#">`) pour compatibilité tactile

## Conventions

- Commentaires en français
- Design : fond #0C0C0E, or #D4A843, texte #F0EDE6
- Bilingue FR/EN via objet `i18n` centralisé (pas de next-intl)
- Un seul fichier composant (survey.tsx)

## Commandes utiles

```bash
npm run dev              # Dev local (Mac uniquement, pas iPhone ancien)
npm run build            # Build production
npx next start -p 3002  # Serveur production (test iPhone)
vercel --prod            # Déployer en production
```
