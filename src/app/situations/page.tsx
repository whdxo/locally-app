"use client";

// Arrow icon from Figma asset
const arrowIconSrc = "https://www.figma.com/api/mcp/asset/0a53bbb9-3ce2-4e1d-b759-5bbceaa36c44";

import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import SituationCard from "@/components/SituationCard";

export default function SituationsPage() {
  const { t } = useLanguage();

  const situations = [
    { emoji: "🍜", label: t.sitRestaurant, subLabel: "Restaurant", href: "/tips?situation=restaurant" },
    { emoji: "🚇", label: t.sitSubway, subLabel: "Subway", href: "/tips?situation=subway" },
    { emoji: "🏪", label: t.sitConvenience, subLabel: "Convenience\nStore", href: "/tips?situation=convenience" },
    { emoji: "💊", label: t.sitPharmacy, subLabel: "Pharmacy", href: "/tips?situation=pharmacy" },
    { emoji: "🚕", label: t.sitTaxi, subLabel: "Taxi", href: "/tips?situation=taxi" },
    { emoji: "🎤", label: t.sitNorebang, subLabel: "Norebang", href: "/tips?situation=norebang" },
    { emoji: "🏧", label: t.sitAtm, subLabel: "ATM", href: "/tips?situation=atm" },
    { emoji: "🏨", label: t.sitAccommodation, subLabel: "Accommodation", href: "/tips?situation=accommodation" },
  ];

  return (
    <>
      <Header />
      <main className="page-content">
        {/* Figma node 2:163 — Main Content Area */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "40px",
            paddingTop: "32px",
            paddingLeft: "24px",
            paddingRight: "24px",
          }}
        >
          {/* Figma node 2:164 — Section Hero Header */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {/* Figma node 2:165 — Heading 2 */}
            <h1
              style={{
                fontFamily: "var(--font-noto-kr), sans-serif",
                fontWeight: 500,
                fontSize: "36px",
                color: "#211a13",
                lineHeight: "45px",
                letterSpacing: "-0.9px",
                whiteSpace: "pre-line",
              }}
            >
              {t.sitTitle}
            </h1>
            {/* Figma node 2:167-168 — Subtitle */}
            <p
              style={{
                fontFamily: "var(--font-manrope-var), sans-serif",
                fontWeight: 500,
                fontSize: "18px",
                color: "#59413b",
                opacity: 0.8,
                lineHeight: "28px",
              }}
            >
              {t.sitSub}
            </p>
          </div>

          {/* Figma node 2:169 — Bento Grid for Situations */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "16px",
            }}
          >
            {situations.map((sit, i) => (
              <SituationCard
                key={i}
                emoji={sit.emoji}
                label={sit.label}
                subLabel={sit.subLabel}
                href={sit.href}
              />
            ))}
          </div>

          {/* Figma node 2:250 — Featured Guide Card */}
          <div
            style={{
              backgroundColor: "#ca4a28",
              borderRadius: "32px",
              padding: "16px 24px 24px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Blur orb — Figma node 2:251 */}
            <div
              style={{
                position: "absolute",
                bottom: "-16px",
                right: "-16px",
                width: "128px",
                height: "128px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255,255,255,0.1)",
                filter: "blur(32px)",
              }}
            />

            {/* AI Local Guide pill — Figma node 2:253 */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(6px)",
                borderRadius: "9999px",
                padding: "4px 12px",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  fontWeight: 700,
                  fontSize: "10px",
                  color: "#fffbff",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                AI LOCAL GUIDE
              </span>
            </div>

            {/* Heading — Figma node 2:255-256 */}
            <h2
              style={{
                fontFamily: "var(--font-jakarta-var), sans-serif",
                fontWeight: 700,
                fontSize: "20px",
                color: "#fffbff",
                lineHeight: "28px",
                marginBottom: "8px",
              }}
            >
              {t.sitAiTitle}
            </h2>

            {/* Description — Figma node 2:257-258 */}
            <p
              style={{
                fontFamily: "var(--font-manrope-var), sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                color: "#fffbff",
                opacity: 0.9,
                lineHeight: "20px",
                marginBottom: "20px",
              }}
            >
              {t.sitAiDesc}
            </p>

            {/* CTA — Figma node 2:259 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "#fffbff",
                }}
              >
                {t.sitAiCta}
              </span>
              {/* Arrow icon from Figma */}
              <img
                src={arrowIconSrc}
                alt="arrow"
                style={{ width: "9px", height: "9px" }}
              />
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
