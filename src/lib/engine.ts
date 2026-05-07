import type {
  AiVerdict,
  AuditMode,
  AuditResult,
  BonusItem,
  Issue,
  OutOfScopeItem,
  PassItem,
  Registry,
  RunAuditOptions,
  Scope,
  ScreenAnalysis,
  SetBreakdownEntry,
  SkipItem,
} from "./types";

export interface ModelInfo {
  name: string;
  id: string;
}

export const MODELS: Record<string, ModelInfo> = {
  "claude-opus-4-6": { name: "Claude Opus 4.6", id: "claude-opus-4-6" },
  "claude-sonnet-4-6": { name: "Claude Sonnet 4.6", id: "claude-sonnet-4-6" },
};

export function buildPrompt(
  reg: Registry,
  name: string,
  svc: Scope,
  mode: AuditMode,
  extra: string,
): string {
  const sets = reg.getActive(svc);
  const tot = sets.reduce((a, s) => a + s.rules.length, 0);
  const blocks = sets
    .map(
      (s) =>
        `## [${s.id}] ${s.name} (${s.rules.length}) — ${
          s.scoringMode === "bonus"
            ? "★BONUS: 업계 상위 초과시만 b. 기본충족=n. 의심→n"
            : "DEDUCTION: p/f/o"
        }\n${s.rules.map((r) => s.promptFormat(r)).join("\n")}`,
    )
    .join("\n\n");
  const mb =
    mode === "figma"
      ? `Mode:FIGMA.\nURL:${extra || ""}`
      : mode === "url"
        ? `Mode:URL.\nURL:${extra || ""}`
        : "Mode:IMAGE. dynamic→o.";
  return `You are a UX/UI audit engine.
Screen:${name}
${mb}

## CTX FILTERING
ctx:all=every,form=inputs,flow=multi-step,error=errors,list=collections,dynamic=runtime.
Mismatch→o. Image mode: dynamic→o.

## VERDICTS (모든 ${tot}개 반환필수)
DEDUCTION: p/f/o. BONUS: b(found)/n(not). Korean max 15ch.

## BONUS 엄격기준
- 단순존재/기본작동=n. 업계상위10%=b.
- 모호항목(정보최신,기대수준,톤앤매너등)=n.
- 10개중 2~3개 b가 정상. 의심→n.

${blocks}

ONLY JSON:
{"a":{"p":"목적","u":"사용자","f":["기능"],"st":"screen_type"},"r":[{"id":"ID","v":"p","m":"근거","rg":[x,y,w,h],"ad":"어드바이스"}]}
rg: v=f만, 이미지%좌표. ad: v=f만, 개선방향 1~2문장.
r배열 ${tot}개 필수.`;
}

export function scoreResults(
  reg: Registry,
  aiR: AiVerdict[],
  svc: Scope,
  mode: AuditMode,
): AuditResult {
  const sets = reg.getActive(svc);
  const isDyn = mode === "figma" || mode === "url";
  const rm: Record<string, AiVerdict> = {};
  (aiR || []).forEach((r) => {
    rm[r.id] = r;
  });
  const baseSets = sets.filter((s) => s.scoringMode !== "bonus");
  const bonusSets = sets.filter((s) => s.scoringMode === "bonus");
  const tbw = baseSets.reduce((s, set) => s + set.weight, 0);
  const issues: Issue[] = [];
  const passes: PassItem[] = [];
  const skipped: SkipItem[] = [];
  const oos: OutOfScopeItem[] = [];
  const bonusItems: BonusItem[] = [];
  const bd: Record<string, SetBreakdownEntry> = {};

  baseSets.forEach((set) => {
    const mp = tbw > 0 ? (set.weight / tbw) * 100 : 0;
    let pc = 0;
    let fc = 0;
    const si: Issue[] = [];
    set.rules.forEach((rule) => {
      const ai = rm[rule.id];
      const rv = ai?.verdict || "skip";
      const reason = ai?.reason || "";
      if (rv === "o") {
        oos.push({ id: rule.id, msg: rule.rule, setName: set.name });
        return;
      }
      const v = rv === "skip" ? (isDyn ? "fail" : "pass") : rv;
      if (v === "fail" || v === "f") {
        fc++;
        si.push({
          id: rule.id,
          msg: rule.rule,
          fix: reason,
          setId: set.id,
          setName: set.name,
          setColor: set.color,
          severity: rule.severity,
          meta: rule.meta,
          deduction: 0,
          region: ai?.region || null,
          advice: ai?.advice || "",
        });
      } else {
        pc++;
        if (rv !== "skip")
          passes.push({ id: rule.id, msg: rule.rule, setName: set.name, aiReason: reason });
        else skipped.push({ id: rule.id, msg: rule.rule, setName: set.name });
      }
    });
    const scorable = pc + fc;
    const fr = scorable > 0 ? fc / scorable : 0;
    const ded = mp * fr;
    const scored = Math.max(0, mp - ded);
    const perI = fc > 0 ? ded / fc : 0;
    si.forEach((x) => {
      x.deduction = +perI.toFixed(2);
    });
    issues.push(...si);
    bd[set.id] = {
      name: set.name,
      color: set.color,
      maxPoints: +mp.toFixed(1),
      scored: +scored.toFixed(1),
      total: set.rules.length,
      inScope: scorable,
      fail: fc,
      pass: pc,
      mode: set.scoringMode,
    };
  });

  let bonusE = 0;
  bonusSets.forEach((set) => {
    let pc = 0;
    let isc = 0;
    set.rules.forEach((rule) => {
      const ai = rm[rule.id];
      const rv = ai?.verdict || "n";
      const reason = ai?.reason || "";
      if (rv === "o") {
        oos.push({ id: rule.id, msg: rule.rule, setName: set.name });
        return;
      }
      isc++;
      if (rv === "b" || rv === "p" || rv === "pass") {
        pc++;
        bonusItems.push({
          id: rule.id,
          msg: rule.rule,
          setColor: set.color,
          reason,
          earned: true,
        });
      }
    });
    const earned = isc > 0 ? (pc / isc) * set.weight : 0;
    bonusE += earned;
    bd[set.id] = {
      name: set.name,
      color: set.color,
      maxPoints: +set.weight.toFixed(1),
      scored: +earned.toFixed(1),
      total: set.rules.length,
      inScope: isc,
      fail: 0,
      pass: pc,
      mode: "bonus",
    };
  });

  const base = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        Object.values(bd)
          .filter((b) => b.mode !== "bonus")
          .reduce((s, b) => s + b.scored, 0),
      ),
    ),
  );
  const bonus = Math.round(bonusE * 10) / 10;
  const total = Math.min(100, Math.round(base + bonus));
  const allRules = sets.reduce((a, s) => a + s.rules.length, 0);

  return {
    score: total,
    baseScore: base,
    bonus,
    verdict: total >= 70 ? "PASS" : "FAIL",
    setBreakdown: bd,
    issues: issues.sort((a, b) => (b.deduction || 0) - (a.deduction || 0)),
    passes,
    skipped,
    outOfScope: oos,
    bonusItems,
    scoredCount: passes.length + issues.length,
    skippedCount: skipped.length,
    outOfScopeCount: oos.length,
    coverage:
      allRules > 0
        ? Math.round(((passes.length + issues.length) / allRules) * 100)
        : 0,
    timestamp: new Date().toLocaleString("ko-KR"),
  };
}

export function parseJ(raw: string): unknown {
  const j = raw.replace(/```json/g, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(j);
  } catch {
    const s = j.indexOf("{");
    const e = j.lastIndexOf("}");
    if (s >= 0 && e > s) {
      const sub = j.substring(s, e + 1);
      try {
        return JSON.parse(sub);
      } catch {
        let f = sub;
        const ob = (sub.match(/{/g) || []).length - (sub.match(/}/g) || []).length;
        for (let k = 0; k < ob; k++) f += "}";
        try {
          return JSON.parse(f);
        } catch {
          /* fallthrough */
        }
      }
    }
    return null;
  }
}

interface ApiResponseContent {
  type: string;
  text?: string;
}
interface ApiResponse {
  content?: ApiResponseContent[];
}
interface ParsedAi {
  a?: ScreenAnalysis;
  r?: Array<{
    id: string;
    v: string;
    m?: string;
    rg?: [number, number, number, number] | null;
    ad?: string;
  }>;
}

export async function runAudit(
  reg: Registry,
  name: string,
  opts: RunAuditOptions,
): Promise<AuditResult> {
  const {
    mode = "image",
    image = null,
    figmaUrl = null,
    pageUrl = null,
    serviceType = "brand",
    modelKey = "claude-opus-4-6",
  } = opts;
  const mc = MODELS[modelKey] || MODELS["claude-opus-4-6"];
  const extra = mode === "figma" ? figmaUrl || "" : pageUrl || "";
  const prompt = buildPrompt(reg, name, serviceType, mode, extra);

  type MsgPart =
    | { type: "image"; source: { type: "base64"; media_type: string; data: string } }
    | { type: "text"; text: string };

  const msgs: { role: "user"; content: MsgPart[] }[] = [{ role: "user", content: [] }];
  if (image) {
    const mt = image.startsWith("data:image/png") ? "image/png" : "image/jpeg";
    msgs[0].content.push({
      type: "image",
      source: { type: "base64", media_type: mt, data: image.split(",")[1] },
    });
  }
  msgs[0].content.push({ type: "text", text: prompt });

  const body: Record<string, unknown> = {
    model: mc.id,
    max_tokens: 16000,
    temperature: 0,
    messages: msgs,
  };
  if (mode === "figma" && figmaUrl)
    body.mcp_servers = [
      { type: "url", url: "https://mcp.figma.com/mcp", name: "figma" },
    ];
  if (mode === "url")
    body.tools = [{ type: "web_search_20250305", name: "web_search" }];

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("API " + res.status);
  const data = (await res.json()) as ApiResponse;

  let lt = "";
  for (let i = (data.content || []).length - 1; i >= 0; i--) {
    if (data.content?.[i].type === "text") {
      lt = data.content[i].text || "";
      break;
    }
  }
  const parsed =
    (parseJ(lt) as ParsedAi | null) ||
    (parseJ((data.content || []).map((c) => c.text || "").join("")) as ParsedAi | null);
  if (!parsed) throw new Error("파싱 실패");

  const aiR: AiVerdict[] = (parsed.r || []).map((r) => ({
    id: r.id,
    verdict:
      r.v === "p" ? "pass" : r.v === "f" ? "fail" : r.v === "s" ? "skip" : r.v,
    reason: r.m || "",
    region: r.rg || null,
    advice: r.ad || "",
  }));

  const result = scoreResults(reg, aiR, serviceType, mode);
  result.screenAnalysis = parsed.a || {};
  result.auditMode = mode;
  result.serviceType = serviceType;
  result.modelUsed = mc.name;
  return result;
}
