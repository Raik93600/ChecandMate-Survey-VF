"use client";

import { useState, useRef, useEffect, type CSSProperties } from "react";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwiub4lKhfVfQpDpYCI_kiD7LSK1L8pKa1IAOesEJNCYCxK-oLKvnF-raJV1iQAV1k-/exec";

// ─── Design tokens ───────────────────────────────────────────────
const T = {
  bg: "#0C0C0E",
  gold: "#D4A843",
  goldDim: "rgba(212,168,67,0.12)",
  goldGlow: "rgba(212,168,67,0.35)",
  surface: "#161618",
  text: "#F0EDE6",
  textDim: "#8A8680",
  border: "rgba(212,168,67,0.2)",
  green: "#4ADE80",
} as const;

const font = {
  cinzel: "var(--font-cinzel), 'Cinzel', serif",
  outfit: "var(--font-outfit), 'Outfit', sans-serif",
} as const;

// ─── Types ───────────────────────────────────────────────────────
type Locale = "fr" | "en";

type FormData = {
  location: string;
  age: string;
  level: string;
  freq: string;
  habits: { online: number; terrasse: number; club: number; home: number };
  platform: string;
  wantMoreIRL: string;
  missing: string[];
  missingOther: string;
  pitchIRL: string;
  spots: string[];
  when: string[];
  wantRecord: string;
  recordFeature: string[];
  analysis: string;
  board: string;
  email: string;
  clickedShare: boolean;
  clickedDiscover: boolean;
};

const INITIAL: FormData = {
  location: "",
  age: "",
  level: "",
  freq: "",
  habits: { online: 0, terrasse: 0, club: 0, home: 0 },
  platform: "",
  wantMoreIRL: "",
  missing: [],
  missingOther: "",
  pitchIRL: "",
  spots: [],
  when: [],
  wantRecord: "",
  recordFeature: [],
  analysis: "",
  board: "",
  email: "",
  clickedShare: false,
  clickedDiscover: false,
};

// ─── Translations ────────────────────────────────────────────────
const i18n = {
  fr: {
    // Navigation
    continue: "Continuer",
    sending: "Envoi...",

    // Welcome
    strategicSurvey: "Sondage Stratégique",
    helpCreate: "Aide-nous à créer",
    appConnects: "l'app qui connecte les joueurs d'échecs IRL",
    screenshotCaption: "3 victoires d'affilée contre Christophe — un mardi soir au bar",
    letsGo: "C'est parti",

    // Step 0
    step0Title: "Dis-nous en un peu plus sur toi",
    step0Sub: "Optionnel — réponds ce que tu veux",
    whereDoYouLive: "📍 Où vis-tu ?",
    cityHint: "(ville, quartier, pays…)",
    locationPlaceholder: "ex: Luxembourg, Paris 11e, Bruxelles…",
    ageRange: "🎂 Ta tranche d'âge",

    // Steps
    levelTitle: "Quel est ton niveau ?",
    freqTitle: "À quelle fréquence joues-tu ?",
    habitsTitle: "Comment se répartit ton temps de jeu ?",
    habitsSub: "Note de 0 à 10 selon tes habitudes",
    sliderOnline: "En ligne",
    sliderTerrace: "En terrasse",
    sliderClub: "En club",
    sliderHome: "À la maison",
    platformTitle: "Où joues-tu en ligne ?",
    wantIRLTitle: "Tu aimerais jouer plus souvent en vrai ?",
    missingTitle: "Qu'est-ce qui t'empêche de jouer plus en vrai ?",
    otherReason: "Autre raison ?",
    tellUs: "Dis-nous...",
    notInterested: "Pas intéressé",

    // Pitch
    pitchTitle: "Une app qui te trouve un adversaire à ton niveau, près de toi, maintenant.",
    pitchSub: "Ça te parle ?",
    pitchDesc1: "des créneaux,",
    pitchDesc2: "du moment, et",
    pitchDesc3: "à défier.",
    pitchHeatmap: "Heatmap",
    pitchSeries: "séries",
    pitchRegulars: "réguliers",
    pitchKing: "👑 Deviens le Roi du Quartier",

    spotsTitle: "Ton terrain de jeu idéal ?",
    whenTitle: "Quand es-tu le plus dispo ?",
    recordTitle: "Enregistrer tes parties jouées IRL ?",
    recordFeatTitle: "Qu'est-ce qui t'intéresserait ?",
    analysisTitle: "Analyse de tes parties par ordinateur en temps réel ?",
    boardTitle: "As-tu ton propre échiquier ?",
    multipleChoice: "Plusieurs choix possibles",

    // Recap
    recapTitle: "Récapitulatif",
    recapSub: "Vérifie tes réponses avant d'envoyer",
    qLocation: "Localisation",
    qAge: "Âge",
    qLevel: "Niveau",
    qFreq: "Fréquence",
    qOnline: "En ligne",
    qTerrace: "En terrasse",
    qClub: "En club",
    qHome: "À la maison",
    qPlatform: "Plateforme",
    qIRL: "Jouer + en vrai",
    qBarriers: "Freins",
    qAppInterest: "L'app te parle ?",
    qSpots: "Spots préférés",
    qAvail: "Disponibilités",
    qRecord: "Enregistrer parties",
    qFeatures: "Features",
    qAnalysis: "Analyse ordi",
    qBoard: "Échiquier",

    // Email (requirement 2)
    emailBeta: "📬 Envie de suivre l'aventure ? Laisse ton email pour recevoir les nouvelles du projet et être prévenu dès que l'app sera prête.",
    emailNoSpam: "Pas de spam, promis.",
    emailPlaceholder: "ton@email.com",
    submitBtn: "Envoyer mes réponses ♟",

    // Thanks
    thanksTitle: "Merci !",
    thanksText: "Tes réponses vont nous aider à construire la meilleure app d'échecs IRL.",
    screenshotThankCaption: "Voilà ce qu'on construit",

    // Community (requirement 3)
    communityMsg: "♚ Ce projet ne vivra que grâce à vous. Chaque inscription compte. Chaque partage peut faire la différence. Si tu connais un joueur d'échecs, envoie-lui ce lien — ça prend 3 minutes et ça peut tout changer.",

    // Share
    copyLink: "📋 Copier le lien du sondage",
    linkCopied: "✓ Lien copié !",

    // Discover modal
    discoverBtn: "🚀 Créer mon compte bêta →",
    discoverWelcome: "Bienvenue !",
    discoverStep1a: "Tu vas ",
    discoverStep1b: "créer ton compte",
    discoverStep1c: " avec ton email et un mot de passe.",
    discoverStep2a: "Tu recevras un ",
    discoverStep2b: "email de confirmation",
    discoverStep2c: ". Clique sur le lien pour valider.",
    discoverStep3a: "Après avoir cliqué, la page affichera une ",
    discoverStep3b: "erreur — c'est normal",
    discoverStep3c: ", pas de panique !",
    discoverStep4a: "Retourne sur le site, ",
    discoverStep4b: "connecte-toi",
    discoverStep4c: " et remplis ton profil (quartier, niveau, disponibilités).",
    discoverGo: "C'est parti, je m'inscris !",
    discoverClose: "Fermer",

    tapToClose: "Touche pour fermer",
    tapToEnlarge: "🔍 Touche pour agrandir",
    freeSignup: "Gratuit · Accès anticipé à l'app",
  },
  en: {
    continue: "Continue",
    sending: "Sending...",

    strategicSurvey: "Strategic Survey",
    helpCreate: "Help us build",
    appConnects: "the app that connects chess players IRL",
    screenshotCaption: "3 wins in a row against Christophe — a Tuesday evening at the bar",
    letsGo: "Let's go",

    step0Title: "Tell us a bit about yourself",
    step0Sub: "Optional — answer what you like",
    whereDoYouLive: "📍 Where do you live?",
    cityHint: "(city, neighborhood, country...)",
    locationPlaceholder: "e.g.: Luxembourg, Paris 11th, Brussels...",
    ageRange: "🎂 Your age range",

    levelTitle: "What's your level?",
    freqTitle: "How often do you play?",
    habitsTitle: "How do you split your playing time?",
    habitsSub: "Rate from 0 to 10 based on your habits",
    sliderOnline: "Online",
    sliderTerrace: "Outdoor café",
    sliderClub: "In a club",
    sliderHome: "At home",
    platformTitle: "Where do you play online?",
    wantIRLTitle: "Would you like to play more often IRL?",
    missingTitle: "What stops you from playing more IRL?",
    otherReason: "Other reason?",
    tellUs: "Tell us...",
    notInterested: "Not interested",

    pitchTitle: "An app that finds you an opponent at your level, near you, right now.",
    pitchSub: "Does that sound good?",
    pitchDesc1: "of time slots,",
    pitchDesc2: "streaks, and",
    pitchDesc3: "to challenge.",
    pitchHeatmap: "Heatmap",
    pitchSeries: "streaks",
    pitchRegulars: "regulars",
    pitchKing: "👑 Become the King of your Neighborhood",

    spotsTitle: "Your ideal playing spot?",
    whenTitle: "When are you most available?",
    recordTitle: "Record your IRL games?",
    recordFeatTitle: "What would interest you?",
    analysisTitle: "Real-time computer analysis of your games?",
    boardTitle: "Do you have your own chess board?",
    multipleChoice: "Multiple choices possible",

    recapTitle: "Summary",
    recapSub: "Review your answers before sending",
    qLocation: "Location",
    qAge: "Age",
    qLevel: "Level",
    qFreq: "Frequency",
    qOnline: "Online",
    qTerrace: "Outdoor café",
    qClub: "In a club",
    qHome: "At home",
    qPlatform: "Platform",
    qIRL: "Play more IRL",
    qBarriers: "Barriers",
    qAppInterest: "App interest?",
    qSpots: "Favorite spots",
    qAvail: "Availability",
    qRecord: "Record games",
    qFeatures: "Features",
    qAnalysis: "Computer analysis",
    qBoard: "Chess board",

    emailBeta: "📬 Want to follow the adventure? Leave your email to get project updates and be notified when the app is ready.",
    emailNoSpam: "No spam, promise.",
    emailPlaceholder: "your@email.com",
    submitBtn: "Send my answers ♟",

    thanksTitle: "Thank you!",
    thanksText: "Your answers will help us build the best IRL chess app.",
    screenshotThankCaption: "Here's what we're building",

    communityMsg: "♚ This project only lives through you. Every signup matters. Every share can make the difference. If you know a chess player, send them this link — it takes 3 minutes and it could change everything.",

    copyLink: "📋 Copy the survey link",
    linkCopied: "✓ Link copied!",

    discoverBtn: "🚀 Create my beta account →",
    discoverWelcome: "Welcome!",
    discoverStep1a: "You will ",
    discoverStep1b: "create your account",
    discoverStep1c: " with your email and a password.",
    discoverStep2a: "You'll receive a ",
    discoverStep2b: "confirmation email",
    discoverStep2c: ". Click the link to verify.",
    discoverStep3a: "After clicking, the page will show an ",
    discoverStep3b: "error — that's normal",
    discoverStep3c: ", don't panic!",
    discoverStep4a: "Go back to the site, ",
    discoverStep4b: "log in",
    discoverStep4c: " and fill out your profile (neighborhood, level, availability).",
    discoverGo: "Let's go, sign me up!",
    discoverClose: "Close",

    tapToClose: "Tap to close",
    tapToEnlarge: "🔍 Tap to enlarge",
    freeSignup: "Free · Early access to the app",
  },
} as const;

type Texts = (typeof i18n)["fr"];

// ─── Locale-aware data options ───────────────────────────────────
type Opt = { label: string; sub: string };
type ChipOpt = { label: string; icon: string };

function getAgeOptions(l: Locale): Opt[] {
  return l === "fr"
    ? [
        { label: "Moins de 18 ans", sub: "Jeune talent" },
        { label: "18–25 ans", sub: "" },
        { label: "26–35 ans", sub: "" },
        { label: "36–50 ans", sub: "" },
        { label: "50+ ans", sub: "L'expérience parle" },
      ]
    : [
        { label: "Under 18", sub: "Young talent" },
        { label: "18–25", sub: "" },
        { label: "26–35", sub: "" },
        { label: "36–50", sub: "" },
        { label: "50+", sub: "Experience speaks" },
      ];
}

function getLevels(l: Locale): Opt[] {
  return l === "fr"
    ? [
        { label: "Débutant", sub: "Je connais les règles" },
        { label: "Intermédiaire", sub: "Je joue régulièrement" },
        { label: "Avancé", sub: "1500+ Elo" },
        { label: "Expert", sub: "2000+ Elo" },
      ]
    : [
        { label: "Beginner", sub: "I know the rules" },
        { label: "Intermediate", sub: "I play regularly" },
        { label: "Advanced", sub: "1500+ Elo" },
        { label: "Expert", sub: "2000+ Elo" },
      ];
}

function getFrequencies(l: Locale): Opt[] {
  return l === "fr"
    ? [
        { label: "Tous les jours", sub: "Addiction assumée" },
        { label: "Plusieurs fois par semaine", sub: "Habitué solide" },
        { label: "Une fois par semaine", sub: "Rendez-vous hebdo" },
        { label: "Quelques fois par mois", sub: "Quand l'occasion se présente" },
        { label: "Rarement", sub: "De temps en temps" },
      ]
    : [
        { label: "Every day", sub: "Proudly addicted" },
        { label: "Several times a week", sub: "Solid regular" },
        { label: "Once a week", sub: "Weekly date" },
        { label: "A few times a month", sub: "When the opportunity arises" },
        { label: "Rarely", sub: "From time to time" },
      ];
}

function getPlatforms(l: Locale): ChipOpt[] {
  return l === "fr"
    ? [
        { label: "Chess.com", icon: "♟" },
        { label: "Lichess", icon: "♞" },
        { label: "Les deux", icon: "♜" },
        { label: "Autre", icon: "♝" },
        { label: "Aucune (IRL only)", icon: "♚" },
      ]
    : [
        { label: "Chess.com", icon: "♟" },
        { label: "Lichess", icon: "♞" },
        { label: "Both", icon: "♜" },
        { label: "Other", icon: "♝" },
        { label: "None (IRL only)", icon: "♚" },
      ];
}

// Key-based for conditional logic
const WANT_IRL_EXIT_KEY = "no_thanks";
const WANT_IRL_KEYS = ["yes_definitely", "yes_easy", "prefer_online", WANT_IRL_EXIT_KEY] as const;

function getWantMoreIRL(l: Locale): (Opt & { key: string })[] {
  return l === "fr"
    ? [
        { key: "yes_definitely", label: "Oui, carrément !", sub: "Je suis chaud" },
        { key: "yes_easy", label: "Oui, si c'est facile", sub: "Pas de prise de tête" },
        { key: "prefer_online", label: "Bof, je préfère en ligne", sub: "Le canapé c'est bien" },
        { key: WANT_IRL_EXIT_KEY, label: "Non merci", sub: "Pas mon truc" },
      ]
    : [
        { key: "yes_definitely", label: "Yes, absolutely!", sub: "I'm in" },
        { key: "yes_easy", label: "Yes, if it's easy", sub: "No hassle" },
        { key: "prefer_online", label: "Meh, I prefer online", sub: "The couch is fine" },
        { key: WANT_IRL_EXIT_KEY, label: "No thanks", sub: "Not my thing" },
      ];
}

function getMissingOptions(l: Locale): ChipOpt[] {
  return l === "fr"
    ? [
        { label: "Pas d'adversaire disponible", icon: "👤" },
        { label: "Pas de lieu adapté", icon: "📍" },
        { label: "Pas le temps", icon: "⏰" },
        { label: "Je ne connais personne qui joue", icon: "🤷" },
        { label: "Trop loin des clubs", icon: "🚶" },
        { label: "Pas de matériel", icon: "♟" },
      ]
    : [
        { label: "No opponent available", icon: "👤" },
        { label: "No suitable place", icon: "📍" },
        { label: "No time", icon: "⏰" },
        { label: "I don't know anyone who plays", icon: "🤷" },
        { label: "Too far from clubs", icon: "🚶" },
        { label: "No equipment", icon: "♟" },
      ];
}

const PITCH_REJECT_KEY = "not_for_me";

function getPitchOptions(l: Locale): (Opt & { key: string })[] {
  return l === "fr"
    ? [
        { key: "install_now", label: "J'installerais direct !", sub: "Day one user" },
        { key: "interesting", label: "Intéressant, je testerais", sub: "Curieux" },
        { key: "why_not", label: "Pourquoi pas", sub: "Sans pression" },
        { key: PITCH_REJECT_KEY, label: "Pas pour moi", sub: "Je passe" },
      ]
    : [
        { key: "install_now", label: "I'd install it right away!", sub: "Day one user" },
        { key: "interesting", label: "Interesting, I'd try it", sub: "Curious" },
        { key: "why_not", label: "Why not", sub: "No pressure" },
        { key: PITCH_REJECT_KEY, label: "Not for me", sub: "I'll pass" },
      ];
}

function getSpotOptions(l: Locale): ChipOpt[] {
  return l === "fr"
    ? [
        { label: "Parcs / jardins", icon: "🌳" },
        { label: "Cafés", icon: "☕" },
        { label: "Bars", icon: "🍻" },
        { label: "Places publiques", icon: "🏛" },
        { label: "Clubs d'échecs", icon: "♟" },
        { label: "Bibliothèques", icon: "📚" },
      ]
    : [
        { label: "Parks / gardens", icon: "🌳" },
        { label: "Cafés", icon: "☕" },
        { label: "Bars", icon: "🍻" },
        { label: "Public squares", icon: "🏛" },
        { label: "Chess clubs", icon: "♟" },
        { label: "Libraries", icon: "📚" },
      ];
}

function getWhenOptions(l: Locale): ChipOpt[] {
  return l === "fr"
    ? [
        { label: "Semaine — matin", icon: "🌅" },
        { label: "Semaine — midi", icon: "☀️" },
        { label: "Semaine — après-midi", icon: "🌤" },
        { label: "Semaine — soir", icon: "🌙" },
        { label: "Weekend — matin", icon: "🌅" },
        { label: "Weekend — après-midi", icon: "☀️" },
        { label: "Weekend — soir", icon: "🌙" },
      ]
    : [
        { label: "Weekday — morning", icon: "🌅" },
        { label: "Weekday — noon", icon: "☀️" },
        { label: "Weekday — afternoon", icon: "🌤" },
        { label: "Weekday — evening", icon: "🌙" },
        { label: "Weekend — morning", icon: "🌅" },
        { label: "Weekend — afternoon", icon: "☀️" },
        { label: "Weekend — evening", icon: "🌙" },
      ];
}

// Key-based for conditional logic (startsWith "yes_")
const RECORD_YES_KEYS = ["yes_essential", "yes_nice"];

function getRecordOptions(l: Locale): (Opt & { key: string })[] {
  return l === "fr"
    ? [
        { key: "yes_essential", label: "Oui, indispensable", sub: "Je veux tout tracker" },
        { key: "yes_nice", label: "Oui, ce serait un plus", sub: "Sympa sans pression" },
        { key: "not_really", label: "Pas vraiment", sub: "Je m'en passe" },
        { key: "no", label: "Non", sub: "Pas besoin" },
      ]
    : [
        { key: "yes_essential", label: "Yes, essential", sub: "I want to track everything" },
        { key: "yes_nice", label: "Yes, that would be nice", sub: "Nice, no pressure" },
        { key: "not_really", label: "Not really", sub: "I can do without" },
        { key: "no", label: "No", sub: "No need" },
      ];
}

const ALL_FEATURES_KEY = "all";

function getRecordFeatures(l: Locale): (ChipOpt & { key: string })[] {
  return l === "fr"
    ? [
        { key: "review", label: "Revoir mes parties", icon: "🔄" },
        { key: "analysis", label: "Analyse par ordinateur", icon: "💻" },
        { key: "share", label: "Partager avec l'adversaire", icon: "🤝" },
        { key: "progress", label: "Suivre ma progression", icon: "📈" },
        { key: ALL_FEATURES_KEY, label: "Tout ça !", icon: "✅" },
      ]
    : [
        { key: "review", label: "Review my games", icon: "🔄" },
        { key: "analysis", label: "Computer analysis", icon: "💻" },
        { key: "share", label: "Share with opponent", icon: "🤝" },
        { key: "progress", label: "Track my progress", icon: "📈" },
        { key: ALL_FEATURES_KEY, label: "All of the above!", icon: "✅" },
      ];
}

function getAnalysisOptions(l: Locale): Opt[] {
  return l === "fr"
    ? [
        { label: "Oui, ça serait incroyable", sub: "Je veux ça !" },
        { label: "Oui, pour progresser", sub: "Coach numérique" },
        { label: "Bof", sub: "Pas prioritaire" },
        { label: "Non", sub: "Je préfère analyser seul" },
      ]
    : [
        { label: "Yes, that would be amazing", sub: "I want that!" },
        { label: "Yes, to improve", sub: "Digital coach" },
        { label: "Meh", sub: "Not a priority" },
        { label: "No", sub: "I prefer analyzing alone" },
      ];
}

function getBoardOptions(l: Locale): Opt[] {
  return l === "fr"
    ? [
        { label: "Toujours avec moi", sub: "Prêt à dégainer" },
        { label: "Parfois", sub: "Selon l'occasion" },
        { label: "Non, je n'en ai pas", sub: "J'improvise" },
      ]
    : [
        { label: "Always with me", sub: "Ready to go" },
        { label: "Sometimes", sub: "Depends on the occasion" },
        { label: "No, I don't have one", sub: "I improvise" },
      ];
}

// ─── Shared styles ───────────────────────────────────────────────
const s = {
  screen: {
    position: "absolute" as const,
    inset: 0,
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    padding: "64px 24px 36px",
    overflowY: "auto" as const,
  },
  content: {
    width: "100%",
    maxWidth: 340,
    display: "flex",
    flexDirection: "column" as const,
    gap: 24,
    position: "relative" as const,
    zIndex: 2,
  },
  title: {
    fontFamily: font.cinzel,
    fontWeight: 700,
    fontSize: 22,
    color: T.text,
    lineHeight: 1.3,
    textAlign: "center" as const,
  },
  subtitle: {
    fontFamily: font.outfit,
    fontWeight: 300,
    fontSize: 13,
    color: T.textDim,
    textAlign: "center" as const,
    fontStyle: "italic" as const,
  },
  card: (selected: boolean): CSSProperties => ({
    width: "100%",
    textAlign: "left",
    padding: "15px 18px",
    borderRadius: 14,
    border: `1.5px solid ${selected ? T.gold : "transparent"}`,
    background: selected ? T.goldDim : T.surface,
    cursor: "pointer",
    transition: "all 0.25s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  }),
  cardLabel: (selected: boolean): CSSProperties => ({
    fontFamily: font.outfit,
    fontWeight: 500,
    fontSize: 14,
    color: selected ? T.gold : T.text,
    transition: "color 0.2s ease",
  }),
  cardSub: (selected: boolean): CSSProperties => ({
    fontFamily: font.outfit,
    fontWeight: 300,
    fontSize: 11,
    color: selected ? "rgba(212,168,67,0.6)" : T.textDim,
    marginTop: 2,
  }),
  indicator: (selected: boolean): CSSProperties => ({
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: `2px solid ${selected ? T.gold : "rgba(255,255,255,0.1)"}`,
    background: selected ? T.gold : "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.2s ease",
  }),
  chip: (selected: boolean): CSSProperties => ({
    flex: "1 1 45%",
    padding: "14px 10px",
    borderRadius: 12,
    border: `1.5px solid ${selected ? T.gold : "transparent"}`,
    background: selected ? T.goldDim : T.surface,
    cursor: "pointer",
    transition: "all 0.25s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minHeight: 72,
  }),
  btnPrimary: (disabled: boolean): CSSProperties => ({
    width: "100%",
    padding: "14px 32px",
    borderRadius: 12,
    border: "none",
    background: disabled ? T.gold : `linear-gradient(135deg, ${T.gold}, #B8912E)`,
    color: T.bg,
    fontFamily: font.outfit,
    fontWeight: 600,
    fontSize: 15,
    letterSpacing: "0.02em",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.3 : 1,
    transition: "all 0.3s ease",
    boxShadow: disabled ? "none" : `0 0 20px ${T.goldGlow}`,
  }),
  btnSecondary: {
    padding: "14px 24px",
    borderRadius: 12,
    border: `1.5px solid ${T.border}`,
    background: "transparent",
    color: T.gold,
    fontFamily: font.outfit,
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
    transition: "all 0.3s ease",
  } as CSSProperties,
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: `1.5px solid ${T.border}`,
    background: T.surface,
    color: T.text,
    fontFamily: font.outfit,
    fontWeight: 400,
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s ease",
  } as CSSProperties,
};

// ─── Checkmark SVG ───────────────────────────────────────────────
function Check() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={T.bg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

// ─── Progress bar (segmented) ────────────────────────────────────
function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div style={{ display: "flex", gap: 5, maxWidth: 340, width: "100%", margin: "0 auto" }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 3,
            borderRadius: 2,
            background: i < current ? T.gold : "rgba(255,255,255,0.07)",
            boxShadow: i < current ? `0 0 8px ${T.goldGlow}` : "none",
            transition: "background 0.5s ease, box-shadow 0.5s ease",
          }}
        />
      ))}
    </div>
  );
}

// ─── Header ──────────────────────────────────────────────────────
function Header({
  step,
  total,
  onBack,
}: {
  step: number;
  total: number;
  onBack: () => void;
}) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        padding: "16px 20px 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg}ee 60%, transparent 100%)`,
      }}
    >
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: T.textDim,
          cursor: "pointer",
          padding: 4,
          fontSize: 18,
          opacity: step > 0 ? 1 : 0,
          pointerEvents: step > 0 ? "auto" : "none",
        }}
      >
        ←
      </button>
      <span
        style={{
          fontFamily: font.cinzel,
          fontWeight: 700,
          fontSize: 11,
          color: T.gold,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        Chess Finder
      </span>
      <span
        style={{
          fontFamily: font.outfit,
          fontWeight: 400,
          fontSize: 12,
          color: T.textDim,
          minWidth: 28,
          textAlign: "right",
        }}
      >
        {step + 1}/{total}
      </span>
    </div>
  );
}

// ─── RadioCard list ──────────────────────────────────────────────
function RadioCards({
  options,
  value,
  onChange,
  autoAdvance,
}: {
  options: { label: string; sub?: string }[];
  value: string;
  onChange: (v: string) => void;
  autoAdvance?: () => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {options.map((opt) => {
        const sel = value === opt.label;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => {
              onChange(opt.label);
              if (autoAdvance) setTimeout(autoAdvance, 400);
            }}
            style={s.card(sel)}
          >
            <div>
              <div style={s.cardLabel(sel)}>{opt.label}</div>
              {opt.sub && <div style={s.cardSub(sel)}>{opt.sub}</div>}
            </div>
            <div style={s.indicator(sel)}>{sel && <Check />}</div>
          </button>
        );
      })}
    </div>
  );
}

// ─── PitchRadioCards (with reject branch) ────────────────────────
function PitchRadioCards({
  options,
  value,
  onChange,
  onAdvance,
  onReject,
  rejectKey,
}: {
  options: { key: string; label: string; sub?: string }[];
  value: string;
  onChange: (v: string) => void;
  onAdvance: () => void;
  onReject: () => void;
  rejectKey: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
      {options.map((opt) => {
        const sel = value === opt.label;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => {
              onChange(opt.label);
              if (opt.key === rejectKey) {
                setTimeout(onReject, 400);
              } else {
                setTimeout(onAdvance, 400);
              }
            }}
            style={s.card(sel)}
          >
            <div>
              <div style={s.cardLabel(sel)}>{opt.label}</div>
              {opt.sub && <div style={s.cardSub(sel)}>{opt.sub}</div>}
            </div>
            <div style={s.indicator(sel)}>{sel && <Check />}</div>
          </button>
        );
      })}
    </div>
  );
}

// ─── ChipGrid (multi-select) ────────────────────────────────────
function ChipGrid({
  options,
  selected,
  onToggle,
}: {
  options: { label: string; icon: string }[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {options.map((opt) => {
        const sel = selected.includes(opt.label);
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => onToggle(opt.label)}
            style={s.chip(sel)}
          >
            <span style={{ fontSize: 24 }}>{opt.icon}</span>
            <span
              style={{
                fontFamily: font.outfit,
                fontWeight: 500,
                fontSize: 12,
                color: sel ? T.gold : T.textDim,
                transition: "color 0.2s ease",
              }}
            >
              {opt.label}
            </span>
            {sel && (
              <div
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: T.gold,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke={T.bg} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Slider ──────────────────────────────────────────────────────
function Slider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          fontFamily: font.outfit,
          fontWeight: 400,
          fontSize: 13,
          color: T.textDim,
          width: 80,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <input
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ flex: 1 }}
      />
      <span
        style={{
          fontFamily: font.outfit,
          fontWeight: 600,
          fontSize: 15,
          color: value > 0 ? T.gold : T.textDim,
          width: 28,
          textAlign: "right",
        }}
      >
        {value}
      </span>
    </div>
  );
}

// ─── App Screenshot ──────────────────────────────────────────────
function AppScreenshot({ size = "small", caption, expandable = false, locale }: { size?: "small" | "large"; caption?: string; expandable?: boolean; locale: Locale }) {
  const [expanded, setExpanded] = useState(false);
  const h = size === "small" ? 160 : 240;
  const tx = i18n[locale];
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div
          onClick={expandable ? () => setExpanded(true) : undefined}
          style={{
            borderRadius: 14,
            overflow: "hidden",
            border: `2px solid ${T.border}`,
            boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${T.goldGlow}`,
            height: h,
            width: h * 0.52,
            cursor: expandable ? "zoom-in" : "default",
            transition: "transform 0.2s ease",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/screenshot.png"
            alt="Chess Finder App"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }}
          />
        </div>
        {expandable && !expanded && (
          <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 11, color: T.gold, textAlign: "center", opacity: 0.7 }}>
            {tx.tapToEnlarge}
          </p>
        )}
        {caption && (
          <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 11, color: T.textDim, fontStyle: "italic", textAlign: "center", maxWidth: 220 }}>
            {caption}
          </p>
        )}
      </div>

      {/* Fullscreen overlay */}
      {expanded && (
        <div
          onClick={() => setExpanded(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
            animation: "fadeUp 0.3s ease",
            padding: 24,
          }}
        >
          <div style={{ position: "relative", maxHeight: "85vh", borderRadius: 18, overflow: "hidden", border: `2px solid ${T.border}`, boxShadow: `0 0 40px ${T.goldGlow}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/screenshot.png"
              alt="Chess Finder App"
              style={{ height: "85vh", width: "auto", display: "block" }}
            />
          </div>
          <span style={{ position: "absolute", top: 20, right: 24, color: T.textDim, fontSize: 13, fontFamily: font.outfit }}>
            {tx.tapToClose}
          </span>
        </div>
      )}
    </>
  );
}

// ─── Share / Copy Link Button ────────────────────────────────────
function sendEvent(action: string) {
  if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ _event: action }),
  }).catch(() => {});
}

function CopyLinkButton({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const tx = i18n[locale];

  const copyLink = async () => {
    const surveyUrl = "https://checkandmate-survey.vercel.app/";
    try {
      await navigator.clipboard.writeText(surveyUrl);
    } catch {
      const input = document.createElement("input");
      input.value = surveyUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    sendEvent("clicked_share");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copyLink}
      style={{
        ...s.btnSecondary,
        width: "100%",
        maxWidth: 320,
        textAlign: "center",
        ...(copied
          ? {
              color: T.green,
              background: "rgba(74,222,128,0.15)",
              borderColor: "rgba(74,222,128,0.3)",
            }
          : {}),
      }}
    >
      {copied ? tx.linkCopied : tx.copyLink}
    </button>
  );
}

// ─── Community message block ─────────────────────────────────────
function CommunityBlock({ locale }: { locale: Locale }) {
  const tx = i18n[locale];
  return (
    <div
      style={{
        border: `1.5px solid ${T.border}`,
        borderRadius: 14,
        padding: "16px 20px",
        width: "100%",
      }}
    >
      <p
        style={{
          fontFamily: font.outfit,
          fontWeight: 400,
          fontSize: 13,
          color: T.text,
          lineHeight: 1.6,
        }}
      >
        {tx.communityMsg}
      </p>
    </div>
  );
}

// ─── Discover Button (avec modale d'explication) ─────────────────
function DiscoverButton({ locale }: { locale: Locale }) {
  const [showModal, setShowModal] = useState(false);
  const tx = i18n[locale];

  return (
    <>
      <button
        type="button"
        onClick={() => setShowModal(true)}
        style={{
          ...s.btnSecondary,
          textAlign: "center",
          width: "100%",
        }}
      >
        {tx.discoverBtn}
      </button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            animation: "fadeUp 0.3s ease",
          }}
        >
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 18,
              padding: "28px 24px",
              maxWidth: 340,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div style={{ textAlign: "center", fontSize: 40 }}>👋</div>
            <h3 style={{ fontFamily: font.cinzel, fontWeight: 700, fontSize: 20, color: T.text, textAlign: "center" }}>
              {tx.discoverWelcome}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>1️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  {tx.discoverStep1a}<span style={{ color: T.gold, fontWeight: 600 }}>{tx.discoverStep1b}</span>{tx.discoverStep1c}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>2️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  {tx.discoverStep2a}<span style={{ color: T.gold, fontWeight: 600 }}>{tx.discoverStep2b}</span>{tx.discoverStep2c}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  {tx.discoverStep3a}<span style={{ color: T.gold, fontWeight: 600 }}>{tx.discoverStep3b}</span>{tx.discoverStep3c}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>3️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  {tx.discoverStep4a}<span style={{ color: T.gold, fontWeight: 600 }}>{tx.discoverStep4b}</span>{tx.discoverStep4c}
                </p>
              </div>
            </div>

            <a
              href="https://checkandmate.vercel.app/fr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sendEvent("clicked_discover")}
              style={{
                ...s.btnPrimary(false),
                display: "block",
                textAlign: "center",
                textDecoration: "none",
                marginTop: 4,
              }}
            >
              {tx.discoverGo}
            </a>

            <button
              type="button"
              onClick={() => setShowModal(false)}
              style={{
                background: "none",
                border: "none",
                color: T.textDim,
                fontFamily: font.outfit,
                fontSize: 12,
                cursor: "pointer",
                padding: 4,
              }}
            >
              {tx.discoverClose}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Ambient glow ────────────────────────────────────────────────
function AmbientGlow() {
  return (
    <div
      style={{
        position: "fixed",
        top: -100,
        left: "50%",
        transform: "translateX(-50%)",
        width: 400,
        height: 400,
        background: "radial-gradient(circle, rgba(212,168,67,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

// ─── Main Survey ─────────────────────────────────────────────────
export default function Survey() {
  const [locale, setLocale] = useState<Locale | null>(null);
  const [step, setStep] = useState(-1); // -1 = welcome
  const [data, setData] = useState<FormData>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [earlyExit, setEarlyExit] = useState(false);
  const [wantIRLKey, setWantIRLKey] = useState(""); // key from WANT_MORE_IRL
  const [recordKey, setRecordKey] = useState(""); // key from RECORD_OPTIONS

  const setDone = (_v: boolean) => {}; // kept for StepCallbacks compatibility
  const [error, setError] = useState("");
  const [dir, setDir] = useState(1);
  const [animKey, setAnimKey] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const update = <K extends keyof FormData>(key: K, val: FormData[K]) =>
    setData((d) => ({ ...d, [key]: val }));

  const updateHabit = (key: keyof FormData["habits"], val: number) =>
    setData((d) => ({ ...d, habits: { ...d.habits, [key]: val } }));

  const toggleList = (key: "spots" | "when" | "missing" | "recordFeature", val: string) => {
    setData((d) => {
      const current = d[key];
      // "Tout ça !" / "All of the above!" selects all others
      if (key === "recordFeature") {
        const features = getRecordFeatures(locale!);
        const allOption = features.find((f) => f.key === ALL_FEATURES_KEY);
        if (allOption && val === allOption.label) {
          const allLabels = features.map((f) => f.label);
          const allSelected = allLabels.every((l) => current.includes(l));
          return { ...d, [key]: allSelected ? [] : allLabels };
        }
        // Deselect "all" when toggling individual items
        const allLabel = allOption?.label;
        const filtered = allLabel ? current.filter((v) => v !== allLabel) : current;
        const toggled = filtered.includes(val) ? filtered.filter((v) => v !== val) : [...filtered, val];
        return { ...d, [key]: toggled };
      }
      const toggled = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
      return { ...d, [key]: toggled };
    });
  };

  const steps = locale ? buildSteps(locale, data, wantIRLKey, recordKey) : [];
  const totalSteps = steps.length;

  const rejectAndSubmit = () => {
    setEarlyExit(true);
    setHistory((h) => [...h, step]);
    setDir(1);
    const recapIdx = steps.findIndex((st) => st.id === "recap");
    if (recapIdx >= 0) {
      setStep(recapIdx);
      setAnimKey((k) => k + 1);
    }
  };

  const next = () => {
    if (step < totalSteps - 1) {
      setHistory((h) => [...h, step]);
      setDir(1);
      setStep((s) => s + 1);
      setAnimKey((k) => k + 1);
    }
  };
  const prev = () => {
    if (history.length > 0) {
      const prevStep = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setDir(-1);
      setStep(prevStep);
      setAnimKey((k) => k + 1);
    } else if (step >= 0) {
      setDir(-1);
      setStep(-1);
      setAnimKey((k) => k + 1);
    }
  };

  const submit = async () => {
    setSubmitting(true);
    setError("");
    try {
      if (!GOOGLE_SCRIPT_URL.startsWith("http")) {
        console.warn("[Survey] Google Script URL not configured yet");
        return;
      }
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error("Erreur réseau");
    } catch {
      console.warn("[Survey] Failed to submit data");
    } finally {
      setSubmitting(false);
    }
  };

  // Scroll to top on step change
  useEffect(() => {
    containerRef.current?.scrollTo(0, 0);
  }, [step]);

  // ─── Language selection screen ─────────────────────────────────
  if (!locale) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
          background: T.bg,
        }}
      >
        <AmbientGlow />
        <div
          style={{
            ...s.content,
            alignItems: "center",
            textAlign: "center",
            gap: 36,
            animation: "welcomeIn 0.7s cubic-bezier(.4,0,.2,1)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Logo */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "scale(1.5)",
                background: "rgba(212,168,67,0.1)",
                borderRadius: "50%",
                filter: "blur(24px)",
              }}
            />
            <div
              style={{
                position: "relative",
                width: 80,
                height: 80,
                border: "1px solid rgba(212,168,67,0.4)",
                borderRadius: 20,
                transform: "rotate(45deg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: T.bg,
              }}
            >
              <span style={{ color: T.gold, fontSize: 32, transform: "rotate(-45deg)" }}>♚</span>
            </div>
          </div>

          <h1
            style={{
              fontFamily: font.cinzel,
              fontWeight: 700,
              fontSize: 28,
              color: T.text,
              letterSpacing: "0.04em",
            }}
          >
            CHESS<span style={{ color: T.gold }}>.</span>FINDER
          </h1>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
            <button
              type="button"
              onClick={() => setLocale("fr")}
              style={{ ...s.btnPrimary(false), display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
            >
              <span style={{ fontSize: 20 }}>🇫🇷</span> Français
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              style={{ ...s.btnPrimary(false), display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
            >
              <span style={{ fontSize: 20 }}>🇬🇧</span> English
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tx = i18n[locale];
  const current = step >= 0 ? steps[step] : null;
  const canNext = current?.validate(data) ?? false;

  // ─── Rejected screen (pas intéressé) → submit + merci + partage
  if (rejected) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", background: T.bg }}>
        <AmbientGlow />
        <div
          style={{
            ...s.content,
            alignItems: "center",
            textAlign: "center",
            gap: 18,
            animation: "welcomeIn 0.7s cubic-bezier(.4,0,.2,1)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 4 }}>🏆</div>
          <h2 style={{ ...s.title, fontSize: 26 }}>{tx.thanksTitle}</h2>
          <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 14, color: T.text, lineHeight: 1.5, maxWidth: 280 }}>
            {tx.thanksText}
          </p>

          <AppScreenshot size="small" expandable caption={tx.screenshotThankCaption} locale={locale} />

          <CommunityBlock locale={locale} />

          <CopyLinkButton locale={locale} />

          <div
            style={{
              width: "100%",
              height: 1,
              background: `linear-gradient(90deg, transparent, ${T.border}, transparent)`,
            }}
          />

          <DiscoverButton locale={locale} />
        </div>
      </div>
    );
  }

  // ─── Welcome screen ─────────────────────────────────────────
  if (step === -1) {
    return (
      <div
        onClick={() => { setDir(1); setStep(0); setAnimKey((k) => k + 1); }}
        style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", padding: "40px 24px", background: T.bg, overflow: "auto", cursor: "pointer" }}
      >
        <AmbientGlow />
        <div
          style={{
            ...s.content,
            alignItems: "center",
            textAlign: "center",
            gap: 28,
            animation: "welcomeIn 0.7s cubic-bezier(.4,0,.2,1)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Logo */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "scale(1.5)",
                background: "rgba(212,168,67,0.1)",
                borderRadius: "50%",
                filter: "blur(24px)",
              }}
            />
            <div
              style={{
                position: "relative",
                width: 80,
                height: 80,
                border: "1px solid rgba(212,168,67,0.4)",
                borderRadius: 20,
                transform: "rotate(45deg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: T.bg,
              }}
            >
              <span style={{ color: T.gold, fontSize: 32, transform: "rotate(-45deg)" }}>♚</span>
            </div>
          </div>

          <div>
            <h1
              style={{
                fontFamily: font.cinzel,
                fontWeight: 700,
                fontSize: 28,
                color: T.text,
                letterSpacing: "0.04em",
              }}
            >
              CHESS<span style={{ color: T.gold }}>.</span>FINDER
            </h1>
            <p
              style={{
                fontFamily: font.outfit,
                fontWeight: 400,
                fontSize: 10,
                color: T.textDim,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                marginTop: 6,
              }}
            >
              {tx.strategicSurvey}
            </p>
          </div>

          <p
            style={{
              fontFamily: font.outfit,
              fontWeight: 300,
              fontSize: 14,
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.6,
              maxWidth: 260,
            }}
          >
            {tx.helpCreate}{" "}
            <span style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
              {tx.appConnects}
            </span>
            .<br />
            <span style={{ color: "rgba(255,255,255,0.2)" }}>
              {totalSteps} questions · 3 min
            </span>
          </p>

          <AppScreenshot size="small" caption={tx.screenshotCaption} locale={locale} />

          <div style={{ width: "100%", position: "relative", zIndex: 50 }}>
            <button
              type="button"
              onClick={() => { setDir(1); setStep(0); setAnimKey((k) => k + 1); }}
              style={{ ...s.btnPrimary(false), display: "block", width: "100%", textAlign: "center", cursor: "pointer" }}
            >
              {tx.letsGo}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Survey steps ───────────────────────────────────────────
  return (
    <div style={{ position: "relative", width: "100vw", minHeight: "100vh", overflow: "auto", background: T.bg }}>
      <AmbientGlow />
      <Header step={step} total={totalSteps} onBack={prev} />

      {/* Progress */}
      <div style={{ position: "fixed", top: 50, left: 0, right: 0, zIndex: 9, padding: "0 20px" }}>
        <ProgressBar current={step + 1} total={totalSteps} />
      </div>

      {/* Screen */}
      <div
        key={animKey}
        ref={containerRef}
        style={{
          ...s.screen,
          animation: `${dir > 0 ? "slideInRight" : "slideInLeft"} 0.45s cubic-bezier(.4,0,.2,1)`,
          zIndex: 1,
        }}
      >
        <div style={s.content}>
          <h2 style={s.title}>{current!.title}</h2>
          {current!.subtitle && <p style={s.subtitle}>{current!.subtitle}</p>}

          {current!.render(data, update, updateHabit, toggleList, {
            next,
            setRejected,
            setDone,
            submit,
            submitting,
            rejectAndSubmit,
            earlyExit,
            setWantIRLKey,
            setRecordKey,
            locale,
          })}

          {error && (
            <p style={{ color: "#f87171", fontSize: 13, textAlign: "center" }}>{error}</p>
          )}

          {/* Navigation buttons */}
          {current!.showButton && (
            step < totalSteps - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canNext}
                style={s.btnPrimary(!canNext)}
              >
                {tx.continue}
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={submitting}
                style={s.btnPrimary(submitting)}
              >
                {submitting ? tx.sending : tx.submitBtn}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Step definitions ────────────────────────────────────────────
type StepCallbacks = {
  next: () => void;
  setRejected: (v: boolean) => void;
  setDone: (v: boolean) => void;
  submit: () => Promise<void>;
  submitting: boolean;
  rejectAndSubmit: () => void;
  earlyExit: boolean;
  setWantIRLKey: (k: string) => void;
  setRecordKey: (k: string) => void;
  locale: Locale;
};

type StepDef = {
  id: string;
  title: string;
  subtitle?: string;
  showButton: boolean;
  validate: (d: FormData) => boolean;
  render: (
    d: FormData,
    update: <K extends keyof FormData>(key: K, val: FormData[K]) => void,
    updateHabit: (key: keyof FormData["habits"], val: number) => void,
    toggleList: (key: "spots" | "when" | "missing" | "recordFeature", val: string) => void,
    cb: StepCallbacks
  ) => React.ReactNode;
};

function buildSteps(locale: Locale, data: FormData, wantIRLKey: string, recordKey: string): StepDef[] {
  const tx = i18n[locale];

  const steps: StepDef[] = [
    // 0. Localisation + Âge
    {
      id: "about",
      title: tx.step0Title,
      subtitle: tx.step0Sub,
      showButton: true,
      validate: () => true,
      render: (d, up) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.textDim }}>
              {tx.whereDoYouLive} <span style={{ fontWeight: 300, fontSize: 11, fontStyle: "italic" }}>{tx.cityHint}</span>
            </span>
            <input
              type="text"
              value={d.location}
              onChange={(e) => up("location", e.target.value)}
              placeholder={tx.locationPlaceholder}
              style={s.input}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.textDim }}>
              {tx.ageRange}
            </span>
            <RadioCards
              options={getAgeOptions(locale)}
              value={d.age}
              onChange={(v) => up("age", v)}
            />
          </div>
        </div>
      ),
    },
    // 1. Niveau
    {
      id: "level",
      title: tx.levelTitle,
      showButton: false,
      validate: (d) => d.level !== "",
      render: (d, up, _uh, _tl, cb) => (
        <RadioCards
          options={getLevels(locale)}
          value={d.level}
          onChange={(v) => up("level", v)}
          autoAdvance={cb.next}
        />
      ),
    },
    // 2. Fréquence
    {
      id: "freq",
      title: tx.freqTitle,
      showButton: false,
      validate: (d) => d.freq !== "",
      render: (d, up, _uh, _tl, cb) => (
        <RadioCards
          options={getFrequencies(locale)}
          value={d.freq}
          onChange={(v) => up("freq", v)}
          autoAdvance={cb.next}
        />
      ),
    },
    // 3. Habitudes (sliders)
    {
      id: "habits",
      title: tx.habitsTitle,
      subtitle: tx.habitsSub,
      showButton: true,
      validate: () => true,
      render: (d, _up, updateHabit) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Slider label={tx.sliderOnline} value={d.habits.online} onChange={(v) => updateHabit("online", v)} />
          <Slider label={tx.sliderTerrace} value={d.habits.terrasse} onChange={(v) => updateHabit("terrasse", v)} />
          <Slider label={tx.sliderClub} value={d.habits.club} onChange={(v) => updateHabit("club", v)} />
          <Slider label={tx.sliderHome} value={d.habits.home} onChange={(v) => updateHabit("home", v)} />
        </div>
      ),
    },
    // 4. Plateforme
    {
      id: "platform",
      title: tx.platformTitle,
      subtitle: tx.multipleChoice,
      showButton: true,
      validate: (d) => d.platform !== "",
      render: (d, up) => (
        <ChipGrid
          options={getPlatforms(locale)}
          selected={d.platform ? [d.platform] : []}
          onToggle={(v) => up("platform", v)}
        />
      ),
    },
    // 5. Envie IRL
    {
      id: "wantIRL",
      title: tx.wantIRLTitle,
      showButton: false,
      validate: (d) => d.wantMoreIRL !== "",
      render: (d, up, _uh, _tl, cb) => {
        const options = getWantMoreIRL(locale);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {options.map((opt) => {
              const sel = d.wantMoreIRL === opt.label;
              const isExit = opt.key === WANT_IRL_EXIT_KEY;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    up("wantMoreIRL", opt.label);
                    cb.setWantIRLKey(opt.key);
                    if (isExit) {
                      setTimeout(() => cb.rejectAndSubmit(), 400);
                    } else {
                      setTimeout(() => cb.next(), 400);
                    }
                  }}
                  style={s.card(sel)}
                >
                  <div>
                    <div style={s.cardLabel(sel)}>{opt.label}</div>
                    {opt.sub && <div style={s.cardSub(sel)}>{opt.sub}</div>}
                  </div>
                  <div style={s.indicator(sel)}>{sel && <Check />}</div>
                </button>
              );
            })}
          </div>
        );
      },
    },
    // 6. Ce qui manque
    {
      id: "missing",
      title: tx.missingTitle,
      subtitle: tx.multipleChoice,
      showButton: true,
      validate: (d) => d.missing.length > 0 || d.missingOther.length > 0,
      render: (d, up, _uh, toggleList, cb) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <ChipGrid
            options={getMissingOptions(locale)}
            selected={d.missing}
            onToggle={(v) => toggleList("missing", v)}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 12, color: T.textDim, fontStyle: "italic" }}>
              {tx.otherReason}
            </span>
            <input
              type="text"
              value={d.missingOther}
              onChange={(e) => up("missingOther", e.target.value)}
              placeholder={tx.tellUs}
              style={s.input}
            />
          </div>
          {wantIRLKey === WANT_IRL_EXIT_KEY && (
            <button
              type="button"
              onClick={() => cb.rejectAndSubmit()}
              style={{
                ...s.btnSecondary,
                fontSize: 12,
                marginTop: 4,
                width: "100%",
                textAlign: "center",
              }}
            >
              {tx.notInterested}
            </button>
          )}
        </div>
      ),
    },
    // 7. Pitch (avec screenshot + branche rejet)
    {
      id: "pitch",
      title: tx.pitchTitle,
      subtitle: tx.pitchSub,
      showButton: false,
      validate: (d) => d.pitchIRL !== "",
      render: (d, up, _uh, _tl, cb) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", width: "100%" }}>
            <AppScreenshot size="small" locale={locale} />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  background: T.goldDim,
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  padding: "12px 14px",
                  textAlign: "center",
                }}
              >
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 12, color: T.text, lineHeight: 1.4 }}>
                  <span style={{ color: T.gold, fontWeight: 600 }}>{tx.pitchHeatmap}</span> {tx.pitchDesc1}{" "}
                  <span style={{ color: T.gold, fontWeight: 600 }}>{tx.pitchSeries}</span> {tx.pitchDesc2}{" "}
                  <span style={{ color: T.gold, fontWeight: 600 }}>{tx.pitchRegulars}</span> {tx.pitchDesc3}
                </p>
                <p style={{ fontFamily: font.outfit, fontWeight: 600, fontSize: 13, color: T.gold, marginTop: 8 }}>
                  {tx.pitchKing}
                </p>
              </div>
            </div>
          </div>
          <PitchRadioCards
            options={getPitchOptions(locale)}
            value={d.pitchIRL}
            onChange={(v) => up("pitchIRL", v)}
            onAdvance={cb.next}
            onReject={() => cb.rejectAndSubmit()}
            rejectKey={PITCH_REJECT_KEY}
          />
        </div>
      ),
    },
    // 8. Spots
    {
      id: "spots",
      title: tx.spotsTitle,
      subtitle: tx.multipleChoice,
      showButton: true,
      validate: (d) => d.spots.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={getSpotOptions(locale)}
          selected={d.spots}
          onToggle={(v) => toggleList("spots", v)}
        />
      ),
    },
    // 9. Quand
    {
      id: "when",
      title: tx.whenTitle,
      subtitle: tx.multipleChoice,
      showButton: true,
      validate: (d) => d.when.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={getWhenOptions(locale)}
          selected={d.when}
          onToggle={(v) => toggleList("when", v)}
        />
      ),
    },
    // 10. Enregistrement
    {
      id: "record",
      title: tx.recordTitle,
      showButton: false,
      validate: (d) => d.wantRecord !== "",
      render: (d, up, _uh, _tl, cb) => {
        const options = getRecordOptions(locale);
        return (
          <RadioCards
            options={options}
            value={d.wantRecord}
            onChange={(v) => {
              up("wantRecord", v);
              const opt = options.find((o) => o.label === v);
              if (opt) cb.setRecordKey(opt.key);
            }}
            autoAdvance={cb.next}
          />
        );
      },
    },
  ];

  // 11. Feature record (conditionnel)
  if (RECORD_YES_KEYS.includes(recordKey)) {
    steps.push({
      id: "recordFeatures",
      title: tx.recordFeatTitle,
      subtitle: tx.multipleChoice,
      showButton: true,
      validate: (d) => d.recordFeature.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={getRecordFeatures(locale)}
          selected={d.recordFeature}
          onToggle={(v) => toggleList("recordFeature", v)}
        />
      ),
    });
  }

  // 12. Analyse IA
  steps.push({
    id: "analysis",
    title: tx.analysisTitle,
    showButton: false,
    validate: (d) => d.analysis !== "",
    render: (d, up, _uh, _tl, cb) => (
      <RadioCards
        options={getAnalysisOptions(locale)}
        value={d.analysis}
        onChange={(v) => up("analysis", v)}
        autoAdvance={cb.next}
      />
    ),
  });

  // 13. Échiquier
  steps.push({
    id: "board",
    title: tx.boardTitle,
    showButton: false,
    validate: (d) => d.board !== "",
    render: (d, up, _uh, _tl, cb) => (
      <RadioCards
        options={getBoardOptions(locale)}
        value={d.board}
        onChange={(v) => up("board", v)}
        autoAdvance={cb.next}
      />
    ),
  });

  // 14. Récapitulatif + email + envoi
  steps.push({
    id: "recap",
    title: tx.recapTitle,
    subtitle: tx.recapSub,
    showButton: false,
    validate: () => true,
    render: (d, up, _uh, _tl, cb) => {
      const txL = i18n[cb.locale];
      const lines: { q: string; a: string }[] = [
        { q: txL.qLocation, a: d.location },
        { q: txL.qAge, a: d.age },
        { q: txL.qLevel, a: d.level },
        { q: txL.qFreq, a: d.freq },
        { q: txL.qOnline, a: `${d.habits.online}/10` },
        { q: txL.qTerrace, a: `${d.habits.terrasse}/10` },
        { q: txL.qClub, a: `${d.habits.club}/10` },
        { q: txL.qHome, a: `${d.habits.home}/10` },
        { q: txL.qPlatform, a: d.platform },
        { q: txL.qIRL, a: d.wantMoreIRL },
        { q: txL.qBarriers, a: [...d.missing, d.missingOther].filter(Boolean).join(", ") },
        { q: txL.qAppInterest, a: d.pitchIRL },
        { q: txL.qSpots, a: d.spots.join(", ") },
        { q: txL.qAvail, a: d.when.join(", ") },
        { q: txL.qRecord, a: d.wantRecord },
      ];
      if (d.recordFeature.length > 0) {
        lines.push({ q: txL.qFeatures, a: d.recordFeature.join(", ") });
      }
      lines.push(
        { q: txL.qAnalysis, a: d.analysis },
        { q: txL.qBoard, a: d.board },
      );

      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Recap card */}
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              padding: "14px 16px",
              maxHeight: 240,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {lines.filter((l) => l.a).map((l) => (
              <div key={l.q} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 12, color: T.textDim, flexShrink: 0 }}>
                  {l.q}
                </span>
                <span style={{ fontFamily: font.outfit, fontWeight: 500, fontSize: 12, color: T.gold, textAlign: "right", wordBreak: "break-word" }}>
                  {l.a}
                </span>
              </div>
            ))}
          </div>

          {/* Email — beta signup (requirement 2) */}
          <div
            style={{
              background: T.goldDim,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <p style={{ fontFamily: font.outfit, fontWeight: 500, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
              {txL.emailBeta}
            </p>
            <input
              type="email"
              value={d.email}
              onChange={(e) => up("email", e.target.value)}
              placeholder={txL.emailPlaceholder}
              style={{ ...s.input, fontSize: 14 }}
            />
            <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 11, color: T.textDim, fontStyle: "italic" }}>
              {txL.emailNoSpam}
            </p>
          </div>

          {/* Bouton envoyer */}
          <button
            type="button"
            onClick={async () => {
              await cb.submit();
              if (cb.earlyExit) {
                cb.setRejected(true);
              } else {
                cb.next();
              }
            }}
            disabled={cb.submitting}
            style={s.btnPrimary(cb.submitting)}
          >
            {cb.submitting ? txL.sending : txL.submitBtn}
          </button>
        </div>
      );
    },
  });

  // 15. Merci + Partage + communauté + lien vers l'app
  steps.push({
    id: "thanks",
    title: tx.thanksTitle,
    showButton: false,
    validate: () => true,
    render: (_d, _up, _uh, _tl, cb) => {
      const txL = i18n[cb.locale];
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center", textAlign: "center" }}>
          <div style={{ fontSize: 56, marginBottom: 4 }}>🏆</div>
          <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 14, color: T.text, lineHeight: 1.5, maxWidth: 280 }}>
            {txL.thanksText}
          </p>

          <AppScreenshot size="small" expandable caption={txL.screenshotThankCaption} locale={cb.locale} />

          {/* Bloc communauté (requirement 3) */}
          <CommunityBlock locale={cb.locale} />

          {/* Bouton copier lien (requirement 3) */}
          <CopyLinkButton locale={cb.locale} />

          <div
            style={{
              width: "100%",
              height: 1,
              background: `linear-gradient(90deg, transparent, ${T.border}, transparent)`,
            }}
          />

          {/* Lien vers l'app */}
          <DiscoverButton locale={cb.locale} />
          <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 11, color: "rgba(255,255,255,0.15)" }}>
            {txL.freeSignup}
          </p>
        </div>
      );
    },
  });

  return steps;
}
