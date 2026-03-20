"use client";

import { useState } from "react";
import Link from "next/link";
import { Tip } from "@/data/tips";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/lib/translations";

interface TipCardProps {
  tip: Tip;
}

const categoryColors: Record<string, string> = {
  transport: "#3b7dd8",
  food: "#ca4a28",
  etiquette: "#4a7c6f",
  emergency: "#d93025",
  money: "#f0a500",
};

export default function TipCard({ tip }: TipCardProps) {
  const { lang, t } = useLanguage();
  const [saved, setSaved] = useState(false);
  const [saveCount, setSaveCount] = useState(tip.saves);

  const translation = lang !== "ko" ? tip.translations[lang as Exclude<Language, "ko">] : null;
  const categoryColor = categoryColors[tip.category] || "#ca4a28";

  function handleSave(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setSaved(!saved);
    setSaveCount((c) => (saved ? c - 1 : c + 1));
  }

  return (
    <Link href={`/tips/${tip.id}`} style={{ textDecoration: "none" }}>
      <article
        className="tap-card"
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0px 8px 32px 0px rgba(168,50,18,0.06)",
          overflow: "hidden",
          marginBottom: "16px",
        }}
      >
        {/* Card Body */}
        <div style={{ padding: "16px" }}>
          {/* Category + Location row */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <span
              style={{
                backgroundColor: categoryColor + "18",
                color: categoryColor,
                borderRadius: "9999px",
                padding: "3px 10px",
                fontSize: "11px",
                fontWeight: 700,
                fontFamily: "var(--font-manrope-var), sans-serif",
                letterSpacing: "0.4px",
                textTransform: "uppercase",
              }}
            >
              {tip.emoji} {tip.categoryLabel[lang]}
            </span>
            <span style={{ fontSize: "11px", color: "#7a6f65" }}>· {tip.location}</span>
          </div>

          {/* Korean Title */}
          <h3
            style={{
              fontSize: "17px",
              fontWeight: 700,
              color: "#211a13",
              lineHeight: 1.4,
              marginBottom: "4px",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {translation ? translation.title : tip.original.slice(0, 28) + (tip.original.length > 28 ? "..." : "")}
          </h3>

          {/* Original Korean (when viewing in other language) */}
          {translation && (
            <p
              style={{
                fontSize: "12px",
                color: "#7a6f65",
                marginBottom: "8px",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {tip.original.slice(0, 50)}...
            </p>
          )}

          {/* Body text */}
          <p
            style={{
              fontSize: "14px",
              color: "#59413b",
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {translation ? translation.body : tip.original}
          </p>

          {/* AI Badge */}
          {translation && (
            <div style={{ marginTop: "10px" }}>
              <span
                style={{
                  backgroundColor: "#ebf3ff",
                  color: "#3b7dd8",
                  borderRadius: "9999px",
                  padding: "3px 10px",
                  fontSize: "11px",
                  fontWeight: 600,
                  fontFamily: "var(--font-manrope-var), sans-serif",
                }}
              >
                🌐 {t.cardAiBadge}
              </span>
            </div>
          )}

          {/* Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
            {tip.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: "#f2eae0",
                  color: "#59413b",
                  borderRadius: "9999px",
                  padding: "3px 10px",
                  fontSize: "11px",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Bottom row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "14px",
              paddingTop: "12px",
              borderTop: "1px solid #f2eae0",
            }}
          >
            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "9999px",
                  backgroundColor: "#fff1e6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                👤
              </div>
              <span style={{ fontSize: "12px", color: "#7a6f65", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                {tip.authorName}
              </span>
              {tip.isVerified && (
                <span style={{ fontSize: "11px", color: "#4a7c6f" }}>✅</span>
              )}
            </div>

            {/* Save + Share */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button
                onClick={handleSave}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: saved ? "#ca4a28" : "#7a6f65",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  fontWeight: 600,
                  padding: 0,
                }}
              >
                <span className={saved ? "heart-pop" : ""} style={{ fontSize: "16px" }}>
                  {saved ? "❤️" : "🤍"}
                </span>
                <span>{saveCount}</span>
              </button>
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  color: "#7a6f65",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  padding: 0,
                }}
              >
                <span>🔗</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
