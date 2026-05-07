import { useState, type CSSProperties } from "react";
import { BRAND } from "../lib/theme";
import { IconChev, IconLogo } from "../icons";
import type { Page } from "../lib/types";

interface SideNavProps {
  active: Page;
  onNav: (page: Page) => void;
}

const auditItems: { id: Page; label: string }[] = [
  { id: "audit-brand", label: "브랜드 서비스" },
  { id: "audit-separate", label: "연계 서비스" },
  { id: "audit-usability", label: "외부 서비스 검증" },
];

const ruleItems: { id: Page; label: string }[] = [
  { id: "qarules", label: "UX Rules" },
  { id: "checklist", label: "Checklist" },
  { id: "cx-expect", label: "고객기대수준" },
  { id: "components", label: "UI Asset" },
  { id: "uirules", label: "UI Rules" },
  { id: "pattern", label: "Pattern" },
  { id: "registry", label: "Rules Registry" },
];

export function SideNav({ active, onNav }: SideNavProps) {
  const [auditOpen, setAuditOpen] = useState(true);
  const [rulesOpen, setRulesOpen] = useState(true);
  const baseBtn: CSSProperties = {
    border: "none",
    cursor: "pointer",
    textAlign: "left",
    fontFamily: "inherit",
    width: "100%",
    background: "transparent",
  };

  const topItem = (id: Page, label: string) => (
    <button
      key={id}
      onClick={() => onNav(id)}
      style={{
        ...baseBtn,
        display: "block",
        padding: "12px 20px",
        background: active === id ? BRAND + "1F" : "transparent",
        color: active === id ? BRAND : "rgba(255,255,255,0.6)",
        fontSize: 15,
        fontWeight: active === id ? 700 : 500,
        borderRadius: active === id ? 8 : 0,
      }}
    >
      {label}
    </button>
  );

  const subItem = (id: Page, label: string) => (
    <button
      key={id}
      onClick={() => onNav(id)}
      style={{
        ...baseBtn,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 28px",
        color: active === id ? BRAND : "rgba(255,255,255,0.35)",
        fontSize: 14,
        fontWeight: active === id ? 600 : 400,
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: active === id ? BRAND : "rgba(255,255,255,0.2)",
        }}
      />
      {label}
    </button>
  );

  const sectionToggle = (label: string, onToggle: () => void) => (
    <button
      onClick={onToggle}
      style={{
        ...baseBtn,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 20px",
        color: "rgba(255,255,255,0.6)",
        fontSize: 15,
        fontWeight: 500,
      }}
    >
      <span>{label}</span>
      <IconChev />
    </button>
  );

  return (
    <div
      style={{
        width: 240,
        minWidth: 240,
        background: "#1A1A1A",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        fontFamily: "'Pretendard',system-ui,sans-serif",
      }}
    >
      <div style={{ padding: "28px 20px 36px" }}>
        <IconLogo />
      </div>
      <div style={{ flex: 1, overflowY: "auto" }}>
        {topItem("dashboard", "Dashboard")}
        {sectionToggle("Audit", () => setAuditOpen(!auditOpen))}
        {auditOpen && auditItems.map((it) => subItem(it.id, it.label))}
        {topItem("results", "Results")}
        {topItem("insights", "Insights")}
        {sectionToggle("Rules", () => setRulesOpen(!rulesOpen))}
        {rulesOpen && ruleItems.map((it) => subItem(it.id, it.label))}
      </div>
    </div>
  );
}
