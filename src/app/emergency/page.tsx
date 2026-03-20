"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/contexts/LanguageContext";

interface PhoneEntry {
  icon: string;
  labelKey: "emergencyPolice" | "emergencyFire" | "emergencyMedical" | "emergencySeoul";
  number: string;
  color: string;
}

const PHONES: PhoneEntry[] = [
  { icon: "🚔", labelKey: "emergencyPolice", number: "112", color: "#3b7dd8" },
  { icon: "🚑", labelKey: "emergencyFire", number: "119", color: "#d93025" },
  { icon: "🏥", labelKey: "emergencyMedical", number: "1339", color: "#4a7c6f" },
  { icon: "🌐", labelKey: "emergencySeoul", number: "120", color: "#ca4a28" },
];

interface PhraseEntry {
  icon: string;
  korean: string;
  labelKey: "emergencyHelp" | "emergencyEnglish" | "emergencyHospital";
}

const PHRASES: PhraseEntry[] = [
  { icon: "🙏", korean: "도와주세요", labelKey: "emergencyHelp" },
  { icon: "🗣", korean: "영어 하세요?", labelKey: "emergencyEnglish" },
  { icon: "🏥", korean: "병원 어디예요?", labelKey: "emergencyHospital" },
];

export default function EmergencyPage() {
  const { t, lang } = useLanguage();
  const [copiedLocation, setCopiedLocation] = useState(false);
  const [playingPhrase, setPlayingPhrase] = useState<string | null>(null);

  function handleCopyLocation() {
    const mockLocation = "https://maps.google.com/?q=37.5665,126.9780";
    navigator.clipboard.writeText(mockLocation).then(() => {
      setCopiedLocation(true);
      setTimeout(() => setCopiedLocation(false), 2000);
    }).catch(() => {
      setCopiedLocation(true);
      setTimeout(() => setCopiedLocation(false), 2000);
    });
  }

  function handlePlayPhrase(korean: string) {
    setPlayingPhrase(korean);
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(korean);
      utterance.lang = "ko-KR";
      utterance.onend = () => setPlayingPhrase(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setPlayingPhrase(null), 1500);
    }
  }

  return (
    <>
      <Header />
      <main className="page-content">
        {/* Red header banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #d93025, #b52219)",
            padding: "20px 16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "32px" }}>🚨</span>
          <div>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#fffbff",
                fontFamily: "var(--font-noto-kr), sans-serif",
                marginBottom: "2px",
              }}
            >
              {t.emergencyTitle}
            </h1>
            <p style={{ fontSize: "12px", color: "rgba(255,251,255,0.85)", fontFamily: "var(--font-manrope-var), sans-serif" }}>
              Emergency Info · 緊急情報 · 紧急信息
            </p>
          </div>
          {/* Offline badge */}
          <div
            style={{
              marginLeft: "auto",
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: "9999px",
              padding: "4px 10px",
              fontSize: "11px",
              color: "#fffbff",
              fontFamily: "var(--font-manrope-var), sans-serif",
              fontWeight: 600,
            }}
          >
            ⚡ Offline
          </div>
        </div>

        <div style={{ padding: "20px 16px" }}>

          {/* Emergency Numbers */}
          <section style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#211a13",
                marginBottom: "12px",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {t.emergencyNumbers}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PHONES.map((phone) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.number}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="tap-card"
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "14px",
                      padding: "16px 18px",
                      boxShadow: "0px 4px 16px 0px rgba(168,50,18,0.06)",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      borderLeft: `4px solid ${phone.color}`,
                    }}
                  >
                    <span style={{ fontSize: "24px" }}>{phone.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#211a13",
                          fontFamily: "var(--font-noto-kr), sans-serif",
                        }}
                      >
                        {t[phone.labelKey]}
                      </p>
                      <p
                        style={{
                          fontSize: "11px",
                          color: "#7a6f65",
                          fontFamily: "var(--font-manrope-var), sans-serif",
                        }}
                      >
                        {phone.labelKey === "emergencyPolice" ? "Police" : phone.labelKey === "emergencyFire" ? "Fire & EMS" : phone.labelKey === "emergencyMedical" ? "Foreign Medical" : "Seoul Helpline"}
                      </p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "22px",
                          fontWeight: 800,
                          color: phone.color,
                          fontFamily: "var(--font-manrope-var), sans-serif",
                        }}
                      >
                        {phone.number}
                      </span>
                      <span style={{ fontSize: "20px" }}>📞</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Help Phrases */}
          <section style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#211a13",
                marginBottom: "12px",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {t.emergencyPhrases}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PHRASES.map((phrase) => {
                const isPlaying = playingPhrase === phrase.korean;
                return (
                  <div
                    key={phrase.korean}
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "14px",
                      padding: "16px 18px",
                      boxShadow: "0px 4px 16px 0px rgba(168,50,18,0.06)",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span style={{ fontSize: "22px" }}>{phrase.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p
                        style={{
                          fontSize: "18px",
                          fontWeight: 700,
                          color: "#211a13",
                          fontFamily: "var(--font-noto-kr), sans-serif",
                          marginBottom: "2px",
                        }}
                      >
                        {phrase.korean}
                      </p>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#59413b",
                          fontFamily: "var(--font-manrope-var), sans-serif",
                        }}
                      >
                        {t[phrase.labelKey]}
                      </p>
                    </div>
                    <button
                      onClick={() => handlePlayPhrase(phrase.korean)}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "9999px",
                        border: "none",
                        backgroundColor: isPlaying ? "#ca4a28" : "#fff1e6",
                        cursor: "pointer",
                        fontSize: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.15s ease",
                      }}
                      title="Play pronunciation"
                    >
                      {isPlaying ? "⏸" : "🔊"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Location Share */}
          <section style={{ marginBottom: "24px" }}>
            <h2
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#211a13",
                marginBottom: "12px",
                fontFamily: "var(--font-noto-kr), sans-serif",
              }}
            >
              {t.emergencyLocation}
            </h2>
            <button
              onClick={handleCopyLocation}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "14px",
                border: "1.5px solid #e5ddd4",
                backgroundColor: copiedLocation ? "#fff1e6" : "#ffffff",
                color: copiedLocation ? "#ca4a28" : "#211a13",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "var(--font-noto-kr), sans-serif",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                boxShadow: "0px 4px 16px 0px rgba(168,50,18,0.06)",
                transition: "all 0.2s ease",
              }}
            >
              <span>{copiedLocation ? "✅" : "📋"}</span>
              <span>{copiedLocation ? (lang === "ko" ? "복사됨!" : lang === "ja" ? "コピーしました！" : lang === "zh" ? "已复制！" : "Copied!") : t.emergencyLocationCopy}</span>
            </button>
          </section>

          {/* Info box */}
          <div
            style={{
              backgroundColor: "#ebf3ff",
              borderRadius: "14px",
              padding: "14px 16px",
              border: "1px solid #c5d9f5",
            }}
          >
            <p style={{ fontSize: "13px", color: "#3b7dd8", fontFamily: "var(--font-noto-kr), sans-serif", lineHeight: 1.6 }}>
              💡{" "}
              {lang === "ko"
                ? "이 페이지는 오프라인에서도 작동합니다. 긴급 시 인터넷 없이도 전화번호와 표현을 확인할 수 있어요."
                : lang === "ja"
                ? "このページはオフラインでも動作します。緊急時にインターネットなしでも電話番号とフレーズを確認できます。"
                : lang === "zh"
                ? "此页面在离线状态下也能工作。紧急情况下无需网络即可查看电话号码和用语。"
                : "This page works offline. In an emergency, you can access phone numbers and phrases without internet."}
            </p>
          </div>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
