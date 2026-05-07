import { useState } from "react";
import {
  BORDER,
  BRAND,
  BRAND_HIGH,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT3,
  sevCfg,
} from "../lib/theme";
import { DS_RULES } from "../lib/data";

export function UIRulesPage() {
  const [f, setF] = useState("all");
  const cats = ["all", ...new Set(DS_RULES.map((r) => r.meta?.cat || ""))];
  const fl = f === "all" ? DS_RULES : DS_RULES.filter((r) => (r.meta?.cat || "") === f);
  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: TEXT1,
          margin: "0 0 20px",
        }}
      >
        UI Rules ({DS_RULES.length})
      </h1>
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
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
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {fl.map((r) => (
          <div
            key={r.id}
            style={{
              background: SURFACE,
              border: `1px solid ${BORDER}`,
              borderRadius: 8,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                padding: "3px 8px",
                borderRadius: 4,
                background: sevCfg[r.severity].bg,
                color: sevCfg[r.severity].c,
              }}
            >
              {sevCfg[r.severity].l}
            </span>
            <span
              style={{
                fontSize: 10,
                padding: "3px 8px",
                borderRadius: 4,
                background: BRAND_LOW,
                color: BRAND,
              }}
            >
              {String(r.meta?.cat ?? "")}
            </span>
            <span style={{ flex: 1, fontSize: 13, color: TEXT1 }}>{r.rule}</span>
            <span
              style={{
                fontSize: 10,
                padding: "3px 10px",
                borderRadius: 10,
                background: r.auto ? "#ECFDF5" : "#F3F4F6",
                color: r.auto ? "#059669" : "#9CA3AF",
              }}
            >
              {r.auto ? "Auto" : "Manual"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
