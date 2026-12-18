import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "012",
  "slug": "web-i18n-rtl-localization",
  "title": "Frontend Internationalization, Pluralization, and RTL Support",
  "description": "Architects multi-locale web applications with ICU message formatting, locale-aware date/number/currency rendering, CSS logical properties for RTL scripts, and type-safe translation keys.",
  "category": "Frontend & Web Engineering",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Locales & Scripts",
      "detail": "BCP-47 locale codes (e.g., `en-US`, `vi-VN`, `ar-SA`, `ja-JP`) and whether RTL is required."
    },
    {
      "field": "i18n Library & Framework",
      "detail": "Library in use (e.g., `next-intl`, `react-i18next`, `vue-i18n`, `FormatJS`) and routing strategy (subpath vs. domain)."
    },
    {
      "field": "Translation Workflow",
      "detail": "JSON/PO/XLIFF file structure, TMS integration, and fallback locale rules."
    },
    {
      "field": "Formatting & SEO Needs",
      "detail": "Currency display, timezone handling, and localized URL/metadata requirements."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Configure Locale Detection and Document Attributes",
      "actions": [
        "Set `<html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>` dynamically on both SSR HTML and client locale switches.",
        "Configure locale routing, cookie/header negotiation, and `<link rel='alternate' hreflang='...'>` metadata."
      ]
    },
    {
      "stepTitle": "Author ICU Message Catalogs and Type-Safe Keys",
      "actions": [
        "Structure namespace-scoped JSON catalogs using ICU MessageFormat for plurals (`{count, plural, =0 {No items} one {# item} other {# items}}`) and variables.",
        "Generate or infer TypeScript key types so missing or misspelled translation keys fail at compile time."
      ]
    },
    {
      "stepTitle": "Apply Locale-Aware Formatting",
      "actions": [
        "Wrap `Intl.NumberFormat`, `Intl.DateTimeFormat`, and `Intl.ListFormat` in thin helpers bound to the active locale.",
        "Ensure dates/times account for user timezone vs. UTC display conventions explicitly."
      ]
    },
    {
      "stepTitle": "Refactor Layout for Logical CSS and RTL",
      "actions": [
        "Audit stylesheets and Tailwind classes to use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, and `text-start`.",
        "Mirror directional icons (arrows, chevrons, back buttons) using `rtl:rotate-180` while keeping universal icons (checkmarks, clocks, logos) unflipped."
      ]
    },
    {
      "stepTitle": "Run Pseudo-Localization and Overflow Checks",
      "actions": [
        "Test UI with 35-50% expanded strings (pseudo-localization) and `dir='rtl'` to catch clipped buttons, overlapping badges, or hardcoded `left/right` offsets.",
        "Verify CI check for missing or unused translation keys across all locale files."
      ]
    }
  ],
  "rules": [
    "Text Expansion Buffer: UI containers for buttons, tabs, and nav links must accommodate +40% string length growth (e.g., EN -> DE/VI) without clipping.",
    "Zero Hardcoded Copy Rule: all user-visible labels, aria-labels, titles, and validation errors must resolve through the i18n catalog.",
    "RTL Mirror Rule: directional navigation icons flip in RTL; media playback controls (play/pause/rewind) and brand logos stay LTR."
  ],
  "pitfalls": [
    "Assuming `count === 1 ? singular : plural` works for all languages (fails for Slavic, Arabic, and Vietnamese/Japanese plural rules).",
    "Bundling all 20 locale JSON files into the main JS bundle instead of code-splitting per active locale.",
    "Storing translated strings inside Redux/database constants without a fallback when the user switches languages mid-session."
  ],
  "checklist": [
    "Type-safe i18n configuration with lazy-loaded locale namespaces.",
    "ICU-compliant message catalogs and missing-key CI validation script.",
    "Locale-aware `Intl` formatters for numbers, currencies, and dates.",
    "RTL-ready logical CSS layout verified with pseudo-localization."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
