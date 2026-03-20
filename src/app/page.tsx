"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import SeasonBanner from "@/components/SeasonBanner";
import CategoryChips from "@/components/CategoryChips";
import TipCard from "@/components/TipCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { tips } from "@/data/tips";

type CategoryKey = "all" | "transport" | "food" | "etiquette" | "emergency" | "money";

const SITUATIONS = [
  { emoji: "🍜", key: "restaurant", href: "/tips?situation=restaurant" },
  { emoji: "🚇", key: "subway", href: "/situations" },
  { emoji: "🏪", key: "convenience", href: "/tips?situation=convenience" },
  { emoji: "💊", key: "pharmacy", href: "/tips?situation=pharmacy" },
  { emoji: "🚕", key: "taxi", href: "/tips?situation=taxi" },
  { emoji: "🎤", key: "norebang", href: "/tips?situation=norebang" },
];

const SITUATION_LABELS: Record<string, Record<string, string>> = {
  restaurant: { ko: "식당", en: "Restaurant", ja: "食堂", zh: "餐厅" },
  subway: { ko: "지하철", en: "Subway", ja: "地下鉄", zh: "地铁" },
  convenience: { ko: "편의점", en: "Konbini", ja: "コンビニ", zh: "便利店" },
  pharmacy: { ko: "약국", en: "Pharmacy", ja: "薬局", zh: "药店" },
  taxi: { ko: "택시", en: "Taxi", ja: "タクシー", zh: "出租车" },
  norebang: { ko: "노래방", en: "Karaoke", ja: "ノレバン", zh: "KTV" },
};

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");

  const filteredTips =
    activeCategory === "all"
      ? tips
      : tips.filter((tip) => tip.category === activeCategory);

  return (
    <>
      <Header />

      {/* Category chips — sticky below header */}
      <CategoryChips active={activeCategory} onChange={setActiveCategory} />

      <main className="page-content">
        {/* Season Banner */}
        <SeasonBanner />

        {/* Situation Quick Access */}
        <section style={{ padding: "20px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#211a13",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {t.homeSituationTitle}
            </h2>
            <Link
              href="/situations"
              style={{
                fontSize: "12px",
                color: "#ca4a28",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "var(--font-manrope-var), sans-serif",
              }}
            >
              {lang === "ko" ? "더 보기" : lang === "ja" ? "もっと見る" : lang === "zh" ? "更多" : "See all"} →
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "10px",
            }}
          >
            {SITUATIONS.map((sit) => (
              <Link key={sit.key} href={sit.href} style={{ textDecoration: "none" }}>
                <div
                  className="tap-card"
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "14px",
                    boxShadow: "0px 8px 32px 0px rgba(168,50,18,0.06)",
                    padding: "14px 10px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "9999px",
                      backgroundColor: "#fff1e6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                    }}
                  >
                    {sit.emoji}
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#211a13",
                      fontFamily: "var(--font-noto-kr), sans-serif",
                      textAlign: "center",
                    }}
                  >
                    {SITUATION_LABELS[sit.key]?.[lang] ?? sit.key}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tips Feed */}
        <section style={{ padding: "24px 16px 0" }}>
          <h2
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#211a13",
              fontFamily: "var(--font-noto-kr), sans-serif",
              marginBottom: "16px",
            }}
          >
            {t.homeLatestTips}
          </h2>

          {filteredTips.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "48px 0",
                color: "#7a6f65",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              <p style={{ fontSize: "32px", marginBottom: "12px" }}>🔍</p>
              <p>{lang === "ko" ? "아직 꿀팁이 없어요" : lang === "ja" ? "まだヒントがありません" : lang === "zh" ? "暂无贴士" : "No tips yet"}</p>
            </div>
          ) : (
            filteredTips.map((tip) => <TipCard key={tip.id} tip={tip} />)
          )}
        </section>
      </main>

      <BottomNav />
    </>
  );
}
