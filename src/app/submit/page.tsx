"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/contexts/LanguageContext";

type Category = "transport" | "food" | "etiquette" | "emergency" | "other";

const CATEGORIES: { key: Category; emoji: string; ko: string; en: string; ja: string; zh: string }[] = [
  { key: "transport", emoji: "🚇", ko: "교통 · Transportation", en: "Transport · 교통", ja: "交通 · Transportation", zh: "交通 · Transportation" },
  { key: "food", emoji: "🍜", ko: "음식 · Food & Dining", en: "Food & Dining · 음식", ja: "食事 · Food & Dining", zh: "餐饮 · Food & Dining" },
  { key: "etiquette", emoji: "🙏", ko: "문화예절 · Etiquette", en: "Etiquette · 문화예절", ja: "マナー · Etiquette", zh: "礼仪 · Etiquette" },
  { key: "emergency", emoji: "🚨", ko: "긴급상황 · Emergency", en: "Emergency · 긴급", ja: "緊急 · Emergency", zh: "紧急 · Emergency" },
  { key: "other", emoji: "💡", ko: "기타 · Other", en: "Other · 기타", ja: "その他 · Other", zh: "其他 · Other" },
];

// Simulated AI translations
const AI_TRANSLATIONS = {
  en: {
    title: "Local Tip",
    body: "This is an AI-generated translation of your Korean tip, adapted with cultural context for English-speaking travelers visiting Korea.",
    culturalNote: "This tip reflects everyday Korean life that locals take for granted but may surprise international visitors.",
  },
  ja: {
    title: "ローカルヒント",
    body: "このヒントは、AIが文化的背景を含めて日本語に翻訳したものです。韓国を訪れる日本語話者の旅行者向けに最適化されています。",
    culturalNote: "このヒントは、韓国人が当然のことと思っている日常生活を反映しています。",
  },
  zh: {
    title: "本地贴士",
    body: "这是AI将您的韩语贴士翻译成中文的版本，并加入了文化背景信息，专为中文旅行者设计。",
    culturalNote: "这个贴士反映了韩国人认为理所当然但可能让外国游客感到惊讶的日常生活。",
  },
};

export default function SubmitPage() {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [text, setText] = useState("");
  const [location, setLocation] = useState("서울");
  const [isGenerating, setIsGenerating] = useState(false);

  function handleStep1Next() {
    if (selectedCategory) setStep(2);
  }

  function handleStep2Next() {
    if (text.trim().length > 10) {
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        setStep(3);
      }, 1500);
    }
  }

  function handlePublish() {
    alert(lang === "ko" ? "꿀팁이 등록되었어요! 🎉" : lang === "ja" ? "ヒントが投稿されました！🎉" : lang === "zh" ? "贴士已发布！🎉" : "Tip published! 🎉");
    setStep(1);
    setSelectedCategory(null);
    setText("");
  }

  const catLabel = (cat: (typeof CATEGORIES)[0]) => {
    return cat[lang] ?? cat.en;
  };

  return (
    <>
      <Header />
      <main className="page-content">
        {/* Top bar with step indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid #e5ddd4",
            backgroundColor: "#faf5ee",
            position: "sticky",
            top: "56px",
            zIndex: 40,
          }}
        >
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "15px", color: "#211a13", fontFamily: "var(--font-noto-kr), sans-serif" }}
            >
              {t.submitBack}
            </button>
          ) : (
            <Link href="/" style={{ textDecoration: "none", fontSize: "15px", color: "#211a13", fontFamily: "var(--font-noto-kr), sans-serif" }}>
              {t.submitCancel}
            </Link>
          )}
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#211a13",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {t.submitTitle}
          </span>
          <span
            style={{
              fontSize: "13px",
              color: "#7a6f65",
              fontFamily: "var(--font-manrope-var), sans-serif",
            }}
          >
            {step}/3
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ height: "3px", backgroundColor: "#f2eae0" }}>
          <div
            style={{
              height: "100%",
              width: `${(step / 3) * 100}%`,
              backgroundColor: "#ca4a28",
              transition: "width 0.3s ease",
            }}
          />
        </div>

        <div style={{ padding: "24px 16px" }}>

          {/* ── STEP 1: Category ── */}
          {step === 1 && (
            <div>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#211a13",
                  marginBottom: "8px",
                  fontFamily: "var(--font-noto-kr), sans-serif",
                }}
              >
                {t.submitCategoryQ}
              </h2>
              <p style={{ fontSize: "14px", color: "#7a6f65", marginBottom: "24px", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                {lang === "ko" ? "어떤 종류의 꿀팁인가요?" : lang === "ja" ? "どんなカテゴリですか?" : lang === "zh" ? "选择贴士类型" : "What kind of tip is this?"}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        width: "100%",
                        padding: "16px 18px",
                        borderRadius: "14px",
                        border: isSelected ? "2px solid #ca4a28" : "1.5px solid #e5ddd4",
                        backgroundColor: isSelected ? "#fff1e6" : "#ffffff",
                        cursor: "pointer",
                        textAlign: "left",
                        boxShadow: "0px 4px 16px 0px rgba(168,50,18,0.04)",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <span style={{ fontSize: "22px" }}>{cat.emoji}</span>
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: isSelected ? 700 : 500,
                          color: isSelected ? "#ca4a28" : "#211a13",
                          fontFamily: "var(--font-noto-kr), sans-serif",
                          flex: 1,
                        }}
                      >
                        {catLabel(cat)}
                      </span>
                      {isSelected && <span style={{ color: "#ca4a28", fontSize: "18px" }}>✓</span>}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleStep1Next}
                disabled={!selectedCategory}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "9999px",
                  border: "none",
                  backgroundColor: selectedCategory ? "#ca4a28" : "#e5ddd4",
                  color: selectedCategory ? "#fffbff" : "#7a6f65",
                  fontSize: "16px",
                  fontWeight: 700,
                  cursor: selectedCategory ? "pointer" : "not-allowed",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  transition: "all 0.15s ease",
                }}
              >
                {t.submitNextBtn}
              </button>
            </div>
          )}

          {/* ── STEP 2: Text Input ── */}
          {step === 2 && (
            <div>
              {/* Photo upload */}
              <div style={{ marginBottom: "20px" }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#211a13",
                    marginBottom: "10px",
                    fontFamily: "var(--font-noto-kr), sans-serif",
                  }}
                >
                  {t.submitPhotoLabel}
                </p>
                <div
                  style={{
                    height: "140px",
                    borderRadius: "14px",
                    border: "2px dashed #c8b9aa",
                    backgroundColor: "#f2eae0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: "32px" }}>📷</span>
                  <span
                    style={{
                      fontSize: "13px",
                      color: "#7a6f65",
                      fontFamily: "var(--font-noto-kr), sans-serif",
                      textAlign: "center",
                      padding: "0 20px",
                    }}
                  >
                    {t.submitPhotoHint}
                  </span>
                </div>
              </div>

              {/* Text input */}
              <div style={{ marginBottom: "20px" }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#211a13",
                    marginBottom: "10px",
                    fontFamily: "var(--font-noto-kr), sans-serif",
                  }}
                >
                  {t.submitTextLabel}
                </p>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={t.submitTextPlaceholder}
                  maxLength={500}
                  style={{
                    width: "100%",
                    minHeight: "140px",
                    borderRadius: "12px",
                    border: "1.5px solid #e5ddd4",
                    backgroundColor: "#ffffff",
                    padding: "14px",
                    fontSize: "15px",
                    color: "#211a13",
                    fontFamily: "var(--font-noto-kr), sans-serif",
                    lineHeight: 1.7,
                    resize: "none",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#ca4a28")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5ddd4")}
                />
                <p style={{ textAlign: "right", fontSize: "12px", color: "#7a6f65", marginTop: "4px", fontFamily: "var(--font-manrope-var), sans-serif" }}>
                  {text.length} / 500
                </p>
              </div>

              {/* Location */}
              <div style={{ marginBottom: "32px" }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#211a13",
                    marginBottom: "10px",
                    fontFamily: "var(--font-noto-kr), sans-serif",
                  }}
                >
                  {t.submitLocationLabel}
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["서울", "부산", "제주", "인천"].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setLocation(loc)}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "9999px",
                        border: "none",
                        backgroundColor: location === loc ? "#ca4a28" : "#f2eae0",
                        color: location === loc ? "#fffbff" : "#211a13",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "var(--font-noto-kr), sans-serif",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStep2Next}
                disabled={text.trim().length < 10 || isGenerating}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "9999px",
                  border: "none",
                  backgroundColor: text.trim().length >= 10 && !isGenerating ? "#f0a500" : "#e5ddd4",
                  color: text.trim().length >= 10 && !isGenerating ? "#211a13" : "#7a6f65",
                  fontSize: "16px",
                  fontWeight: 700,
                  cursor: text.trim().length >= 10 && !isGenerating ? "pointer" : "not-allowed",
                  fontFamily: "var(--font-manrope-var), sans-serif",
                  transition: "all 0.15s ease",
                }}
              >
                {isGenerating ? "✨ AI 번역 중..." : t.submitPreviewBtn}
              </button>
            </div>
          )}

          {/* ── STEP 3: AI Preview ── */}
          {step === 3 && (
            <div>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#211a13",
                  marginBottom: "4px",
                  fontFamily: "var(--font-noto-kr), sans-serif",
                }}
              >
                {t.submitAiPreviewTitle}
              </h2>
              <p style={{ fontSize: "13px", color: "#7a6f65", marginBottom: "20px", fontFamily: "var(--font-noto-kr), sans-serif" }}>
                {t.submitAiPreviewSub}
              </p>

              {/* Original */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "14px",
                  padding: "14px",
                  marginBottom: "12px",
                  border: "1.5px solid #e5ddd4",
                }}
              >
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#7a6f65", marginBottom: "8px", fontFamily: "var(--font-manrope-var), sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  원문 (한국어)
                </p>
                <p style={{ fontSize: "14px", color: "#211a13", lineHeight: 1.7, fontFamily: "var(--font-noto-kr), sans-serif" }}>
                  {text}
                </p>
              </div>

              {/* AI Translation cards */}
              {(["en", "ja", "zh"] as const).map((l) => (
                <div
                  key={l}
                  style={{
                    backgroundColor: "#ebf3ff",
                    borderRadius: "14px",
                    overflow: "hidden",
                    marginBottom: "12px",
                    border: "1px solid #c5d9f5",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "rgba(59,125,216,0.10)",
                      padding: "8px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#3b7dd8", fontFamily: "var(--font-manrope-var), sans-serif" }}>
                      🌐
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#3b7dd8",
                        fontFamily: "var(--font-manrope-var), sans-serif",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {l === "en" ? "English" : l === "ja" ? "日本語" : "中文"}
                    </span>
                  </div>
                  <div style={{ padding: "14px" }}>
                    <p style={{ fontSize: "14px", color: "#2c2c2c", lineHeight: 1.7, fontFamily: l === "ja" ? "var(--font-noto-jp), sans-serif" : l === "zh" ? "var(--font-noto-sc), sans-serif" : "var(--font-manrope-var), sans-serif" }}>
                      {AI_TRANSLATIONS[l].body}
                    </p>
                  </div>
                </div>
              ))}

              {/* Actions */}
              <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                <button
                  onClick={() => setStep(2)}
                  style={{
                    flex: 2,
                    padding: "14px",
                    borderRadius: "9999px",
                    border: "1.5px solid #e5ddd4",
                    backgroundColor: "transparent",
                    color: "#211a13",
                    fontSize: "15px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "var(--font-manrope-var), sans-serif",
                  }}
                >
                  {t.submitEditBtn}
                </button>
                <button
                  onClick={handlePublish}
                  style={{
                    flex: 3,
                    padding: "14px",
                    borderRadius: "9999px",
                    border: "none",
                    backgroundColor: "#ca4a28",
                    color: "#fffbff",
                    fontSize: "15px",
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "var(--font-manrope-var), sans-serif",
                  }}
                >
                  🚀 {t.submitPublishBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
