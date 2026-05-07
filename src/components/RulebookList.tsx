import { BORDER, SURFACE, TEXT1, TEXT3, sevCfg } from "../lib/theme";
import { RB_A, RB_B, RB_C } from "../lib/data";
import type { Rule } from "../lib/types";

interface RulebookListProps {
  tier: "A" | "B" | "C";
}

export function RulebookList({ tier }: RulebookListProps) {
  const list: Rule[] = tier === "A" ? RB_A : tier === "B" ? RB_B : RB_C;
  const cats = [...new Set(list.map((r) => r.meta?.cat || ""))];
  return (
    <>
      {cats.map((cat) => {
        const inCat = list.filter((r) => (r.meta?.cat || "") === cat);
        return (
          <div key={cat} style={{ marginBottom: 20 }}>
            <h3
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: TEXT1,
                margin: "0 0 8px",
              }}
            >
              {cat} ({inCat.length})
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {inCat.map((r) => (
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
                      fontWeight: 600,
                      padding: "2px 7px",
                      borderRadius: 4,
                      background: sevCfg[r.severity]?.bg,
                      color: sevCfg[r.severity]?.c,
                    }}
                  >
                    {r.severity}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "monospace",
                      color: TEXT3,
                      width: 80,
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
        );
      })}
    </>
  );
}
