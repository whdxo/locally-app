"use client";

import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SavedPage() {
  const { lang } = useLanguage();

  return (
    <>
      <Header />
      <main className="page-content">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 32px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>🔖</div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#211a13",
              marginBottom: "10px",
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {lang === "ko"
              ? "저장한 꿀팁"
              : lang === "ja"
              ? "保存したヒント"
              : lang === "zh"
              ? "已收藏的贴士"
              : "Saved Tips"}
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "#7a6f65",
              marginBottom: "32px",
              lineHeight: 1.6,
              fontFamily: "var(--font-noto-kr), sans-serif",
            }}
          >
            {lang === "ko"
              ? "마음에 드는 꿀팁을 저장해보세요.\n여행 중 오프라인에서도 볼 수 있어요."
              : lang === "ja"
              ? "気に入ったヒントを保存しましょう。\nオフラインでも確認できます。"
              : lang === "zh"
              ? "收藏您喜欢的贴士。\n旅行中离线也可查看。"
              : "Save tips you love.\nView them offline during your trip."}
          </p>
          <Link
            href="/"
            style={{
              backgroundColor: "#ca4a28",
              color: "#fffbff",
              borderRadius: "9999px",
              padding: "14px 28px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: 700,
              fontFamily: "var(--font-manrope-var), sans-serif",
            }}
          >
            {lang === "ko" ? "꿀팁 탐색하기 →" : lang === "ja" ? "ヒントを探す →" : lang === "zh" ? "探索贴士 →" : "Explore Tips →"}
          </Link>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
