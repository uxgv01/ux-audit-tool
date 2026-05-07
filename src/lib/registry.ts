import type { Registry, RuleSet, RuleSetInit, Scope } from "./types";
import {
  UX_POLICY,
  UX_CL,
  UI_CL,
  DS_RULES,
  RB_A,
  RB_B,
  RB_C,
  CX_RULES,
} from "./data";

export function crs(c: RuleSetInit): RuleSet {
  return {
    id: c.id,
    name: c.name,
    version: c.version || "1.0",
    description: c.description || "",
    scope: c.scope || ["brand", "separate", "usability"],
    rules: c.rules || [],
    weight: c.weight ?? 10,
    enabled: c.enabled ?? true,
    color: c.color || "#6B7280",
    scoringMode: c.scoringMode || "deduction",
    promptFormat:
      c.promptFormat || ((r) => `${r.id}|${r.rule}|ctx:${r.ctx}`),
  };
}

export function createReg(init?: RuleSet[]): Registry {
  const m = new Map<string, RuleSet>();
  (init || []).forEach((s) => m.set(s.id, s));
  const reg: Registry = {
    getAll: () => [...m.values()],
    get: (id) => m.get(id),
    add: (c) => {
      const s = crs(c);
      m.set(s.id, s);
      return s;
    },
    remove: (id) => m.delete(id),
    toggle: (id) => {
      const s = m.get(id);
      if (s) s.enabled = !s.enabled;
    },
    setWeight: (id, w) => {
      const s = m.get(id);
      if (s) s.weight = w;
    },
    getActive: (st: Scope) =>
      [...m.values()].filter((s) => s.enabled && s.scope.includes(st)),
    getRuleCount: (st: Scope) =>
      [...m.values()]
        .filter((s) => s.enabled && s.scope.includes(st))
        .reduce((a, s) => a + s.rules.length, 0),
    clone: () =>
      createReg([...m.values()].map((s) => ({ ...s, rules: [...s.rules] }))),
  };
  return reg;
}

export const DEF_SETS: RuleSet[] = [
  crs({
    id: "ux-policy",
    name: "UX Policy",
    description: "4Pillars×8Principles(19)",
    scope: ["brand", "separate", "usability"],
    rules: UX_POLICY,
    weight: 15,
    color: "#0891B2",
  }),
  crs({
    id: "ux-cl",
    name: "UX Checklist",
    description: "29",
    scope: ["brand", "separate", "usability"],
    rules: UX_CL,
    weight: 10,
    color: "#7C3AED",
  }),
  crs({
    id: "ui-cl",
    name: "UI Checklist",
    description: "22",
    scope: ["brand", "separate", "usability"],
    rules: UI_CL,
    weight: 5,
    color: "#D97706",
  }),
  crs({
    id: "ds",
    name: "DS/UI Rules",
    description: "18",
    scope: ["brand"],
    rules: DS_RULES,
    weight: 25,
    color: "#DC2626",
  }),
  crs({
    id: "rb-a",
    name: "Rulebook A.기본UX",
    description: "감점(" + RB_A.length + ")",
    scope: ["brand", "separate", "usability"],
    rules: RB_A,
    weight: 30,
    color: "#1D4ED8",
  }),
  crs({
    id: "rb-b",
    name: "Rulebook B.전략UX",
    description: "가점(" + RB_B.length + ")",
    scope: ["brand", "separate", "usability"],
    rules: RB_B,
    weight: 10,
    color: "#7C3AED",
    scoringMode: "bonus",
  }),
  crs({
    id: "rb-c",
    name: "Rulebook C.Wow",
    description: "가점(" + RB_C.length + ")",
    scope: ["brand", "separate", "usability"],
    rules: RB_C,
    weight: 5,
    color: "#059669",
    scoringMode: "bonus",
  }),
  crs({
    id: "cx",
    name: "고객기대수준",
    description: "정량(" + CX_RULES.length + ")",
    scope: ["brand", "separate", "usability"],
    rules: CX_RULES,
    weight: 10,
    color: "#0369A1",
  }),
];
