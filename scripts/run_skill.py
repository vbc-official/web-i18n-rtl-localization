#!/usr/bin/env python3
"""Python runner and input validator for web-i18n-rtl-localization."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
