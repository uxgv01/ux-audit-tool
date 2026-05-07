import { useState } from "react";
import {
  BORDER,
  BRAND,
  BRAND_HIGH,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT3,
} from "../lib/theme";
import { Tab } from "../components/Tab";
import { SCREEN_PATTERNS } from "../lib/data";

const CAT_COLORS: Record<string, string> = {
  Form: "#2563EB",
  Dashboard: "#7C3AED",
  List: "#059669",
  Settings: "#D97706",
  Detail: BRAND,
  Overlay: "#DC2626",
  Special: "#6B7280",
};

export function PatternPage() {
  const [tab, setTab] = useState("ui");
  const [f, setF] = useState("all");
  const cats = ["all", ...new Set(SCREEN_PATTERNS.map((p) => p.cat))];
  const fl =
    f === "all" ? SCREEN_PATTERNS : SCREEN_PATTERNS.filter((p) => p.cat === f);
  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: TEXT1,
          margin: "0 0 16px",
        }}
      >
        Pattern
      </h1>
      <Tab
        tabs={[
          { id: "ui", label: "UI Pattern", count: SCREEN_PATTERNS.length },
          { id: "ux", label: "UX Pattern", count: 0 },
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "ui" && (
        <div>
          <div
            style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}
          >
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setF(c)}
                style={{
                  padding: "5px 14px",
                  borderRadius: 20,
                  border: `1px solid ${f === c ? BRAND : BORDER}`,
                  background: f === c ? BRAND_LOW : "transparent",
                  color: f === c ? BRAND_HIGH : TEXT3,
                  fontSize: 12,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {c === "all" ? "전체" : c}
              </button>
            ))}
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}
          >
            {fl.map((p) => (
              <div
                key={p.id}
                style={{
                  background: SURFACE,
                  border: `1px solid ${BORDER}`,
                  borderRadius: 10,
                  padding: "18px 16px",
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    padding: "2px 8px",
                    borderRadius: 4,
                    background: (CAT_COLORS[p.cat] || "#6B7280") + "18",
                    color: CAT_COLORS[p.cat] || "#6B7280",
                  }}
                >
                  {p.cat}
                </span>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: TEXT1,
                    marginTop: 8,
                    marginBottom: 4,
                  }}
                >
                  {p.name}
                </div>
                <div style={{ fontSize: 12, color: TEXT3 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "ux" && (
        <div style={{ textAlign: "center", padding: "80px 0", color: TEXT3 }}>
          UX Pattern 준비 중
        </div>
      )}
    </div>
  );
}
