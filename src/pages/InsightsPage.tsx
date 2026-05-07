import { BORDER, SURFACE, TEXT1, TEXT2, TEXT3 } from "../lib/theme";

interface InsightItem {
  icon: string;
  title: string;
  desc: string;
  color: string;
  bg: string;
}

const items: InsightItem[] = [
  {
    icon: "🔄",
    title: "반복 이슈 분석",
    desc: "검수 결과에서 반복 패턴 자동 탐지",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    icon: "📊",
    title: "조직 UX 수준 리포트",
    desc: "프로젝트별 평균 점수, 취약 영역 종합",
    color: "#0891B2",
    bg: "#ECFEFF",
  },
  {
    icon: "📈",
    title: "개선 효과 추적",
    desc: "동일 화면 재검수 이력 비교",
    color: "#059669",
    bg: "#ECFDF5",
  },
];

export function InsightsPage() {
  return (
    <div style={{ padding: "36px 44px", maxWidth: 1140, overflowY: "auto" }}>
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: TEXT1,
          margin: "0 0 24px",
        }}
      >
        Insights
      </h1>
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              background: SURFACE,
              border: `1px solid ${BORDER}`,
              borderRadius: 12,
              padding: "28px 24px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: item.color,
              }}
            />
            <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: TEXT1,
                marginBottom: 8,
              }}
            >
              {item.title}
            </div>
            <div
              style={{
                fontSize: 13,
                color: TEXT2,
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {item.desc}
            </div>
            <div
              style={{
                fontSize: 11,
                padding: "6px 12px",
                borderRadius: 8,
                background: item.bg,
                color: item.color,
              }}
            >
              데이터 축적 후 활성화
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "none", color: TEXT3 }} aria-hidden="true" />
    </div>
  );
}
