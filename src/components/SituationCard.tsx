"use client";

import Link from "next/link";

interface SituationCardProps {
  emoji: string;
  label: string;
  subLabel: string;
  href: string;
}

export default function SituationCard({ emoji, label, subLabel, href }: SituationCardProps) {
  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      <div
        className="tap-card"
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0px 8px 32px 0px rgba(168,50,18,0.06)",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          height: "100%",
        }}
      >
        {/* Icon circle */}
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "9999px",
            backgroundColor: "#fff1e6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            marginBottom: "16px",
            flexShrink: 0,
          }}
        >
          {emoji}
        </div>

        {/* Labels */}
        <div>
          <p
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#211a13",
              lineHeight: 1.25,
              marginBottom: "2px",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {label}
          </p>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#59413b",
              opacity: 0.6,
              letterSpacing: "0.6px",
              textTransform: "uppercase",
              fontFamily: "var(--font-manrope-var), sans-serif",
              lineHeight: 1.3,
            }}
          >
            {subLabel}
          </p>
        </div>
      </div>
    </Link>
  );
}
