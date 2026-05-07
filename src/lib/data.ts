import type { Rule, RuleMeta, Severity } from "./types";

type RawRule = readonly [
  string,
  Severity?,
  boolean?,
  string?,
  string?,
  RuleMeta?,
];

function mk(
  pfx: string,
  cat: string,
  items: ReadonlyArray<RawRule>,
  _unused?: number,
): Rule[] {
  void _unused;
  return items.map((r, i) => ({
    id: `${pfx}${String(i + 1).padStart(2, "0")}`,
    rule: r[0],
    severity: r[1] || "warning",
    auto: r[2] || false,
    ctx: r[3] || "all",
    meta: { cat, tag: r[4] || "공통", ...(r[5] || {}) },
  }));
}

export const UX_POLICY: Rule[] = [
  ...mk("PF_SD_", "기본값 최적화", [
    ["기본값은 사용자 데이터 기반으로 설정", "critical"],
    ["반복 입력 정보는 자동 완성 제공", "warning", false, "form"],
    ["기본값은 합리적 설정+수정 가능", "critical"],
  ]),
  ...mk("PF_RM_", "맥락 기반 정보", [
    ["무관한 정보는 노출하지 않는다"],
    ["의사결정 시점에 활용 가능한 정보만", "critical"],
    ["정보는 점진적으로 노출", "warning", false, "flow"],
  ]),
  ...mk("MS_FA_", "핵심 행동 중심", [
    ["한 화면 하나의 주요 행동 중심", "critical"],
    ["보조 기능은 방해하지 않는 수준"],
    ["복잡한 작업은 단위로 분해", "warning", false, "flow,form"],
  ]),
  ...mk("BT_NH_", "투명한 정보", [
    ["비용·조건은 명확하게 표시", "critical"],
    ["탈퇴·해지 쉽게 접근 가능", "critical"],
    ["다크 패턴 금지", "critical"],
  ]),
  ...mk("BT_SR_", "결과 가시성", [
    ["중요 변경은 결과 예측 제공"],
    ["결과는 변화 상태 명확 인지"],
  ]),
  ...mk("SF_LW_", "행동 흐름 유도", [
    ["다음 단계는 명확한 CTA", "critical"],
    ["복잡한 과정은 단계별 가이드", "warning", false, "flow"],
  ]),
  ...mk("SF_CA_", "작업 연속성", [
    ["진행 상태+입력 자동 저장", "critical", false, "dynamic"],
    ["재진입 시 마지막 상태 복원", "warning", false, "dynamic"],
    ["다양한 환경에서 동기화", "warning", false, "dynamic"],
  ]),
];

export const UX_CL: Rule[] = [
  ...mk("UXC_GL_", "목표", [
    ["사용자 목표가 명확한가?"],
    ["비즈니스 목표에 부합?"],
    ["이 기능이 없으면 불편함이 있는가?"],
  ]),
  ...mk("UXC_CT_", "맥락", [
    ["타깃 사용자가 명확?"],
    ["사용 상황 고려?"],
    ["권한/상태 차이 반영?", "warning", false, "form,error"],
  ]),
  ...mk("UXC_IA_", "정보구조", [
    ["메뉴 명칭 직관적?", "warning", false, "list,info"],
    ["메뉴 깊이 3단계 이하?", "warning", false, "dynamic"],
    ["길을 잃지 않는 구조?", "warning", false, "flow"],
    ["다음 경로 즉시 인지?"],
  ]),
  ...mk("UXC_FL_", "여정", [
    ["흐름이 예측 가능?", "warning", false, "flow"],
    ["불필요한 단계 없는가?", "warning", false, "flow,form"],
    ["되돌리기 가능?", "warning", false, "flow,form"],
    ["중단 시 재진입?", "warning", false, "dynamic"],
  ]),
  ...mk("UXC_CG_", "인지부하", [
    ["너무 많은 결정 요구?"],
    ["중요 정보 시각 강조?"],
    ["용어 친화적?"],
    ["직관적 인지?"],
  ]),
  ...mk("UXC_IT_", "상호작용", [
    ["시스템 상태 보이는가?", "warning", false, "dynamic"],
    ["실수 방지 적절?", "warning", false, "form,error"],
  ]),
  ...mk("UXC_CS_", "일관성", [
    ["동일 행동=동일 결과?", "warning", false, "dynamic"],
    ["한번 배우면 적용 가능?"],
    ["예외 최소화?", "warning", false, "flow,form"],
  ]),
  ...mk("UXC_EG_", "엣지케이스", [
    ["빈/로딩/실패 상태 정의?", "warning", false, "error,list"],
    ["오류 시 대안?", "warning", false, "error"],
    ["권한별 분기 명확?", "warning", false, "error,form"],
    ["예상 밖에도 안정적?", "warning", false, "dynamic"],
  ]),
  ...mk("UXC_EX_", "확장성", [["확장 가능 구조?"], ["운영 효율화?"]]),
];

export const UI_CL: Rule[] = [
  ...mk("UIC_VC_", "시각일관성", [
    ["DS 컴포넌트 사용?"],
    ["컬러 가이드 부합?"],
    ["보더/라운드 일관?"],
    ["동일 기능=동일 UI?"],
  ]),
  ...mk("UIC_CS_", "컴포넌트상태", [
    ["기본/Hover/Disabled 정의?", "warning", false, "form,dynamic"],
    ["에러 상태 UI?", "warning", false, "error,form"],
    ["로딩 상태?", "warning", false, "dynamic"],
    ["빈 상태?", "warning", false, "list,error"],
    ["상태 변화 인지?", "warning", false, "dynamic"],
  ]),
  ...mk("UIC_TP_", "타이포", [["폰트 가이드 일치?"], ["강조 남용?"]]),
  ...mk("UIC_CC_", "컬러대비", [
    ["비활성/활성/에러 명확?", "warning", false, "form,error"],
    ["다크모드 가독성?", "warning", false, "dynamic"],
  ]),
  ...mk("UIC_IN_", "인터랙션", [
    ["작동 요소 시각 명확?"],
    ["애니메이션 과도?", "warning", false, "dynamic"],
    ["전환 자연스러운가?", "warning", false, "dynamic"],
    ["피드백 즉시?", "warning", false, "dynamic"],
  ]),
  ...mk("UIC_RS_", "반응형", [
    ["멀티디바이스?", "warning", false, "dynamic"],
    ["화면회전?", "warning", false, "dynamic"],
    ["작은 화면 정보손실?"],
  ]),
  ...mk("UIC_QC_", "UI품질", [["기존 서비스와 어색?"], ["불필요 장식?"]]),
];

const DS_RULES_RAW: Rule[] = [
  ...mk("DS_", "토큰", [
    ["하드코딩 컬러 금지", "critical", true],
    ["텍스트 스타일 토큰 필수", "critical", true],
  ]),
  ...mk(
    "DS_",
    "프레임",
    [
      ["최상위 프레임 402px", "critical", true],
      ["frame-base 매핑", "critical", true],
      ["onFrameHigh 규칙", "critical", true],
    ],
    3,
  ),
  ...mk(
    "DS_",
    "레이아웃",
    [
      ["모듈 좌우 마진 20px", "warning", true],
      ["paddingTop 규칙", "warning", true],
      ["CTA 앞 spacer", "critical", true],
    ],
    6,
  ),
  ...mk(
    "DS_",
    "컴포넌트",
    [
      ["Segment 최대 3개", "warning", true],
      ["BtnGroup 수동조립 금지", "critical"],
      ["Button 아이콘 1개", "warning", true],
      ["Tab 최소 2개", "warning", true],
    ],
    9,
  ),
  ...mk(
    "DS_",
    "텍스트",
    [
      ["word-break 규칙", "warning", true],
      ["기본값 텍스트 잔존 금지", "critical", true],
      ["CTA 1줄 제한", "warning"],
    ],
    13,
  ),
  ...mk("DS_", "카드", [["frame-high 카드 규칙", "critical", true]], 16),
  ...mk(
    "DS_",
    "컴포넌트2",
    [
      ["CLC 오버라이드 금지", "critical"],
      ["MH desc OFF", "warning", true],
    ],
    17,
  ),
];
DS_RULES_RAW.forEach((x, i) => {
  x.id = "DS_" + String(i + 1).padStart(2, "0");
});
export const DS_RULES: Rule[] = DS_RULES_RAW;

export const RB_A: Rule[] = [
  ...mk("RB_A01_", "A-01.일관성", [
    ["레이아웃·컴포넌트 일관 규칙", "critical"],
    ["시각표현 동일 규격", "critical"],
    ["기능작동 동일 방식", "critical", false, "dynamic"],
    ["문구·용어 통일 어투", "warning", false, "all", "UX Writing"],
    ["메뉴명·에러메시지 동일 규칙", "warning", false, "all", "UX Writing"],
  ]),
  ...mk("RB_A02_", "A-02.효율성", [
    ["최단 경로 접근", "critical"],
    ["필요 정보만 노출", "critical"],
    ["유사 정보 그룹 묶기", "warning", false, "all", "레이아웃"],
    ["강조 우선순위 위계", "warning", false, "all", "레이아웃"],
    ["컬러 인지 방해 안됨", "warning", false, "all", "컬러"],
    ["불필요 모션 배제", "warning", false, "dynamic"],
  ]),
  ...mk("RB_A03_", "A-03.가독성", [
    ["중요 정보 명확 배치", "critical", false, "all", "레이아웃"],
    ["정보량 가독성 범위", "warning", false, "all", "레이아웃"],
    ["서체 밸런스", "warning", false, "all", "타이포"],
    ["자간·행간 적절", "warning", false, "all", "타이포"],
    ["최소 폰트 준수", "critical", false, "all", "타이포"],
    ["아이콘 익숙+단순", "warning", false, "all", "아이콘"],
    ["메뉴명 명확 구분+쉬운 명칭", "warning", false, "all", "UX Writing"],
  ]),
  ...mk("RB_A04_", "A-04.조작용이", [
    ["조작 컴포넌트 시각 구분", "critical"],
    ["최소 터치 영역", "critical"],
    ["인접 터치영역 간격", "critical"],
    ["선택 취소 방법", "warning", false, "form"],
    ["선택/미선택 시각 구분", "warning"],
    ["스크롤 어포던스", "warning", false, "list"],
    ["맥락 피드백", "warning", false, "dynamic"],
  ]),
  ...mk("RB_A05_", "A-05.예측가능", [
    ["어포던스 제공", "critical"],
    ["신규 기능 튜토리얼", "warning", false, "dynamic"],
    ["placeholder 제공", "warning", false, "form"],
    ["여러 단계 진행 상태 명시", "critical", false, "flow"],
    ["대기 시 로딩", "critical", false, "dynamic"],
  ]),
  ...mk("RB_A06_", "A-06.정보구조", [
    ["메뉴 구조 논리적", "critical"],
    ["주요 메뉴 최소 단계", "critical"],
    ["현재 위치 표시", "warning"],
    ["메뉴 중복 방지", "warning"],
    ["중요 콘텐츠 상단", "warning"],
    ["팝업 1개만+외 비활성", "critical", false, "dynamic"],
  ]),
  ...mk("RB_A07_", "A-07.오류방지", [
    ["오류 시 해결 안내", "critical", false, "error"],
    ["에러메시지 간결", "critical", false, "error", "UX Writing"],
    ["이전 단계 되돌리기", "critical", false, "flow"],
    ["컴포넌트 상태 시각 구분", "critical"],
    ["민감정보 포함 금지", "critical", false, "all", "UX Writing"],
  ]),
  ...mk("RB_A08_", "A-08.접근성", [
    ["대체 텍스트", "critical", false, "dynamic"],
    ["명도 대비 4.5:1", "critical", false, "all", "컬러"],
    [
      "동일 텍스트·형태를 색상만으로 구분 금지(텍스트·아이콘 변경 시 해당없음)",
      "critical",
      false,
      "all",
      "컬러",
    ],
    ["깜빡임 금지", "critical", false, "dynamic"],
  ]),
];

export const RB_B: Rule[] = [
  ...mk("RB_B01_", "B-01.정체성", [
    ["브랜드 메시지 UX 전달", "warning", false, "all", "가치"],
    ["서비스 방향성 표현", "warning", false, "all", "가치"],
    ["톤앤매너 반영", "warning", false, "all", "UX Writing"],
    ["시각·언어 정체성 일관"],
    ["자기표현 수단", "warning", false, "all", "가치"],
  ]),
  ...mk("RB_B02_", "B-02.공감성", [
    ["개인화 경험"],
    ["피드백 기능개선"],
    ["환경 고려 정보"],
    ["다양성 고려 표현", "warning", false, "all", "UX Writing"],
    ["연결감·소속감 기능", "warning", false, "all", "가치"],
    ["감사·환영 메시지", "warning", false, "all", "UX Writing"],
  ]),
  ...mk("RB_B03_", "B-03.보편성", [
    ["최신 UX 트렌드"],
    ["현대 가치(ESG)", "warning", false, "all", "가치"],
    ["최신 디바이스 호환"],
    ["경쟁서비스 기본기능"],
    ["업계 표준 준수"],
    ["다국어 지원", "warning", false, "all", "UX Writing"],
    ["일반 기대수준 만족"],
  ]),
  ...mk("RB_B04_", "B-04.조화성", [
    ["환경 시각 통일감"],
    ["플랫폼 요소 조화"],
  ]),
  ...mk("RB_B05_", "B-05.신뢰성", [
    ["정보 정확+최신"],
    ["숫자 근거 함께"],
    ["올바른 결정 정보"],
    ["상태 실시간 안내", "warning", false, "dynamic"],
  ]),
  ...mk("RB_B06_", "B-06.확장성", [
    ["통합 쉬운 구조", "warning", false, "all", "가치"],
    ["타 플랫폼 준비", "warning", false, "all", "가치"],
    ["신기술 통합 구조", "warning", false, "all", "가치"],
    ["기술변화 유연대응", "warning", false, "all", "가치"],
  ]),
];

export const RB_C: Rule[] = [
  ...mk("RB_C01_", "C-01.혁신성", [
    ["최신 기술 융합"],
    ["새 인터랙션", "warning", false, "dynamic"],
    ["VR/AR/음성 통합"],
    ["신기술 안정 도입"],
    ["혁신적 페인포인트 해결", "warning", false, "all", "가치"],
  ]),
  ...mk("RB_C02_", "C-02.차별성", [
    ["획기적 단순화"],
    ["속도 현저 개선"],
    ["독자적 기능"],
    ["고유 경험", "warning", false, "all", "가치"],
    ["독창적 인터랙션", "warning", false, "dynamic"],
  ]),
  ...mk("RB_C03_", "C-03.탁월성", [
    ["최고 성능·안정성"],
    ["오류율 현저 낮음"],
    ["디테일 완벽"],
    ["일관된 품질"],
    ["모든 기기 동일 품질"],
  ]),
];

export const CX_RULES: Rule[] = [
  ...mk("CX_D1_", "Density-면적", [
    [
      "텍스트 면적 비율 13% 이하",
      "critical",
      false,
      "all",
      "Density",
      { threshold: "≤13%최적/13~20%주의/>20%위험" },
    ],
    ["면적 비율 20% 초과 과밀", "critical", false, "all", "Density"],
  ]),
  ...mk("CX_D2_", "Density-문자수", [
    [
      "한 화면(812px) 문자수 150자 이내",
      "critical",
      false,
      "all",
      "Density",
      { threshold: "≤150최적/151~250주의/>250위험(812px기준)" },
    ],
    ["문자수 250자 초과", "critical", false, "all", "Density"],
  ]),
  ...mk("CX_D3_", "Density-블록", [
    ["동일폰트 텍스트블록 2줄 이내", "warning", false, "all", "Density"],
    ["블록 줄수 편차 과도", "warning", false, "all", "Density"],
  ]),
  ...mk("CX_G1_", "Grouping-간격", [
    ["그룹간 간격 내부의 3배 이상", "warning", false, "all", "Grouping"],
    ["간격이 내부보다 좁아 혼란", "critical", false, "all", "Grouping"],
  ]),
  ...mk("CX_G2_", "Grouping-카드", [
    ["다중정보 항목에 카드블록형", "warning", false, "all", "Grouping"],
    ["개별선택 중요시 리스트카드형", "warning", false, "list", "Grouping"],
    ["비교중요시 리스트일반형", "warning", false, "list", "Grouping"],
  ]),
  ...mk("CX_H1_", "Hierarchy-크기", [
    ["핵심정보=화면내 최대 텍스트", "critical", false, "all", "Hierarchy"],
  ]),
  ...mk("CX_H2_", "Hierarchy-대비", [
    [
      "핵심정보 인접 텍스트 1.5배 이상",
      "critical",
      false,
      "all",
      "Hierarchy",
    ],
    ["대비 1.3배 미만 강조부족", "warning", false, "all", "Hierarchy"],
  ]),
];

export interface QaPillar {
  id: string;
  name: string;
  color: string;
  principles: { id: string; ko: string }[];
}

export const QA_PILLARS: QaPillar[] = [
  {
    id: "PF",
    name: "Perfect Fit",
    color: "#2563EB",
    principles: [
      { id: "SD", ko: "기본값 최적화" },
      { id: "RM", ko: "맥락 기반 정보" },
    ],
  },
  {
    id: "MS",
    name: "Make Sense",
    color: "#7C3AED",
    principles: [
      { id: "FA", ko: "핵심 행동 중심" },
      { id: "EU", ko: "직관적 이해" },
    ],
  },
  {
    id: "BT",
    name: "Be Transparent",
    color: "#059669",
    principles: [
      { id: "NH", ko: "투명한 정보" },
      { id: "SR", ko: "결과 가시성" },
    ],
  },
  {
    id: "SF",
    name: "Seamless Flow",
    color: "#D97706",
    principles: [
      { id: "LW", ko: "행동 흐름 유도" },
      { id: "CA", ko: "작업 연속성" },
    ],
  },
];

export interface UdsColor {
  token: string;
  hex: string;
  usage: string;
}

export const UDS_COLORS: Record<string, UdsColor[]> = {
  brand: [
    { token: "container-brand-primary", hex: "#FA2993", usage: "CTA" },
    { token: "container-brand-primary-low", hex: "#FEF1F7", usage: "배경" },
    { token: "text-brand-primary", hex: "#FA2993", usage: "텍스트" },
  ],
  base: [
    { token: "background-base-low", hex: "#FCFCFC", usage: "기본배경" },
    { token: "background-base-high", hex: "#F2F2F2", usage: "강조배경" },
    { token: "text-base-primary", hex: "#1A1A1A", usage: "기본텍스트" },
    { token: "text-base-secondary", hex: "#474747", usage: "보조" },
    { token: "border-base-higher", hex: "#EBEBEB", usage: "보더" },
  ],
  status: [
    { token: "status-text-negative", hex: "#DC2626", usage: "오류" },
    { token: "status-container-positive", hex: "#E6F9ED", usage: "성공" },
  ],
};

export interface UdsTypography {
  token: string;
  size: number;
  weight: number;
  lh: string;
  usage: string;
}

export const UDS_TYPOGRAPHY: UdsTypography[] = [
  { token: "display/medium", size: 28, weight: 700, lh: "130%", usage: "화면타이틀" },
  { token: "title/large", size: 32, weight: 700, lh: "48px", usage: "페이지타이틀" },
  { token: "title/small-1", size: 18, weight: 700, lh: "130%", usage: "섹션타이틀" },
  { token: "body/large", size: 18, weight: 500, lh: "150%", usage: "본문" },
  { token: "body/medium", size: 16, weight: 400, lh: "26px", usage: "설명" },
  { token: "label/medium", size: 16, weight: 500, lh: "auto", usage: "버튼/탭" },
  { token: "label/small", size: 12, weight: 500, lh: "18px", usage: "캡션" },
];

export interface UdsSpacingItem {
  token: string;
  value: string;
  usage: string;
}

export interface UdsSpacing {
  layout: UdsSpacingItem[];
  gap: UdsSpacingItem[];
  radius: UdsSpacingItem[];
}

export const UDS_SPACING: UdsSpacing = {
  layout: [
    { token: "layout-x-20", value: "20px", usage: "좌우마진" },
    { token: "layout-y-40", value: "40px", usage: "첫모듈상단" },
    { token: "layout-y-64", value: "64px", usage: "모듈간" },
  ],
  gap: [
    { token: "gap-8", value: "8px", usage: "버튼그룹" },
    { token: "gap-12", value: "12px", usage: "TextField간" },
    { token: "gap-16", value: "16px", usage: "Card간" },
  ],
  radius: [
    { token: "radius-none", value: "0px", usage: "프레임" },
    { token: "radius-small", value: "4px", usage: "버튼" },
    { token: "radius-medium", value: "8px", usage: "카드" },
    { token: "radius-large", value: "12px", usage: "BottomSheet" },
    { token: "radius-full", value: "9999px", usage: "칩" },
  ],
};

export interface UdsComponentCategory {
  cat: string;
  items: string[];
}

export const UDS_COMPONENTS: UdsComponentCategory[] = [
  { cat: "Navigation", items: ["Header", "Tab", "Bottom Navigation"] },
  { cat: "Button/CTA", items: ["Button Page", "CTA", "BtnGroup CTA", "BtnGroup Dialog"] },
  { cat: "Control", items: ["Checkbox", "Radio", "Toggle", "Segment", "Chip Group"] },
  { cat: "Input", items: ["Text Field", "Dropdown", "Search", "Textarea"] },
  {
    cat: "Content",
    items: ["Module Header", "Card", "List", "Content List Card", "Badge", "Footer"],
  },
  { cat: "Overlay", items: ["Bottom Sheet", "Dialog", "Snackbar", "Menu"] },
];

export interface ScreenPattern {
  id: string;
  name: string;
  cat: string;
  desc: string;
}

export const SCREEN_PATTERNS: ScreenPattern[] = [
  { id: "form-step", name: "Step Form", cat: "Form", desc: "단계별 입력" },
  { id: "form-simple", name: "Simple Form", cat: "Form", desc: "단일 입력" },
  { id: "dash-home", name: "My 홈", cat: "Dashboard", desc: "인사말+요금카드" },
  { id: "list-product", name: "Product List", cat: "List", desc: "Chip+Card" },
  { id: "detail-product", name: "상품 상세", cat: "Detail", desc: "스크롤+CTA" },
  { id: "overlay-sheet", name: "Bottom Sheet", cat: "Overlay", desc: "Dimmed+선택" },
  { id: "overlay-dialog", name: "Dialog", cat: "Overlay", desc: "322px" },
  { id: "special-empty", name: "Empty State", cat: "Special", desc: "아이콘+메시지" },
];
