"use client";

import { useLanguage } from "@/contexts/LanguageContext";

type CategoryKey = "all" | "transport" | "food" | "etiquette" | "emergency" | "money";

interface CategoryChipsProps {
  active: CategoryKey;
  onChange: (cat: CategoryKey) => void;
}

export default function CategoryChips({ active, onChange }: CategoryChipsProps) {
  const { t } = useLanguage();

  const chips: { key: CategoryKey; label: string; emoji: string }[] = [
    { key: "all", label: t.homeCategoryAll, emoji: "✨" },
    { key: "transport", label: t.homeCategoryTransport, emoji: "🚇" },
    { key: "food", label: t.homeCategoryFood, emoji: "🍜" },
    { key: "etiquette", label: t.homeCategoryEtiquette, emoji: "🙏" },
    { key: "emergency", label: t.homeCategoryEmergency, emoji: "🚨" },
    { key: "money", label: t.homeCategoryMoney, emoji: "💳" },
  ];

  return (
    <div
      className="scrollbar-hide"
      style={{
        display: "flex",
        gap: "8px",
        overflowX: "auto",
        padding: "12px 16px",
        backgroundColor: "#faf5ee",
        position: "sticky",
        top: "56px",
        zIndex: 40,
      }}
    >
      {chips.map((chip) => {
        const isActive = active === chip.key;
        return (
          <button
            key={chip.key}
            onClick={() => onChange(chip.key)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              whiteSpace: "nowrap",
              padding: "8px 14px",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: isActive ? 700 : 500,
              fontFamily: "var(--font-noto-kr), sans-serif",
              color: isActive ? "#fffbff" : "#211a13",
              backgroundColor: isActive ? "#ca4a28" : "#f2eae0",
              transition: "all 0.15s ease",
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: "14px" }}>{chip.emoji}</span>
            <span>{chip.label}</span>
          </button>
        );
      })}
    </div>
  );
}
