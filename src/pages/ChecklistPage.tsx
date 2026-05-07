import { useState } from "react";
import { BORDER, SURFACE, TEXT1, TEXT3 } from "../lib/theme";
import { Tab } from "../components/Tab";
import { UI_CL, UX_CL } from "../lib/data";

export function ChecklistPage() {
  const [tab, setTab] = useState("ux");
  const list = tab === "ux" ? UX_CL : UI_CL;
  const cats = [...new Set(list.map((r) => r.meta?.cat || ""))];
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
        Checklist
      </h1>
      <Tab
        tabs={[
          { id: "ux", label: "UX", count: UX_CL.length },
          { id: "ui", label: "UI", count: UI_CL.length },
        ]}
        active={tab}
        onChange={setTab}
      />
      {cats.map((cat) => (
        <div key={cat} style={{ marginBottom: 16 }}>
          <h3
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: TEXT1,
              margin: "0 0 8px",
            }}
          >
            {cat}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {list
              .filter((r) => (r.meta?.cat || "") === cat)
              .map((r) => (
                <div
                  key={r.id}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 8,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "monospace",
                      color: TEXT3,
                      width: 72,
                      flexShrink: 0,
                    }}
                  >
                    {r.id}
                  </span>
                  <span style={{ flex: 1, fontSize: 13, color: TEXT1 }}>
                    {r.rule}
                  </span>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
