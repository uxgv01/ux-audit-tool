export type Severity = "critical" | "warning";
export type Scope = "brand" | "separate" | "usability";
export type ScoringMode = "deduction" | "judgment" | "bonus";
export type AuditMode = "image" | "figma" | "url";
export type Verdict = "PASS" | "FAIL";

export interface RuleMeta {
  cat?: string;
  tag?: string;
  threshold?: string;
  [k: string]: unknown;
}

export interface Rule {
  id: string;
  rule: string;
  severity: Severity;
  auto: boolean;
  ctx: string;
  meta: RuleMeta;
}

export interface RuleSet {
  id: string;
  name: string;
  version: string;
  description: string;
  scope: Scope[];
  rules: Rule[];
  weight: number;
  enabled: boolean;
  color: string;
  scoringMode: ScoringMode;
  promptFormat: (r: Rule) => string;
}

export type RuleSetInit = Partial<Omit<RuleSet, "id" | "name" | "rules">> &
  Pick<RuleSet, "id" | "name" | "rules">;

export interface Registry {
  getAll(): RuleSet[];
  get(id: string): RuleSet | undefined;
  add(c: RuleSetInit): RuleSet;
  remove(id: string): boolean;
  toggle(id: string): void;
  setWeight(id: string, w: number): void;
  getActive(scope: Scope): RuleSet[];
  getRuleCount(scope: Scope): number;
  clone(): Registry;
}

export interface AiVerdict {
  id: string;
  verdict: "pass" | "fail" | "skip" | "b" | "n" | "p" | "f" | "o" | string;
  reason: string;
  region: [number, number, number, number] | null;
  advice: string;
}

export interface Issue {
  id: string;
  msg: string;
  fix: string;
  setId: string;
  setName: string;
  setColor: string;
  severity: Severity;
  meta: RuleMeta;
  deduction: number;
  region: [number, number, number, number] | null;
  advice: string;
}

export interface PassItem {
  id: string;
  msg: string;
  setName: string;
  aiReason?: string;
}

export interface SkipItem {
  id: string;
  msg: string;
  setName: string;
}

export interface OutOfScopeItem {
  id: string;
  msg: string;
  setName: string;
}

export interface BonusItem {
  id: string;
  msg: string;
  setColor: string;
  reason: string;
  earned: boolean;
}

export interface SetBreakdownEntry {
  name: string;
  color: string;
  maxPoints: number;
  scored: number;
  total: number;
  inScope: number;
  fail: number;
  pass: number;
  mode: ScoringMode;
}

export interface ScreenAnalysis {
  p?: string;
  u?: string;
  f?: string[];
  st?: string;
}

export interface AuditResult {
  score: number;
  baseScore: number;
  bonus: number;
  verdict: Verdict;
  setBreakdown: Record<string, SetBreakdownEntry>;
  issues: Issue[];
  passes: PassItem[];
  skipped: SkipItem[];
  outOfScope: OutOfScopeItem[];
  bonusItems: BonusItem[];
  scoredCount: number;
  skippedCount: number;
  outOfScopeCount: number;
  coverage: number;
  timestamp: string;
  screenAnalysis?: ScreenAnalysis;
  auditMode?: AuditMode;
  serviceType?: Scope;
  modelUsed?: string;
  input?: AuditInput;
  id?: number;
}

export interface AuditInput {
  type: "image" | "figma" | "url";
  screenName: string;
  imagePreview: string | null;
  serviceType: Scope;
}

export interface RunAuditOptions {
  mode?: AuditMode;
  image?: string | null;
  figmaUrl?: string | null;
  pageUrl?: string | null;
  serviceType?: Scope;
  modelKey?: string;
}

export type Page =
  | "dashboard"
  | "audit-brand"
  | "audit-separate"
  | "audit-usability"
  | "results"
  | "insights"
  | "qarules"
  | "checklist"
  | "cx-expect"
  | "components"
  | "uirules"
  | "pattern"
  | "registry";
