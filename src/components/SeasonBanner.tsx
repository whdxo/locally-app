"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SeasonBanner() {
  const { t } = useLanguage();

  return (
    <Link href="/tips/tip-002" style={{ textDecoration: "none", display: "block", padding: "12px 16px 4px" }}>
      <div
        style={{
          background: "linear-gradient(135deg, #ca4a28, #d4532f)",
          borderRadius: "16px",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
      >
        <div>
          <p
            style={{
              color: "#fffbff",
              fontSize: "15px",
              fontWeight: 700,
              fontFamily: "var(--font-noto-kr), sans-serif",
              marginBottom: "2px",
            }}
          >
            {t.homeSeasonBanner}
          </p>
          <p
            style={{
              color: "rgba(255,251,255,0.85)",
              fontSize: "12px",
              fontFamily: "var(--font-manrope-var), sans-serif",
            }}
          >
            {t.homeSeasonSub}
          </p>
        </div>
        <span style={{ fontSize: "32px" }}>🌸</span>
      </div>
    </Link>
  );
}
