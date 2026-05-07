import { useState } from "react";
import {
  BORDER,
  BRAND,
  BRAND_HIGH,
  SURFACE,
  TEXT1,
  TEXT3,
} from "../lib/theme";
import { ResultPopup } from "../components/ResultPopup";
import type { AuditResult, Page } from "../lib/types";

interface ResultsPageProps {
  archive: AuditResult[];
  onNav: (page: Page) => void;
}

export function ResultsPage({ archive, onNav }: ResultsPageProps) {
  const [popup, setPopup] = useState<AuditResult | null>(null);
  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: TEXT1,
              margin: "0 0 4px",
            }}
          >
            Audit Results
          </h1>
          <p style={{ color: TEXT3, margin: 0, fontSize: 13 }}>{archive.length}건</p>
        </div>
        <button
          onClick={() => onNav("audit-brand")}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: "none",
            background: `linear-gradient(135deg,${BRAND},${BRAND_HIGH})`,
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          + 새 Audit
        </button>
      </div>

      {archive.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: TEXT3 }}>
          결과 없음
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {archive
            .slice()
            .reverse()
            .map((r) => {
              const ok = r.verdict === "PASS";
              return (
                <button
                  key={r.id}
                  onClick={() => setPopup(r)}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 10,
                    borderLeft: `4px solid ${ok ? "#059669" : "#DC2626"}`,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                    }}
                  >
                    <svg viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={BORDER}
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={ok ? "#059669" : "#DC2626"}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${r.score * 2.64} 264`}
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {r.score}
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: TEXT1 }}>
                      {r.input?.screenName || "—"}
                    </div>
                    <div style={{ fontSize: 11, color: TEXT3, marginTop: 2 }}>
                      이슈{r.issues.length}
                      {r.bonus > 0 && (
                        <span style={{ color: "#059669" }}>
                          {" "}
                          +{r.bonus.toFixed(1)}
                        </span>
                      )}{" "}
                      · {r.modelUsed} · {r.timestamp}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "4px 14px",
                      borderRadius: 20,
                      background: ok ? "#ECFDF5" : "#FEF2F2",
                      color: ok ? "#059669" : "#DC2626",
                    }}
                  >
                    {r.verdict}
                  </span>
                </button>
              );
            })}
        </div>
      )}
      {popup && <ResultPopup result={popup} onClose={() => setPopup(null)} />}
    </div>
  );
}
