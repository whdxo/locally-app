import type { Metadata } from "next";
import { Noto_Sans_KR, Manrope, Plus_Jakarta_Sans, Noto_Sans_JP, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const notoKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kr",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope-var",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta-var",
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-jp",
  display: "swap",
});

const notoSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Locally — 경험을 번역합니다",
  description: "현지인만 아는 한국을 당신 언어로 만나세요. AI가 현지인의 암묵지를 여행자 언어로 번역합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoKr.variable} ${manrope.variable} ${jakarta.variable} ${notoJp.variable} ${notoSc.variable}`}
        style={{ fontFamily: "var(--font-noto-kr), var(--font-manrope-var), sans-serif" }}
      >
        <LanguageProvider>
          <div className="app-container">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
