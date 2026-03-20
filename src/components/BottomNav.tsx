"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

interface NavItem {
  href: string;
  icon: string;
  labelKey: "navHome" | "navExplore" | "navSubmit" | "navSaved" | "navEmergency";
  isSpecial?: boolean;
  isEmergency?: boolean;
}

const navItems: NavItem[] = [
  { href: "/", icon: "🏠", labelKey: "navHome" },
  { href: "/situations", icon: "🔍", labelKey: "navExplore" },
  { href: "/submit", icon: "➕", labelKey: "navSubmit", isSpecial: true },
  { href: "/saved", icon: "🔖", labelKey: "navSaved" },
  { href: "/emergency", icon: "🚨", labelKey: "navEmergency", isEmergency: true },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav
      className="bottom-nav"
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: "480px",
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e5ddd4",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        height: "56px",
        zIndex: 50,
      }}
    >
      {navItems.map((item) => {
        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const label = t[item.labelKey];

        if (item.isSpecial) {
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                marginTop: "-16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "9999px",
                  backgroundColor: "#ca4a28",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  boxShadow: "0px 4px 16px 0px rgba(202,74,40,0.35)",
                }}
              >
                ➕
              </div>
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2px",
              textDecoration: "none",
              flex: 1,
              padding: "4px 0",
            }}
          >
            <span style={{ fontSize: "20px", lineHeight: 1 }}>{item.icon}</span>
            <span
              style={{
                fontSize: "10px",
                fontWeight: isActive ? 700 : 400,
                color: item.isEmergency
                  ? "#d93025"
                  : isActive
                  ? "#ca4a28"
                  : "#7a6f65",
                fontFamily: "var(--font-noto-kr), sans-serif",
                letterSpacing: "-0.2px",
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
