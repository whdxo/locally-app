"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import AITranslationCard from "@/components/AITranslationCard";
import TipCard from "@/components/TipCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTipById, tips } from "@/data/tips";

interface Props {
  params: Promise<{ id: string }>;
}

export default function TipDetailPage({ params }: Props) {
  const { id } = use(params);
  const { lang, t } = useLanguage();

  const tip = getTipById(id);
  if (!tip) return notFound();

  const relatedTips = tips.filter((tp) => tp.id !== id && tp.category === tip.category).slice(0, 3);

  return (
    <>
      <Header />
      <main className="page-content">
        {/* Back nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            backgroundColor: "#faf5ee",
            position: "sticky",
            top: "56px",
            zIndex: 40,
            borderBottom: "1px solid #e5ddd4",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              textDecoration: "none",
              color: "#211a13",
              fontSize: "15px",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            ← {lang === "ko" ? "뒤로" : lang === "ja" ? "戻る" : lang === "zh" ? "返回" : "Back"}
          </Link>
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px" }}
              title={t.cardShare}
            >
              🔗
            </button>
            <button
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px" }}
              title={t.cardSaves}
            >
              🔖
            </button>
          </div>
        </div>

        <article>
          {/* Hero placeholder (gradient) */}
          <div
            style={{
              width: "100%",
              height: "200px",
              background: "linear-gradient(135deg, #fff1e6, #f2eae0)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "72px",
            }}
          >
            {tip.emoji}
          </div>

          <div style={{ padding: "20px 16px" }}>
            {/* Category chip */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "12px" }}>
              <span
                style={{
                  backgroundColor: "#fff1e6",
                  color: "#ca4a28",
                  borderRadius: "9999px",
                  padding: "4px 12px",
                  fontSize: "12px",
                  fontWeight: 700,
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {tip.categoryLabel[lang]}
              </span>
              <span style={{ fontSize: "12px", color: "#7a6f65", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                · {tip.location}
              </span>
            </div>

            {/* Title */}
            <h1
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#211a13",
                lineHeight: 1.35,
                marginBottom: "12px",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {lang !== "ko" && tip.translations[lang as "en" | "ja" | "zh"]
                ? tip.translations[lang as "en" | "ja" | "zh"].title
                : tip.original.slice(0, 32)}
            </h1>

            {/* Author row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "6px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "9999px",
                  backgroundColor: "#fff1e6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
              >
                👤
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#211a13", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                  {tip.authorName}
                  {tip.isVerified && (
                    <span style={{ marginLeft: "6px", fontSize: "11px", color: "#4a7c6f" }}>🏅 로컬</span>
                  )}
                </p>
                <p style={{ fontSize: "11px", color: "#7a6f65", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                  {tip.authorArea} · {t.cardFresh} {tip.postedDaysAgo}{lang === "ko" ? "일 전" : lang === "ja" ? "日前" : lang === "zh" ? "天前" : "d ago"} · {t.cardVerified}
                </p>
              </div>
            </div>

            <div style={{ height: "1px", backgroundColor: "#e5ddd4", margin: "16px 0" }} />

            {/* Original Korean */}
            <section style={{ marginBottom: "20px" }}>
              <h2
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#7a6f65",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  marginBottom: "10px",
                }}
              >
                {t.cardOriginal}
              </h2>
              <p
                style={{
                  fontSize: "15px",
                  color: "#211a13",
                  lineHeight: 1.75,
                  fontFamily: "var(--font-noto-kr), sans-serif",
                }}
              >
                {tip.original}
              </p>
            </section>

            {/* AI Translation Card */}
            <AITranslationCard translations={tip.translations} />

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "20px" }}>
              {tip.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    backgroundColor: "#f2eae0",
                    color: "#59413b",
                    borderRadius: "9999px",
                    padding: "5px 12px",
                    fontSize: "12px",
                    fontFamily: "var(--font-manrope-var), sans-serif",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Save count */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginTop: "20px",
                paddingTop: "16px",
                borderTop: "1px solid #e5ddd4",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  color: "#59413b",
                  fontFamily: "var(--font-noto-kr), sans-serif",
                }}
              >
                💾 {tip.saves}명이 저장
              </span>
              <button
                style={{
                  marginLeft: "auto",
                  backgroundColor: "#ca4a28",
                  color: "#fffbff",
                  border: "none",
                  borderRadius: "9999px",
                  padding: "10px 24px",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                }}
              >
                🔖 {t.cardSaves}
              </button>
            </div>
          </div>

          {/* Related Tips */}
          {relatedTips.length > 0 && (
            <section
              style={{
                padding: "20px 16px",
                backgroundColor: "#f2eae0",
                marginTop: "8px",
              }}
            >
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#211a13",
                  fontFamily: "var(--font-noto-kr), sans-serif",
                  marginBottom: "16px",
                }}
              >
                {t.cardRelated}
              </h2>
              {relatedTips.map((rt) => (
                <TipCard key={rt.id} tip={rt} />
              ))}
            </section>
          )}
        </article>
      </main>
      <BottomNav />
    </>
  );
}
