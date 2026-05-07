import {
  BG,
  BORDER,
  BRAND,
  BRAND_LOW,
  SURFACE,
  TEXT1,
  TEXT2,
  TEXT3,
} from "../lib/theme";
import {
  IconBadge,
  IconBell,
  IconChev,
  IconDown,
  IconFile,
  IconFolder,
  IconGrid,
  IconPlay,
  IconPlus,
  IconSearch,
  IconUp,
} from "../icons";
import {
  CX_RULES,
  DS_RULES,
  RB_A,
  RB_B,
  RB_C,
  SCREEN_PATTERNS,
  UDS_COMPONENTS,
  UI_CL,
  UX_CL,
  UX_POLICY,
} from "../lib/data";
import type { Page } from "../lib/types";
import type { ReactElement } from "react";

interface DashboardProps {
  onNav: (page: Page) => void;
}

interface StatCard {
  l: string;
  v: string;
  s: string;
  sc: string;
  i: ReactElement;
  si: ReactElement;
}

interface AuditEntry {
  id: Page;
  color: string;
  bg: string;
  title: string;
  desc: string;
  tags: string[];
  icon: ReactElement;
}

interface RuleStat {
  l: string;
  v: number;
  s: string;
  t: Page;
}

export function Dashboard({ onNav }: DashboardProps) {
  const uxr = UX_POLICY.length + RB_A.length + RB_B.length + RB_C.length;
  const cl = UX_CL.length + UI_CL.length;

  const statCards: StatCard[] = [
    {
      l: "등록 프로젝트",
      v: "12개",
      s: "신규 등록",
      sc: "#059669",
      i: <IconFolder size={24} />,
      si: <IconPlus />,
    },
    {
      l: "연간 누적검수",
      v: "12,820건",
      s: "이번주 36건",
      sc: "#059669",
      i: <IconFile size={24} />,
      si: <IconUp />,
    },
    {
      l: "완료율",
      v: "85%",
      s: "이번주 2%↓",
      sc: "#DC2626",
      i: <IconGrid size={24} />,
      si: <IconDown />,
    },
    {
      l: "평균점수",
      v: "76점",
      s: "이번주 4점↑",
      sc: "#059669",
      i: <IconBadge size={24} />,
      si: <IconUp />,
    },
  ];

  const auditEntries: AuditEntry[] = [
    {
      id: "audit-brand",
      color: BRAND,
      bg: BRAND_LOW,
      title: "브랜드 서비스",
      desc: "UX/UI Rules 전체",
      tags: ["UX Policy", "Checklist", "Design System"],
      icon: (
        <svg width="44" height="44" viewBox="0 0 44 44">
          <rect width="44" height="44" rx="10" fill={BRAND_LOW} />
          <rect
            x="14"
            y="14"
            width="16"
            height="16"
            rx="2"
            transform="rotate(45 22 22)"
            fill={BRAND}
          />
        </svg>
      ),
    },
    {
      id: "audit-separate",
      color: "#7C3AED",
      bg: "#F5F3FF",
      title: "연계 서비스",
      desc: "U+디자인 시스템",
      tags: ["UX Policy", "Checklist"],
      icon: (
        <svg width="44" height="44" viewBox="0 0 44 44">
          <rect width="44" height="44" rx="10" fill="#F5F3FF" />
          <circle cx="22" cy="22" r="8" stroke="#7C3AED" strokeWidth="4" fill="none" />
        </svg>
      ),
    },
    {
      id: "audit-usability",
      color: "#059669",
      bg: "#ECFDF5",
      title: "외부 서비스 검증",
      desc: "통상적/학술적 UX룰",
      tags: ["UX Policy", "Checklist", "Theories"],
      icon: (
        <svg width="44" height="44" viewBox="0 0 44 44">
          <rect width="44" height="44" rx="10" fill="#ECFDF5" />
          <path
            d="M22 14v16M14 22h16"
            stroke="#059669"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  const ruleStats: RuleStat[] = [
    {
      l: "UX Rules",
      v: uxr,
      s: `정책${UX_POLICY.length}+룰북${RB_A.length + RB_B.length + RB_C.length}`,
      t: "qarules",
    },
    {
      l: "Checklist",
      v: cl,
      s: `UX${UX_CL.length}+UI${UI_CL.length}`,
      t: "checklist",
    },
    { l: "고객기대수준", v: CX_RULES.length, s: "정량기준", t: "cx-expect" },
    {
      l: "UI Asset",
      v: UDS_COMPONENTS.reduce((a, c) => a + c.items.length, 0),
      s: "컴포넌트+토큰",
      t: "components",
    },
    { l: "UI Rules", v: DS_RULES.length, s: `규칙${DS_RULES.length}`, t: "uirules" },
    {
      l: "Pattern",
      v: SCREEN_PATTERNS.length,
      s: `UI${SCREEN_PATTERNS.length}+UX 0`,
      t: "pattern",
    },
  ];

  return (
    <div style={{ height: "100vh", overflowY: "auto", background: BG }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px 0",
        }}
      >
        <h1 style={{ fontSize: 20, fontWeight: 700, color: TEXT1, margin: 0 }}>
          Welcome Back, Jaein
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <IconSearch size={20} />
          <IconBell size={20} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                background: "#D1D5DB",
              }}
            />
            <span style={{ fontSize: 13, color: TEXT2 }}>Jaein Jang</span>
            <IconChev size={14} />
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 40px 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 12,
            marginBottom: 12,
          }}
        >
          {statCards.map((s, i) => (
            <div
              key={i}
              style={{
                background: SURFACE,
                borderRadius: 12,
                padding: "22px 24px",
                minHeight: 130,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: `1px solid ${BORDER}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, color: TEXT3 }}>{s.l}</span>
                {s.i}
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: TEXT1,
                  letterSpacing: "-1px",
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12,
                  color: s.sc,
                }}
              >
                {s.si}
                {s.s}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "295px 1fr",
            gridTemplateRows: "auto auto",
            gap: 12,
          }}
        >
          <div
            style={{
              gridRow: "1/3",
              background: SURFACE,
              borderRadius: 12,
              border: `1px solid ${BORDER}`,
              padding: "22px 24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600, color: TEXT1 }}>
                검수 실행
              </span>
              <IconPlay size={24} />
            </div>
            {auditEntries.map((a, i) => (
              <button
                key={a.id}
                onClick={() => onNav(a.id)}
                style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  width: "100%",
                  padding: "18px 0",
                  borderTop: i > 0 ? `1px solid ${BORDER}` : "none",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "left",
                }}
              >
                {a.icon}
                <div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: TEXT1,
                      marginBottom: 2,
                    }}
                  >
                    {a.title}
                  </div>
                  <div style={{ fontSize: 12, color: TEXT3, marginBottom: 8 }}>
                    {a.desc}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {a.tags.map((t, ti) => (
                      <span
                        key={ti}
                        style={{
                          fontSize: 11,
                          padding: "3px 10px",
                          borderRadius: 4,
                          border: `1px solid ${BORDER}`,
                          color: TEXT2,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div
            style={{
              background: SURFACE,
              borderRadius: 12,
              border: `1px solid ${BORDER}`,
              padding: "22px 24px",
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: TEXT1,
                marginBottom: 16,
              }}
            >
              검수 Pass/Fail 추이
            </div>
            <div
              style={{
                height: 220,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: BG,
                borderRadius: 8,
                color: TEXT3,
                fontSize: 13,
              }}
            >
              검수 데이터 축적 후 표시
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6,1fr)",
              gap: 10,
            }}
          >
            {ruleStats.map((s, i) => (
              <button
                key={i}
                onClick={() => onNav(s.t)}
                style={{
                  background: SURFACE,
                  borderRadius: 12,
                  padding: "20px 14px",
                  border: `1px solid ${BORDER}`,
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  minHeight: 130,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = BRAND)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = BORDER)}
              >
                <div style={{ fontSize: 13, color: TEXT3 }}>{s.l}</div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: TEXT1,
                    letterSpacing: "-1px",
                  }}
                >
                  {s.v}
                </div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>{s.s}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
