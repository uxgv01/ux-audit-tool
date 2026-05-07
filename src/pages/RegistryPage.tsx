import { useState } from "react";
import {
  BG,
  BORDER,
  BRAND,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT3,
  modeColors,
  modeLabels,
} from "../lib/theme";
import { useRegistry } from "../context/RegistryContext";
import type { Rule, RuleSetInit } from "../lib/types";

export function RegistryPage() {
  const { reg, setReg } = useRegistry();
  const [showAdd, setShowAdd] = useState(false);
  const [nj, setNj] = useState("");
  const [ae, setAe] = useState<string | null>(null);
  const sets = reg.getAll();

  const handleAdd = () => {
    try {
      setAe(null);
      const p = JSON.parse(nj) as RuleSetInit;
      if (!p.id || !p.name || !p.rules?.length) throw new Error("필수필드 누락");
      p.rules.forEach((r: Rule) => {
        r.severity = r.severity || "warning";
        r.ctx = r.ctx || "all";
        r.meta = r.meta || {};
      });
      const n = reg.clone();
      n.add(p);
      setReg(n);
      setNj("");
      setShowAdd(false);
    } catch (e) {
      setAe(e instanceof Error ? e.message : String(e));
    }
  };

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
        Rules Registry
      </h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginBottom: 24,
        }}
      >
        {sets.map((s) => (
          <div
            key={s.id}
            style={{
              background: SURFACE,
              border: `1px solid ${s.enabled ? s.color : BORDER}`,
              borderRadius: 10,
              padding: "16px 20px",
              opacity: s.enabled ? 1 : 0.5,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                onClick={() => {
                  const n = reg.clone();
                  n.toggle(s.id);
                  setReg(n);
                }}
                style={{
                  width: 44,
                  height: 24,
                  borderRadius: 12,
                  border: "none",
                  background: s.enabled ? "#059669" : "#D1D5DB",
                  cursor: "pointer",
                  position: "relative",
                  padding: 0,
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    background: "#fff",
                    position: "absolute",
                    top: 3,
                    left: s.enabled ? 23 : 3,
                    transition: "left .2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </button>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: TEXT1 }}>
                    {s.name}
                  </span>
                  <span
                    style={{
                      fontSize: 9,
                      padding: "2px 8px",
                      borderRadius: 10,
                      background: modeColors[s.scoringMode] + "18",
                      color: modeColors[s.scoringMode],
                      fontWeight: 600,
                    }}
                  >
                    {modeLabels[s.scoringMode]}
                  </span>
                  <span style={{ fontSize: 10, color: TEXT3 }}>
                    {s.rules.length}개
                  </span>
                </div>
                <div style={{ fontSize: 12, color: TEXT3, marginTop: 2 }}>
                  {s.description}
                </div>
              </div>
              <div style={{ textAlign: "center", minWidth: 80 }}>
                <div style={{ fontSize: 10, color: TEXT3 }}>Weight</div>
                <input
                  type="number"
                  value={s.weight}
                  min={0}
                  max={100}
                  onChange={(e) => {
                    const n = reg.clone();
                    n.setWeight(s.id, +e.target.value);
                    setReg(n);
                  }}
                  style={{
                    width: 60,
                    padding: "4px 8px",
                    borderRadius: 6,
                    border: `1px solid ${BORDER}`,
                    fontSize: 14,
                    fontWeight: 700,
                    textAlign: "center",
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <button
                onClick={() => {
                  const n = reg.clone();
                  n.remove(s.id);
                  setReg(n);
                }}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "1px solid #FECACA",
                  background: "#FEF2F2",
                  color: "#DC2626",
                  fontSize: 11,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                삭제
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setShowAdd(!showAdd)}
        style={{
          padding: "11px 24px",
          borderRadius: 8,
          border: `1.5px dashed ${BRAND}`,
          background: showAdd ? BRAND_LOW : SURFACE,
          color: BRAND,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          fontFamily: "inherit",
          width: "100%",
        }}
      >
        {showAdd ? "닫기" : "+ 룰셋 추가 (JSON)"}
      </button>
      {showAdd && (
        <div
          style={{
            marginTop: 12,
            background: SURFACE,
            border: `1px solid ${BORDER}`,
            borderRadius: 10,
            padding: 20,
          }}
        >
          <textarea
            value={nj}
            onChange={(e) => setNj(e.target.value)}
            rows={8}
            placeholder='{"id":"new","name":"New","rules":[{"id":"N01","rule":"룰 텍스트"}]}'
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 8,
              border: `1px solid ${BORDER}`,
              fontSize: 12,
              fontFamily: "monospace",
              resize: "vertical",
              boxSizing: "border-box",
              background: BG,
            }}
          />
          {ae && (
            <div style={{ marginTop: 8, color: "#DC2626", fontSize: 12 }}>⚠ {ae}</div>
          )}
          <button
            onClick={handleAdd}
            style={{
              marginTop: 10,
              padding: "10px 24px",
              borderRadius: 8,
              border: "none",
              background: BRAND,
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            추가
          </button>
        </div>
      )}
    </div>
  );
}
