import { useState } from "react";
import { BORDER, SURFACE, TEXT1, TEXT3, sevCfg } from "../lib/theme";
import { Tab } from "../components/Tab";
import { RulebookList } from "../components/RulebookList";
import { RB_A, RB_B, RB_C, UX_POLICY } from "../lib/data";

export function UXRulesPage() {
  const [tab, setTab] = useState("policy");
  const [tier, setTier] = useState<"A" | "B" | "C">("A");
  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: TEXT1,
          margin: "0 0 4px",
        }}
      >
        UX Rules
      </h1>
      <p style={{ color: TEXT3, margin: "0 0 16px", fontSize: 13 }}>
        Policy {UX_POLICY.length} + Rulebook {RB_A.length + RB_B.length + RB_C.length}
      </p>
      <Tab
        tabs={[
          { id: "policy", label: "UX Policy", count: UX_POLICY.length },
          {
            id: "rulebook",
            label: "UX Rulebook",
            count: RB_A.length + RB_B.length + RB_C.length,
          },
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "policy" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {UX_POLICY.map((r) => (
            <div
              key={r.id}
              style={{
                background: SURFACE,
                border: `1px solid ${BORDER}`,
                borderRadius: 8,
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "2px 7px",
                  borderRadius: 4,
                  background: sevCfg[r.severity].bg,
                  color: sevCfg[r.severity].c,
                }}
              >
                {sevCfg[r.severity].l}
              </span>
              <span style={{ flex: 1, fontSize: 13, color: TEXT1 }}>{r.rule}</span>
            </div>
          ))}
        </div>
      )}
      {tab === "rulebook" && (
        <div>
          <Tab
            tabs={[
              { id: "A", label: "A.기본UX(감점)", count: RB_A.length },
              { id: "B", label: "B.전략UX(가점)", count: RB_B.length },
              { id: "C", label: "C.Wow(가점)", count: RB_C.length },
            ]}
            active={tier}
            onChange={(id) => setTier(id as "A" | "B" | "C")}
            pill
          />
          <RulebookList tier={tier} />
        </div>
      )}
    </div>
  );
}
