import { useState } from "react";
import {
  BG,
  BORDER,
  BRAND,
  BRAND_HIGH,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT2,
  TEXT3,
} from "../lib/theme";
import { Tab } from "../components/Tab";
import {
  UDS_COLORS,
  UDS_COMPONENTS,
  UDS_SPACING,
  UDS_TYPOGRAPHY,
} from "../lib/data";

type ColorGroup = keyof typeof UDS_COLORS;
type TokenTab = "color" | "typo" | "spacing" | "radius";

export function UIAssetPage() {
  const [tab, setTab] = useState("comp");
  const [dt, setDt] = useState<TokenTab>("color");
  const [cg, setCg] = useState<ColorGroup>("brand");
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
        UI Asset
      </h1>
      <Tab
        tabs={[
          {
            id: "comp",
            label: "Components",
            count: UDS_COMPONENTS.reduce((a, c) => a + c.items.length, 0),
          },
          { id: "token", label: "Design Tokens" },
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "comp" && (
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}
        >
          {UDS_COMPONENTS.map((cat, ci) => (
            <div
              key={ci}
              style={{
                background: SURFACE,
                border: `1px solid ${BORDER}`,
                borderRadius: 10,
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 600, color: TEXT1 }}>
                  {cat.cat}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: BRAND,
                    fontWeight: 600,
                    background: BRAND_LOW,
                    padding: "2px 8px",
                    borderRadius: 10,
                  }}
                >
                  {cat.items.length}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {cat.items.map((item, ii) => (
                  <span
                    key={ii}
                    style={{
                      fontSize: 11,
                      padding: "3px 8px",
                      borderRadius: 4,
                      background: BG,
                      color: TEXT2,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === "token" && (
        <div>
          <Tab
            tabs={[
              { id: "color", label: "Color" },
              { id: "typo", label: "Typography" },
              { id: "spacing", label: "Spacing" },
              { id: "radius", label: "Radius" },
            ]}
            active={dt}
            onChange={(id) => setDt(id as TokenTab)}
            pill
          />
          {dt === "color" && (
            <>
              <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                {(Object.keys(UDS_COLORS) as ColorGroup[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setCg(g)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 20,
                      border: `1px solid ${cg === g ? BRAND : BORDER}`,
                      background: cg === g ? BRAND_LOW : "transparent",
                      color: cg === g ? BRAND_HIGH : TEXT3,
                      fontSize: 12,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      textTransform: "capitalize",
                    }}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2,1fr)",
                  gap: 10,
                }}
              >
                {UDS_COLORS[cg].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      background: SURFACE,
                      border: `1px solid ${BORDER}`,
                      borderRadius: 8,
                      padding: "12px 14px",
                      display: "flex",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: c.hex,
                        border: "1px solid rgba(0,0,0,0.06)",
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          fontFamily: "monospace",
                          color: TEXT1,
                        }}
                      >
                        {c.token}
                      </div>
                      <div style={{ fontSize: 11, color: TEXT3 }}>
                        {c.hex}·{c.usage}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          {dt === "typo" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {UDS_TYPOGRAPHY.map((t, i) => (
                <div
                  key={i}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 8,
                    padding: "14px 18px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: Math.min(t.size, 24),
                      fontWeight: t.weight,
                      color: TEXT1,
                      minWidth: 200,
                    }}
                  >
                    {t.token}
                  </span>
                  <span style={{ fontSize: 11, color: TEXT3 }}>
                    {t.size}px·w{t.weight}·{t.usage}
                  </span>
                </div>
              ))}
            </div>
          )}
          {dt === "spacing" && (
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
            >
              {[
                { t: "Layout", d: UDS_SPACING.layout },
                { t: "Gap", d: UDS_SPACING.gap },
              ].map((g, gi) => (
                <div key={gi}>
                  <h3
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: TEXT1,
                      marginBottom: 10,
                    }}
                  >
                    {g.t}
                  </h3>
                  {g.d.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        background: SURFACE,
                        border: `1px solid ${BORDER}`,
                        borderRadius: 8,
                        padding: "10px 14px",
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        marginBottom: 6,
                      }}
                    >
                      <div
                        style={{
                          width: 60,
                          fontSize: 12,
                          fontFamily: "monospace",
                          color: TEXT1,
                        }}
                      >
                        {s.value}
                      </div>
                      <div
                        style={{
                          width: Math.min(parseInt(s.value), 80),
                          height: 16,
                          borderRadius: 3,
                          background: BRAND,
                          opacity: 0.5,
                        }}
                      />
                      <div style={{ fontSize: 11, color: TEXT3 }}>{s.token}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {dt === "radius" && (
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}
            >
              {UDS_SPACING.radius.map((r, i) => (
                <div
                  key={i}
                  style={{
                    background: SURFACE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 8,
                    padding: "20px 16px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: r.value,
                      border: `3px solid ${BRAND}`,
                      background: BRAND_LOW,
                      margin: "0 auto 10px",
                    }}
                  />
                  <div style={{ fontSize: 12, fontWeight: 600, color: TEXT1 }}>
                    {r.token}
                  </div>
                  <div style={{ fontSize: 11, color: TEXT3 }}>
                    {r.value}·{r.usage}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
