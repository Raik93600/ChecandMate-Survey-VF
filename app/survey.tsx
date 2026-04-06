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

// ─── Data ────────────────────────────────────────────────────────
const AGE_OPTIONS = [
  { label: "Moins de 18 ans", sub: "Jeune talent" },
  { label: "18–25 ans", sub: "" },
  { label: "26–35 ans", sub: "" },
  { label: "36–50 ans", sub: "" },
  { label: "50+ ans", sub: "L'expérience parle" },
];

const LEVELS = [
  { label: "Débutant", sub: "Je connais les règles" },
  { label: "Intermédiaire", sub: "Je joue régulièrement" },
  { label: "Avancé", sub: "1500+ Elo" },
  { label: "Expert", sub: "2000+ Elo" },
];

const FREQUENCIES = [
  { label: "Tous les jours", sub: "Addiction assumée" },
  { label: "Plusieurs fois par semaine", sub: "Habitué solide" },
  { label: "Une fois par semaine", sub: "Rendez-vous hebdo" },
  { label: "Quelques fois par mois", sub: "Quand l'occasion se présente" },
  { label: "Rarement", sub: "De temps en temps" },
];

const PLATFORMS = [
  { label: "Chess.com", icon: "♟" },
  { label: "Lichess", icon: "♞" },
  { label: "Les deux", icon: "♜" },
  { label: "Autre", icon: "♝" },
  { label: "Aucune (IRL only)", icon: "♚" },
];

const WANT_MORE_IRL = [
  { label: "Oui, carrément !", sub: "Je suis chaud" },
  { label: "Oui, si c'est facile", sub: "Pas de prise de tête" },
  { label: "Bof, je préfère en ligne", sub: "Le canapé c'est bien" },
  { label: "Non merci", sub: "Pas mon truc" },
];

const MISSING_OPTIONS = [
  { label: "Pas d'adversaire disponible", icon: "👤" },
  { label: "Pas de lieu adapté", icon: "📍" },
  { label: "Pas le temps", icon: "⏰" },
  { label: "Je ne connais personne qui joue", icon: "🤷" },
  { label: "Trop loin des clubs", icon: "🚶" },
  { label: "Pas de matériel", icon: "♟" },
];

const PITCH_OPTIONS = [
  { label: "J'installerais direct !", sub: "Day one user" },
  { label: "Intéressant, je testerais", sub: "Curieux" },
  { label: "Pourquoi pas", sub: "Sans pression" },
  { label: "Pas pour moi", sub: "Je passe" },
];

const SPOT_OPTIONS = [
  { label: "Parcs / jardins", icon: "🌳" },
  { label: "Cafés", icon: "☕" },
  { label: "Bars", icon: "🍻" },
  { label: "Places publiques", icon: "🏛" },
  { label: "Clubs d'échecs", icon: "♟" },
  { label: "Bibliothèques", icon: "📚" },
];

const WHEN_OPTIONS = [
  { label: "Semaine — matin", icon: "🌅" },
  { label: "Semaine — midi", icon: "☀️" },
  { label: "Semaine — après-midi", icon: "🌤" },
  { label: "Semaine — soir", icon: "🌙" },
  { label: "Weekend — matin", icon: "🌅" },
  { label: "Weekend — après-midi", icon: "☀️" },
  { label: "Weekend — soir", icon: "🌙" },
];

const RECORD_OPTIONS = [
  { label: "Oui, indispensable", sub: "Je veux tout tracker" },
  { label: "Oui, ce serait un plus", sub: "Sympa sans pression" },
  { label: "Pas vraiment", sub: "Je m'en passe" },
  { label: "Non", sub: "Pas besoin" },
];

const RECORD_FEATURES = [
  { label: "Revoir mes parties", icon: "🔄" },
  { label: "Analyse par ordinateur", icon: "💻" },
  { label: "Partager avec l'adversaire", icon: "🤝" },
  { label: "Suivre ma progression", icon: "📈" },
  { label: "Tout ça !", icon: "✅" },
];

const ANALYSIS_OPTIONS = [
  { label: "Oui, ça serait incroyable", sub: "Je veux ça !" },
  { label: "Oui, pour progresser", sub: "Coach numérique" },
  { label: "Bof", sub: "Pas prioritaire" },
  { label: "Non", sub: "Je préfère analyser seul" },
];

const BOARD_OPTIONS = [
  { label: "Toujours avec moi", sub: "Prêt à dégainer" },
  { label: "Parfois", sub: "Selon l'occasion" },
  { label: "Non, je n'en ai pas", sub: "J'improvise" },
];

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
}: {
  options: { label: string; sub?: string }[];
  value: string;
  onChange: (v: string) => void;
  onAdvance: () => void;
  onReject: () => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
      {options.map((opt) => {
        const sel = value === opt.label;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => {
              onChange(opt.label);
              if (opt.label === "Pas pour moi") {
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
function AppScreenshot({ size = "small", caption, expandable = false }: { size?: "small" | "large"; caption?: string; expandable?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const h = size === "small" ? 160 : 240;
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
            Touche pour fermer
          </span>
        </div>
      )}
    </>
  );
}

// ─── Share Button ────────────────────────────────────────────────
function sendEvent(action: string) {
  if (!GOOGLE_SCRIPT_URL.startsWith("http")) return;
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ _event: action }),
  }).catch(() => {});
}

function ShareButton() {
  const [copied, setCopied] = useState(false);
  const surveyUrl = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";

  const copyLink = async () => {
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
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button onClick={copyLink} style={{ ...s.btnPrimary(false), width: "100%" }}>
      {copied ? "✓ Lien copié !" : "📋 Copier le lien du sondage"}
    </button>
  );
}

// ─── Discover Button (avec modale d'explication) ─────────────────
function DiscoverButton() {
  const [showModal, setShowModal] = useState(false);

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
        Découvrir Chess Finder →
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
              Bienvenue !
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>1️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  Tu vas <span style={{ color: T.gold, fontWeight: 600 }}>créer ton compte</span> avec ton email et un mot de passe.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>2️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  Tu recevras un <span style={{ color: T.gold, fontWeight: 600 }}>email de confirmation</span>. Clique sur le lien pour valider.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  Après avoir cliqué, la page affichera une <span style={{ color: T.gold, fontWeight: 600 }}>erreur — c&apos;est normal</span>, pas de panique !
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>3️⃣</span>
                <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.text, lineHeight: 1.5 }}>
                  Retourne sur le site, <span style={{ color: T.gold, fontWeight: 600 }}>connecte-toi</span> et remplis ton profil (quartier, niveau, disponibilités).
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
              C&apos;est parti, je m&apos;inscris !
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
              Fermer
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
  const [step, setStep] = useState(-1); // -1 = welcome
  const [data, setData] = useState<FormData>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [earlyExit, setEarlyExit] = useState(false);

  const rejectAndSubmit = () => {
    // Jump to recap step instead of submitting directly
    setEarlyExit(true);
    setHistory((h) => [...h, step]);
    setDir(1);
    const recapIdx = steps.findIndex((st) => st.title === "Récapitulatif");
    if (recapIdx >= 0) {
      setStep(recapIdx);
      setAnimKey((k) => k + 1);
    }
  };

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
      // "Tout ça !" selects all others
      if (key === "recordFeature" && val === "Tout ça !") {
        const allLabels = RECORD_FEATURES.map((f) => f.label);
        const allSelected = allLabels.every((l) => current.includes(l));
        return { ...d, [key]: allSelected ? [] : allLabels };
      }
      // Deselect "Tout ça !" when toggling individual items
      const filtered = current.filter((v) => v !== "Tout ça !");
      const toggled = filtered.includes(val) ? filtered.filter((v) => v !== val) : [...filtered, val];
      return { ...d, [key]: toggled };
    });
  };

  const steps = buildSteps(data);
  const totalSteps = steps.length;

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
      // Retourne à la dernière étape visitée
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
        // URL pas encore configurée — on skip silencieusement
        console.warn("[Survey] Google Script URL not configured yet");
        return;
      }
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Erreur réseau");
    } catch {
      // Fail silently — don't block the user
      console.warn("[Survey] Failed to submit data");
    } finally {
      setSubmitting(false);
    }
  };

  // Scroll to top on step change
  useEffect(() => {
    containerRef.current?.scrollTo(0, 0);
  }, [step]);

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
          <h2 style={{ ...s.title, fontSize: 26 }}>Merci !</h2>
          <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 14, color: T.text, lineHeight: 1.5, maxWidth: 280 }}>
            Tes réponses vont nous aider à construire la meilleure app d&apos;échecs IRL.
          </p>

          <AppScreenshot size="small" expandable caption="Voilà ce qu'on construit" />

          <div
            style={{
              background: T.goldDim,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              padding: "16px 20px",
              width: "100%",
            }}
          >
            <p style={{ fontFamily: font.outfit, fontWeight: 600, fontSize: 14, color: T.gold, marginBottom: 6 }}>
              🤝 Tu connais un joueur d&apos;échecs ?
            </p>
            <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
              Plus on est nombreux, mieux le matching fonctionne. Partage le sondage !
            </p>
          </div>

          <ShareButton />

          <DiscoverButton />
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
                border: `1px solid rgba(212,168,67,0.4)`,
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
              Sondage Stratégique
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
            Aide-nous à créer{" "}
            <span style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
              l&apos;app qui connecte les joueurs d&apos;échecs IRL
            </span>
            .<br />
            <span style={{ color: "rgba(255,255,255,0.2)" }}>
              {totalSteps} questions · 3 minutes
            </span>
          </p>

          <AppScreenshot size="small" caption="3 victoires d'affilée contre Christophe — un mardi soir au bar" />

          <div style={{ width: "100%", position: "relative", zIndex: 50 }}>
            <button
              type="button"
              onClick={() => { setDir(1); setStep(0); setAnimKey((k) => k + 1); }}
              style={{ ...s.btnPrimary(false), display: "block", width: "100%", textAlign: "center", cursor: "pointer" }}
            >
              C&apos;est parti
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

          {current!.render(data, update, updateHabit, toggleList, { next, setRejected, setDone, submit, submitting, rejectAndSubmit, earlyExit })}

          {error && (
            <p style={{ color: "#f87171", fontSize: 13, textAlign: "center" }}>{error}</p>
          )}

          {/* Navigation buttons (only for steps that don't auto-advance) */}
          {current!.showButton && (
            step < totalSteps - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canNext}
                style={s.btnPrimary(!canNext)}
              >
                Continuer
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={submitting}
                style={s.btnPrimary(submitting)}
              >
                {submitting ? "Envoi..." : "Rejoindre la bêta"}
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
};

type StepDef = {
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

function buildSteps(data: FormData): StepDef[] {
  const steps: StepDef[] = [
    // 0. Localisation + Âge (non obligatoire)
    {
      title: "Dis-nous en un peu plus sur toi",
      subtitle: "Optionnel — réponds ce que tu veux",
      showButton: true,
      validate: () => true,
      render: (d, up) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.textDim }}>
              📍 Où vis-tu ? <span style={{ fontWeight: 300, fontSize: 11, fontStyle: "italic" }}>(ville, quartier, pays…)</span>
            </span>
            <input
              type="text"
              value={d.location}
              onChange={(e) => up("location", e.target.value)}
              placeholder="ex: Luxembourg, Paris 11e, Bruxelles…"
              style={s.input}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 13, color: T.textDim }}>
              🎂 Ta tranche d&apos;âge
            </span>
            <RadioCards
              options={AGE_OPTIONS}
              value={d.age}
              onChange={(v) => up("age", v)}
            />
          </div>
        </div>
      ),
    },
    // 1. Niveau
    {
      title: "Quel est ton niveau ?",
      showButton: false,
      validate: (d) => d.level !== "",
      render: (d, up, _uh, _tl, cb) => (
        <RadioCards
          options={LEVELS}
          value={d.level}
          onChange={(v) => up("level", v)}
          autoAdvance={cb.next}
        />
      ),
    },
    // 1. Fréquence
    {
      title: "À quelle fréquence joues-tu ?",
      showButton: false,
      validate: (d) => d.freq !== "",
      render: (d, up, _uh, _tl, cb) => (
        <RadioCards
          options={FREQUENCIES}
          value={d.freq}
          onChange={(v) => up("freq", v)}
          autoAdvance={cb.next}
        />
      ),
    },
    // 2. Habitudes (sliders)
    {
      title: "Comment se répartit ton temps de jeu ?",
      subtitle: "Note de 0 à 10 selon tes habitudes",
      showButton: true,
      validate: () => true,
      render: (d, _up, updateHabit) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Slider label="En ligne" value={d.habits.online} onChange={(v) => updateHabit("online", v)} />
          <Slider label="En terrasse" value={d.habits.terrasse} onChange={(v) => updateHabit("terrasse", v)} />
          <Slider label="En club" value={d.habits.club} onChange={(v) => updateHabit("club", v)} />
          <Slider label="À la maison" value={d.habits.home} onChange={(v) => updateHabit("home", v)} />
        </div>
      ),
    },
    // 3. Plateforme
    {
      title: "Où joues-tu en ligne ?",
      subtitle: "Plusieurs choix possibles",
      showButton: true,
      validate: (d) => d.platform !== "",
      render: (d, up) => (
        <ChipGrid
          options={PLATFORMS}
          selected={d.platform ? [d.platform] : []}
          onToggle={(v) => up("platform", v)}
        />
      ),
    },
    // 4. Envie IRL — "Non merci" / "Bof" → sortie
    {
      title: "Tu aimerais jouer plus souvent en vrai ?",
      showButton: false,
      validate: (d) => d.wantMoreIRL !== "",
      render: (d, up, _uh, _tl, cb) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {WANT_MORE_IRL.map((opt) => {
            const sel = d.wantMoreIRL === opt.label;
            const isExit = opt.label === "Non merci";
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  up("wantMoreIRL", opt.label);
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
      ),
    },
    // 5. Ce qui manque + bouton "Pas intéressé"
    {
      title: "Qu'est-ce qui t'empêche de jouer plus en vrai ?",
      subtitle: "Plusieurs choix possibles",
      showButton: true,
      validate: (d) => d.missing.length > 0 || d.missingOther.length > 0,
      render: (d, up, _uh, toggleList, cb) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <ChipGrid
            options={MISSING_OPTIONS}
            selected={d.missing}
            onToggle={(v) => toggleList("missing", v)}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
            <span style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 12, color: T.textDim, fontStyle: "italic" }}>
              Autre raison ?
            </span>
            <input
              type="text"
              value={d.missingOther}
              onChange={(e) => up("missingOther", e.target.value)}
              placeholder="Dis-nous..."
              style={s.input}
            />
          </div>
          {d.wantMoreIRL === "Non merci" && (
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
              Pas intéressé
            </button>
          )}
        </div>
      ),
    },
    // 6. Pitch (avec screenshot + branche rejet)
    {
      title: "Une app qui te trouve un adversaire à ton niveau, près de toi, maintenant.",
      subtitle: "Ça te parle ?",
      showButton: false,
      validate: (d) => d.pitchIRL !== "",
      render: (d, up, _uh, _tl, cb) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", width: "100%" }}>
            <AppScreenshot size="small" />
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
                  <span style={{ color: T.gold, fontWeight: 600 }}>Heatmap</span> des créneaux,{" "}
                  <span style={{ color: T.gold, fontWeight: 600 }}>séries</span> du moment, et{" "}
                  <span style={{ color: T.gold, fontWeight: 600 }}>réguliers</span> à défier.
                </p>
                <p style={{ fontFamily: font.outfit, fontWeight: 600, fontSize: 13, color: T.gold, marginTop: 8 }}>
                  👑 Deviens le Roi du Quartier
                </p>
              </div>
            </div>
          </div>
          <PitchRadioCards
            options={PITCH_OPTIONS}
            value={d.pitchIRL}
            onChange={(v) => up("pitchIRL", v)}
            onAdvance={cb.next}
            onReject={() => cb.rejectAndSubmit()}
          />
        </div>
      ),
    },
    // 7. Spots
    {
      title: "Ton terrain de jeu idéal ?",
      subtitle: "Plusieurs choix possibles",
      showButton: true,
      validate: (d) => d.spots.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={SPOT_OPTIONS}
          selected={d.spots}
          onToggle={(v) => toggleList("spots", v)}
        />
      ),
    },
    // 8. Quand
    {
      title: "Quand es-tu le plus dispo ?",
      subtitle: "Plusieurs choix possibles",
      showButton: true,
      validate: (d) => d.when.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={WHEN_OPTIONS}
          selected={d.when}
          onToggle={(v) => toggleList("when", v)}
        />
      ),
    },
    // 9. Enregistrement
    {
      title: "Enregistrer tes parties jouées IRL ?",
      showButton: false,
      validate: (d) => d.wantRecord !== "",
      render: (d, up, _uh, _tl, cb) => (
        <RadioCards
          options={RECORD_OPTIONS}
          value={d.wantRecord}
          onChange={(v) => up("wantRecord", v)}
          autoAdvance={cb.next}
        />
      ),
    },
  ];

  // 10. Feature record (conditionnel, multi-select)
  if (data.wantRecord.startsWith("Oui")) {
    steps.push({
      title: "Qu'est-ce qui t'intéresserait ?",
      subtitle: "Plusieurs choix possibles",
      showButton: true,
      validate: (d) => d.recordFeature.length > 0,
      render: (d, _up, _uh, toggleList) => (
        <ChipGrid
          options={RECORD_FEATURES}
          selected={d.recordFeature}
          onToggle={(v) => toggleList("recordFeature", v)}
        />
      ),
    });
  }

  // 11. Analyse IA
  steps.push({
    title: "Analyse de tes parties par ordinateur en temps réel ?",
    showButton: false,
    validate: (d) => d.analysis !== "",
    render: (d, up, _uh, _tl, cb) => (
      <RadioCards
        options={ANALYSIS_OPTIONS}
        value={d.analysis}
        onChange={(v) => up("analysis", v)}
        autoAdvance={cb.next}
      />
    ),
  });

  // 12. Échiquier
  steps.push({
    title: "As-tu ton propre échiquier ?",
    showButton: false,
    validate: (d) => d.board !== "",
    render: (d, up, _uh, _tl, cb) => (
      <RadioCards
        options={BOARD_OPTIONS}
        value={d.board}
        onChange={(v) => up("board", v)}
        autoAdvance={cb.next}
      />
    ),
  });

  // 13. Récapitulatif + email optionnel + envoi
  steps.push({
    title: "Récapitulatif",
    subtitle: "Vérifie tes réponses avant d'envoyer",
    showButton: false,
    validate: () => true,
    render: (d, up, _uh, _tl, cb) => {
      const lines: { q: string; a: string }[] = [
        { q: "Localisation", a: d.location },
        { q: "Âge", a: d.age },
        { q: "Niveau", a: d.level },
        { q: "Fréquence", a: d.freq },
        { q: "En ligne", a: `${d.habits.online}/10` },
        { q: "En terrasse", a: `${d.habits.terrasse}/10` },
        { q: "En club", a: `${d.habits.club}/10` },
        { q: "À la maison", a: `${d.habits.home}/10` },
        { q: "Plateforme", a: d.platform },
        { q: "Jouer + en vrai", a: d.wantMoreIRL },
        { q: "Freins", a: [...d.missing, d.missingOther].filter(Boolean).join(", ") },
        { q: "L'app te parle ?", a: d.pitchIRL },
        { q: "Spots préférés", a: d.spots.join(", ") },
        { q: "Disponibilités", a: d.when.join(", ") },
        { q: "Enregistrer parties", a: d.wantRecord },
      ];
      if (d.recordFeature.length > 0) {
        lines.push({ q: "Features", a: d.recordFeature.join(", ") });
      }
      lines.push(
        { q: "Analyse ordi", a: d.analysis },
        { q: "Échiquier", a: d.board },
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

          {/* Email optionnel */}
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
            <p style={{ fontFamily: font.outfit, fontWeight: 500, fontSize: 13, color: T.text }}>
              📬 Recevoir des nouvelles du projet ?
            </p>
            <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 11, color: T.textDim, fontStyle: "italic" }}>
              Optionnel · Aucun spam, promis.
            </p>
            <input
              type="email"
              value={d.email}
              onChange={(e) => up("email", e.target.value)}
              placeholder="ton@email.com"
              style={{ ...s.input, fontSize: 14 }}
            />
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
            {cb.submitting ? "Envoi..." : "Envoyer mes réponses ♟"}
          </button>
        </div>
      );
    },
  });

  // 14. Merci + Partage + lien vers l'app
  steps.push({
    title: "Merci !",
    showButton: false,
    validate: () => true,
    render: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 4 }}>🏆</div>
        <p style={{ fontFamily: font.outfit, fontWeight: 400, fontSize: 14, color: T.text, lineHeight: 1.5, maxWidth: 280 }}>
          Tes réponses vont nous aider à construire la meilleure app d&apos;échecs IRL.
        </p>

        <AppScreenshot size="small" expandable caption="Voilà ce qu'on construit" />

        {/* Partage */}
        <div
          style={{
            background: T.goldDim,
            border: `1px solid ${T.border}`,
            borderRadius: 14,
            padding: "16px 20px",
            width: "100%",
          }}
        >
          <p style={{ fontFamily: font.outfit, fontWeight: 600, fontSize: 14, color: T.gold, marginBottom: 6 }}>
            🤝 Tu connais un joueur d&apos;échecs ?
          </p>
          <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
            Plus on est nombreux, mieux le matching fonctionne. Partage le sondage !
          </p>
        </div>

        <ShareButton />

        <div
          style={{
            width: "100%",
            height: 1,
            background: `linear-gradient(90deg, transparent, ${T.border}, transparent)`,
          }}
        />

        {/* Lien vers l'app (avec modale d'explication) */}
        <DiscoverButton />
        <p style={{ fontFamily: font.outfit, fontWeight: 300, fontSize: 11, color: "rgba(255,255,255,0.15)" }}>
          Inscription gratuite · 30 secondes
        </p>
      </div>
    ),
  });

  return steps;
}
