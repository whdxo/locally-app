"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language, languageNames, languageFlags } from "@/lib/translations";

const LANGUAGES: Language[] = ["ko", "en", "ja", "zh"];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e5ddd4",
        position: "sticky",
        top: 0,
        zIndex: 50,
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "9999px",
            backgroundColor: "#ca4a28",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
          }}
        >
          📍
        </div>
        <span
          style={{
            fontFamily: "var(--font-jakarta-var), sans-serif",
            fontWeight: 700,
            fontSize: "20px",
            color: "#211a13",
            letterSpacing: "-0.5px",
          }}
        >
          Locally
        </span>
      </Link>

      {/* Language Selector */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: "#f2eae0",
            border: "none",
            borderRadius: "9999px",
            padding: "6px 12px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            color: "#211a13",
            fontFamily: "var(--font-manrope-var), sans-serif",
          }}
        >
          <span>{languageFlags[lang]}</span>
          <span>{lang.toUpperCase()}</span>
          <span style={{ fontSize: "10px", opacity: 0.6 }}>▼</span>
        </button>

        {open && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "calc(100% + 8px)",
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              boxShadow: "0px 8px 32px 0px rgba(168,50,18,0.12)",
              overflow: "hidden",
              minWidth: "140px",
              border: "1px solid #e5ddd4",
              zIndex: 100,
            }}
          >
            {LANGUAGES.map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setOpen(false); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "11px 16px",
                  border: "none",
                  backgroundColor: l === lang ? "#fff1e6" : "transparent",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: l === lang ? 600 : 400,
                  color: l === lang ? "#ca4a28" : "#211a13",
                  fontFamily: "var(--font-noto-kr), sans-serif",
                  textAlign: "left",
                }}
              >
                <span>{languageFlags[l]}</span>
                <span>{languageNames[l]}</span>
                {l === lang && <span style={{ marginLeft: "auto", color: "#ca4a28" }}>✓</span>}
              </button>
            ))}
          </div>
        )}

        {open && (
          <div
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 99 }}
          />
        )}
      </div>
    </header>
  );
}
