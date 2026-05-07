import { BORDER, SURFACE, TEXT1, TEXT3, sevCfg } from "../lib/theme";
import { CX_RULES } from "../lib/data";

export function CXPage() {
  const cats = [...new Set(CX_RULES.map((r) => r.meta?.cat || ""))];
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
        고객기대수준
      </h1>
      <p style={{ color: TEXT3, margin: "0 0 20px", fontSize: 13 }}>
        Density·Grouping·Hierarchy {CX_RULES.length}개
      </p>
      {cats.map((cat) => (
        <div key={cat} style={{ marginBottom: 20 }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: TEXT1,
              margin: "0 0 8px",
            }}
          >
            {cat}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {CX_RULES.filter((r) => (r.meta?.cat || "") === cat).map((r) => (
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
