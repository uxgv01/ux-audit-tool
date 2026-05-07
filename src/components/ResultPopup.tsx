import { useState } from "react";
import {
  BG,
  BORDER,
  BRAND,
  SURFACE,
  TEXT1,
  TEXT3,
  modeColors,
  modeLabels,
} from "../lib/theme";
import type { AuditResult } from "../lib/types";

interface ResultPopupProps {
  result: AuditResult;
  onClose: () => void;
}

export function ResultPopup({ result, onClose }: ResultPopupProps) {
  const [si, setSi] = useState<number | null>(null);
  const [op, setOp] = useState({ issues: true, passes: false });
  const isPASS = result.verdict === "PASS";
  const earned = result.bonusItems || [];
  const breakdown = Object.values(result.setBreakdown || {});

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        onClick={onClose}
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }}
      />
      <div
        style={{
          position: "relative",
          width: "92%",
          maxWidth: 1100,
          height: "88vh",
          background: SURFACE,
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 24px",
            borderBottom: `1px solid ${BORDER}`,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>Audit Report</span>
            <span style={{ fontSize: 12, color: TEXT3 }}>
              {result.input?.screenName}
            </span>
            {result.modelUsed && (
              <span
                style={{
                  fontSize: 10,
                  padding: "3px 8px",
                  borderRadius: 12,
                  background: "#EDE9FE",
                  color: "#7C3AED",
                  fontWeight: 600,
                }}
              >
                {result.modelUsed}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: `1px solid ${BORDER}`,
              background: SURFACE,
              cursor: "pointer",
              fontSize: 16,
              color: TEXT3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "inherit",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "20px 24px",
              borderRight: `1px solid ${BORDER}`,
            }}
          >
            {/* Score + PASS/FAIL */}
            <div
              style={{
                display: "flex",
                gap: 0,
                marginBottom: 20,
                borderRadius: 12,
                overflow: "hidden",
                border: `1px solid ${isPASS ? "#BBF7D0" : "#FECACA"}`,
              }}
            >
              <div
                style={{
                  flex: "0 0 auto",
                  padding: "24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isPASS ? "#F0FDF4" : "#FFF5F5",
                  minWidth: 130,
                }}
              >
                <div style={{ position: "relative", width: 88, height: 88 }}>
                  <svg viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke={BORDER}
                      strokeWidth="6"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke={isPASS ? "#059669" : "#DC2626"}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${result.score * 2.64} 264`}
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      fontWeight: 800,
                      color: TEXT1,
                    }}
                  >
                    {result.score}
                  </div>
                </div>
                {result.bonus > 0 && (
                  <div style={{ marginTop: 6, fontSize: 11, color: TEXT3 }}>
                    Base {result.baseScore} +{" "}
                    <span style={{ color: "#059669" }}>+{result.bonus.toFixed(1)}</span>
                  </div>
                )}
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  background: isPASS ? "#ECFDF5" : "#FEF2F2",
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: isPASS ? "#059669" : "#DC2626",
                    marginBottom: 8,
                  }}
                >
                  {isPASS ? "PASS" : "FAIL"}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: isPASS ? "#065F46" : "#991B1B",
                    lineHeight: 1.6,
                    marginBottom: 10,
                  }}
                >
                  {isPASS
                    ? "기본 UX 기준을 충족합니다. 보완 사항을 참고하세요."
                    : "기본 UX 기준 미충족. 이슈 개선 후 재검수를 권장합니다."}
                </div>
                <div style={{ display: "flex", gap: 12, fontSize: 12 }}>
                  <span style={{ color: "#DC2626", fontWeight: 600 }}>
                    이슈 {result.issues.length}
                  </span>
                  <span style={{ color: "#059669" }}>통과 {result.passes.length}</span>
                  {result.coverage != null && (
                    <span style={{ color: "#2563EB" }}>커버리지 {result.coverage}%</span>
                  )}
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
                gap: 8,
                marginBottom: 16,
              }}
            >
              {breakdown.map((b, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: BG,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 600, color: TEXT1 }}>
                      {b.name}
                    </span>
                    <span
                      style={{
                        fontSize: 7,
                        padding: "1px 4px",
                        borderRadius: 3,
                        background: modeColors[b.mode] + "30",
                        color: modeColors[b.mode],
                        fontWeight: 700,
                      }}
                    >
                      {modeLabels[b.mode]}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: b.color }}>
                    {b.scored.toFixed(0)}
                    <span style={{ fontSize: 10, fontWeight: 400, color: TEXT3 }}>
                      /{b.maxPoints.toFixed(0)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 3,
                      borderRadius: 2,
                      background: BORDER,
                      marginTop: 4,
                    }}
                  >
                    <div
                      style={{
                        height: 3,
                        borderRadius: 2,
                        background: b.color,
                        width: `${b.maxPoints > 0 ? (b.scored / b.maxPoints) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Wow Bonus */}
            {earned.length > 0 && (
              <div
                style={{
                  marginBottom: 16,
                  padding: "14px 16px",
                  borderRadius: 10,
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                }}
              >
                <h3
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#059669",
                    margin: "0 0 8px",
                  }}
                >
                  ⊕ Wow 가점 ({earned.length}건)
                </h3>
                {earned.map((b, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 12,
                      color: "#065F46",
                      display: "flex",
                      gap: 6,
                      marginBottom: 3,
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>⊕</span>
                    {b.msg}
                    {b.reason && (
                      <span
                        style={{
                          fontSize: 10,
                          color: "#059669",
                          marginLeft: "auto",
                        }}
                      >
                        ({b.reason})
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Issues */}
            <h3
              onClick={() => setOp((p) => ({ ...p, issues: !p.issues }))}
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#DC2626",
                margin: "0 0 8px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  transform: op.issues ? "rotate(90deg)" : "none",
                  transition: "transform .15s",
                  display: "inline-block",
                  marginRight: 6,
                }}
              >
                ▸
              </span>
              {isPASS ? "보완 권장사항" : "이슈"} ({result.issues.length})
            </h3>
            {op.issues && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  marginBottom: 16,
                }}
              >
                {result.issues.map((iss, i) => (
                  <div
                    key={i}
                    onClick={() => setSi(si === i ? null : i)}
                    style={{
                      background: si === i ? "#FFF5F5" : "#fff",
                      border: `1px solid ${si === i ? "#FCA5A5" : BORDER}`,
                      borderRadius: 8,
                      padding: "10px 12px",
                      borderLeft: `3px solid ${iss.setColor || "#6B7280"}`,
                      cursor: "pointer",
                      transition: "all .12s",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 3,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          padding: "1px 5px",
                          borderRadius: 4,
                          background: (iss.setColor || "#6B7280") + "18",
                          color: iss.setColor || "#6B7280",
                        }}
                      >
                        {iss.setName}
                      </span>
                      {iss.meta?.cat && (
                        <span style={{ fontSize: 10, color: TEXT3 }}>
                          {String(iss.meta.cat)}
                        </span>
                      )}
                      {iss.region && (
                        <span
                          style={{
                            fontSize: 8,
                            padding: "1px 5px",
                            borderRadius: 3,
                            background: "#DBEAFE",
                            color: "#1D4ED8",
                            fontWeight: 600,
                          }}
                        >
                          영역
                        </span>
                      )}
                      {iss.advice && (
                        <span
                          style={{
                            fontSize: 8,
                            padding: "1px 5px",
                            borderRadius: 3,
                            background: "#FEF3C7",
                            color: "#92400E",
                            fontWeight: 600,
                          }}
                        >
                          어드바이스
                        </span>
                      )}
                      <span
                        style={{
                          fontSize: 10,
                          color: BRAND,
                          fontWeight: 600,
                          marginLeft: "auto",
                        }}
                      >
                        -{(iss.deduction || 0).toFixed(1)}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: TEXT1, fontWeight: 500 }}>
                      {iss.msg}
                    </div>
                    {iss.fix && si !== i && (
                      <div
                        style={{ fontSize: 11, color: "#059669", marginTop: 2 }}
                      >
                        → {iss.fix}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Passes */}
            <h3
              onClick={() => setOp((p) => ({ ...p, passes: !p.passes }))}
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#059669",
                margin: "0 0 8px",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  transform: op.passes ? "rotate(90deg)" : "none",
                  transition: "transform .15s",
                  display: "inline-block",
                  marginRight: 6,
                }}
              >
                ▸
              </span>
              통과 ({result.passes.length})
            </h3>
            {op.passes && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                  marginBottom: 16,
                }}
              >
                {result.passes.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "5px 10px",
                      borderRadius: 6,
                      background: "#F0FDF4",
                      fontSize: 12,
                      color: "#065F46",
                    }}
                  >
                    ✓ {p.msg}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div
            style={{
              width: 380,
              flexShrink: 0,
              overflowY: "auto",
              padding: "20px 24px",
              background: BG,
            }}
          >
            {result.input?.imagePreview && (
              <div
                style={{
                  background: SURFACE,
                  borderRadius: 10,
                  padding: 10,
                  border: `1px solid ${si !== null ? "#FCA5A5" : BORDER}`,
                  marginBottom: 16,
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src={result.input.imagePreview}
                    style={{ width: "100%", borderRadius: 8, display: "block" }}
                    alt=""
                  />
                  {si !== null &&
                    result.issues[si]?.region &&
                    (() => {
                      const [rx, ry, rw, rh] = result.issues[si].region!;
                      return (
                        <>
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: 8,
                              overflow: "hidden",
                              pointerEvents: "none",
                            }}
                          >
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background: "rgba(0,0,0,0.35)",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                left: `${rx}%`,
                                top: `${ry}%`,
                                width: `${rw}%`,
                                height: `${rh}%`,
                                background: "transparent",
                                boxShadow: "0 0 0 9999px rgba(0,0,0,0.35)",
                                border: "2.5px solid #DC2626",
                                borderRadius: 4,
                              }}
                            />
                          </div>
                          <div
                            style={{
                              position: "absolute",
                              left: `${rx}%`,
                              top: `${ry}%`,
                              transform: "translate(-1px,-100%)",
                              background: "#DC2626",
                              color: "#fff",
                              fontSize: 10,
                              fontWeight: 700,
                              padding: "2px 8px",
                              borderRadius: "4px 4px 0 0",
                            }}
                          >
                            {si + 1}. {result.issues[si].setName}
                          </div>
                        </>
                      );
                    })()}
                  {si !== null &&
                    result.issues[si] &&
                    !result.issues[si].region && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 8,
                          border: "2.5px solid #DC2626",
                          background: "rgba(220,38,38,0.05)",
                        }}
                      />
                    )}
                </div>
                {si === null && (
                  <div
                    style={{
                      fontSize: 10,
                      color: TEXT3,
                      marginTop: 6,
                      textAlign: "center",
                    }}
                  >
                    이슈를 클릭하면 표시됩니다
                  </div>
                )}
              </div>
            )}

            {/* Advice */}
            {si !== null &&
              result.issues[si] &&
              (result.issues[si].advice || result.issues[si].fix) && (
                <div
                  style={{
                    background: "#FFF7ED",
                    border: "1px solid #FED7AA",
                    borderRadius: 10,
                    padding: 16,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: "#DC2626",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {si + 1}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#9A3412" }}>
                      개선 어드바이스
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: TEXT1,
                      marginBottom: 6,
                    }}
                  >
                    {result.issues[si].msg}
                  </div>
                  {result.issues[si].advice && (
                    <div
                      style={{
                        fontSize: 13,
                        color: "#9A3412",
                        lineHeight: 1.7,
                        padding: "10px 14px",
                        background: "#FFF",
                        borderRadius: 8,
                        border: "1px solid #FDBA74",
                      }}
                    >
                      {result.issues[si].advice}
                    </div>
                  )}
                  {!result.issues[si].advice && result.issues[si].fix && (
                    <div style={{ fontSize: 12, color: "#B45309" }}>
                      → {result.issues[si].fix}
                    </div>
                  )}
                </div>
              )}

            <div
              style={{
                background: SURFACE,
                borderRadius: 10,
                padding: 14,
                border: `1px solid ${BORDER}`,
              }}
            >
              <div style={{ fontSize: 11, color: TEXT3, marginBottom: 8 }}>
                룰셋별 결과
              </div>
              {breakdown.map((b, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: b.color }}>{b.name}</span>
                    <span style={{ color: TEXT3 }}>
                      {b.pass}/{b.inScope}
                      {b.mode === "bonus" ? " found" : ` · ${b.fail}fail`}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 5,
                      borderRadius: 3,
                      background: BORDER,
                      marginTop: 3,
                    }}
                  >
                    <div
                      style={{
                        height: 5,
                        borderRadius: 3,
                        background: b.color,
                        width: `${b.maxPoints > 0 ? (b.scored / b.maxPoints) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
