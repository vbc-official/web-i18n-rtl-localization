# Frontend Internationalization, Pluralization, and RTL Support (Đa ngôn ngữ Frontend, Số nhiều và Hỗ trợ Giao diện RTL)

> **Category / Danh mục:** Frontend & Web Engineering | **Repository:** `vbc-official/web-i18n-rtl-localization` | **License:** MIT

- **EN:** Architects multi-locale web applications with ICU message formatting, locale-aware date/number/currency rendering, CSS logical properties for RTL scripts, and type-safe translation keys.
- **VI:** **Đa ngôn ngữ Frontend, Số nhiều và Hỗ trợ Giao diện RTL** - Kiến trúc ứng dụng web đa ngôn ngữ với định dạng ICU, hiển thị ngày/số/tiền tệ theo vùng, CSS logical properties cho chữ RTL và khóa dịch an toàn kiểu.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Frontend Internationalization, Pluralization, and RTL Support** (**Đa ngôn ngữ Frontend, Số nhiều và Hỗ trợ Giao diện RTL**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing a single-language web app for international markets (e.g., EN, VI, JA, DE, AR, HE).
- Fixing broken pluralization, gender/select rules, or concatenated translated sentences.
- Adding Right-to-Left (RTL) layout support for Arabic, Hebrew, or Persian without maintaining duplicate stylesheets.
- Setting up type-safe translation keys, lazy locale loading, and SEO `hreflang` / `<html lang dir>` attributes.

**Sample Prompts (EN / VI):**
- *"Use `web-i18n-rtl-localization` to execute Frontend Internationalization, Pluralization, and RTL Support for my current project."*
- *"Áp dụng skill `web-i18n-rtl-localization` (Đa ngôn ngữ Frontend, Số nhiều và Hỗ trợ Giao diện RTL) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Frontend Internationalization, Pluralization, and RTL Support."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never concatenate translated sentence fragments (`'Hello ' + name + '!'`); always use full ICU/named-interpolation templates.
- Use standard `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.RelativeTimeFormat` instead of custom formatting regexes.
- Replace physical CSS directional properties (`left`, `right`, `margin-left`) with logical properties (`inset-inline-start`, `margin-inline-start`).
- Load only the active locale dictionary in the client bundle; lazy-load additional locales on demand.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Locales & Scripts** | BCP-47 locale codes (e.g., `en-US`, `vi-VN`, `ar-SA`, `ja-JP`) and whether RTL is required. |
| **i18n Library & Framework** | Library in use (e.g., `next-intl`, `react-i18next`, `vue-i18n`, `FormatJS`) and routing strategy (subpath vs. domain). |
| **Translation Workflow** | JSON/PO/XLIFF file structure, TMS integration, and fallback locale rules. |
| **Formatting & SEO Needs** | Currency display, timezone handling, and localized URL/metadata requirements. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Locales & Scripts": "<BCP-47 locale codes (e.g., `en-US`, `vi-VN`, `ar>",
  "i18n Library & Framework": "<Library in use (e.g., `next-intl`, `react-i18nex>",
  "Translation Workflow": "<JSON/PO/XLIFF file structure, TMS integration, a>",
  "Formatting & SEO Needs": "<Currency display, timezone handling, and localiz>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Configure Locale Detection and Document Attributes
  - Set `<html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>` dynamically on both SSR HTML and client locale switches.
  - Configure locale routing, cookie/header negotiation, and `<link rel='alternate' hreflang='...'>` metadata.

### Step 2: Author ICU Message Catalogs and Type-Safe Keys
  - Structure namespace-scoped JSON catalogs using ICU MessageFormat for plurals (`{count, plural, =0 {No items} one {# item} other {# items}}`) and variables.
  - Generate or infer TypeScript key types so missing or misspelled translation keys fail at compile time.

### Step 3: Apply Locale-Aware Formatting
  - Wrap `Intl.NumberFormat`, `Intl.DateTimeFormat`, and `Intl.ListFormat` in thin helpers bound to the active locale.
  - Ensure dates/times account for user timezone vs. UTC display conventions explicitly.

### Step 4: Refactor Layout for Logical CSS and RTL
  - Audit stylesheets and Tailwind classes to use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, and `text-start`.
  - Mirror directional icons (arrows, chevrons, back buttons) using `rtl:rotate-180` while keeping universal icons (checkmarks, clocks, logos) unflipped.

### Step 5: Run Pseudo-Localization and Overflow Checks
  - Test UI with 35-50% expanded strings (pseudo-localization) and `dir='rtl'` to catch clipped buttons, overlapping badges, or hardcoded `left/right` offsets.
  - Verify CI check for missing or unused translation keys across all locale files.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Text Expansion Buffer: UI containers for buttons, tabs, and nav links must accommodate +40% string length growth (e.g., EN -> DE/VI) without clipping.
- Zero Hardcoded Copy Rule: all user-visible labels, aria-labels, titles, and validation errors must resolve through the i18n catalog.
- RTL Mirror Rule: directional navigation icons flip in RTL; media playback controls (play/pause/rewind) and brand logos stay LTR.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Assuming `count === 1 ? singular : plural` works for all languages (fails for Slavic, Arabic, and Vietnamese/Japanese plural rules).
- [!] Bundling all 20 locale JSON files into the main JS bundle instead of code-splitting per active locale.
- [!] Storing translated strings inside Redux/database constants without a fallback when the user switches languages mid-session.

### Verification Checklist
- [ ] Type-safe i18n configuration with lazy-loaded locale namespaces.
- [ ] ICU-compliant message catalogs and missing-key CI validation script.
- [ ] Locale-aware `Intl` formatters for numbers, currencies, and dates.
- [ ] RTL-ready logical CSS layout verified with pseudo-localization.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/web-i18n-rtl-localization.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\web-i18n-rtl-localization` (Windows) or `~/.gemini/config/plugins/web-i18n-rtl-localization` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/web-i18n-rtl-localization/` into `.agents/skills/web-i18n-rtl-localization` or `.claude/skills/web-i18n-rtl-localization`.

### Repository Layout / Cấu trúc tệp
```text
web-i18n-rtl-localization/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/web-i18n-rtl-localization/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
