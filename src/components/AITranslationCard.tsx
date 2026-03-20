"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/lib/translations";

interface AITranslationCardProps {
  translations: {
    en: { title: string; body: string; culturalNote: string };
    ja: { title: string; body: string; culturalNote: string };
    zh: { title: string; body: string; culturalNote: string };
  };
  defaultLang?: Exclude<Language, "ko">;
}

const langLabels: Record<Exclude<Language, "ko">, string> = {
  en: "English",
  ja: "日本語",
  zh: "中文",
};

export default function AITranslationCard({ translations, defaultLang = "en" }: AITranslationCardProps) {
  const { lang, t } = useLanguage();
  const [activeLang, setActiveLang] = useState<Exclude<Language, "ko">>(
    lang !== "ko" ? (lang as Exclude<Language, "ko">) : defaultLang
  );
  const [noteExpanded, setNoteExpanded] = useState(false);

  const content = translations[activeLang];

  return (
    <div
      style={{
        backgroundColor: "#ebf3ff",
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid #c5d9f5",
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: "rgba(59,125,216,0.10)",
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "#3b7dd8",
            fontFamily: "var(--font-manrope-var), sans-serif",
          }}
        >
          🌐 {t.cardTranslation}
        </span>
        {/* Language tabs */}
        <div style={{ display: "flex", gap: "6px" }}>
          {(["en", "ja", "zh"] as Exclude<Language, "ko">[]).map((l) => (
            <button
              key={l}
              onClick={() => setActiveLang(l)}
              style={{
                padding: "3px 10px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: 600,
                fontFamily: "var(--font-manrope-var), sans-serif",
                backgroundColor: activeLang === l ? "#3b7dd8" : "rgba(59,125,216,0.15)",
                color: activeLang === l ? "#ffffff" : "#3b7dd8",
                transition: "all 0.15s ease",
              }}
            >
              {langLabels[l]}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px" }}>
        <h4
          style={{
            fontSize: "17px",
            fontWeight: 700,
            color: "#1a1a2e",
            marginBottom: "8px",
            fontFamily: "var(--font-manrope-var), sans-serif",
          }}
        >
          {content.title}
        </h4>
        <p
          style={{
            fontSize: "14px",
            color: "#2c2c2c",
            lineHeight: 1.7,
            fontFamily: activeLang === "ja" ? "var(--font-noto-jp), sans-serif" : activeLang === "zh" ? "var(--font-noto-sc), sans-serif" : "var(--font-manrope-var), sans-serif",
          }}
        >
          {content.body}
        </p>

        {/* Divider */}
        <div style={{ height: "1px", backgroundColor: "#c5d9f5", margin: "14px 0" }} />

        {/* Cultural Note */}
        <button
          onClick={() => setNoteExpanded(!noteExpanded)}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: noteExpanded ? "10px" : 0,
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#3b7dd8",
              fontFamily: "var(--font-manrope-var), sans-serif",
            }}
          >
            {t.cardCulturalNote}
          </span>
          <span style={{ fontSize: "11px", color: "#3b7dd8" }}>{noteExpanded ? "▲" : "▼"}</span>
        </button>

        {noteExpanded && (
          <p
            style={{
              fontSize: "13px",
              color: "#5a7ea0",
              lineHeight: 1.7,
              fontStyle: "italic",
              fontFamily: activeLang === "ja" ? "var(--font-noto-jp), sans-serif" : activeLang === "zh" ? "var(--font-noto-sc), sans-serif" : "var(--font-manrope-var), sans-serif",
              backgroundColor: "rgba(255,255,255,0.5)",
              borderRadius: "8px",
              padding: "10px 12px",
            }}
          >
            {content.culturalNote}
          </p>
        )}
      </div>
    </div>
  );
}
