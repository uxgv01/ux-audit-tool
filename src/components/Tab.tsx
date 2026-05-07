import { BORDER, BRAND, TEXT1, TEXT3 } from "../lib/theme";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabProps {
  tabs: TabItem[];
  active: string;
  onChange: (id: string) => void;
  pill?: boolean;
}

export function Tab({ tabs, active, onChange, pill }: TabProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: pill ? 6 : 0,
        borderBottom: pill ? "none" : `2px solid ${BORDER}`,
        marginBottom: pill ? 12 : 20,
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            padding: pill ? "6px 16px" : "12px 20px",
            border: pill
              ? active === t.id
                ? "none"
                : `1px solid ${BORDER}`
              : "none",
            borderBottom: pill
              ? "none"
              : `2px solid ${active === t.id ? BRAND : "transparent"}`,
            borderRadius: pill ? 20 : 0,
            background: pill
              ? active === t.id
                ? TEXT1
                : "transparent"
              : "transparent",
            color: pill
              ? active === t.id
                ? "#fff"
                : TEXT3
              : active === t.id
                ? BRAND
                : TEXT3,
            fontSize: pill ? 12 : 14,
            fontWeight: active === t.id ? 600 : 400,
            cursor: "pointer",
            fontFamily: "inherit",
            marginBottom: pill ? 0 : -2,
          }}
        >
          {t.label}
          {t.count != null && ` (${t.count})`}
        </button>
      ))}
    </div>
  );
}
