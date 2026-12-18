<#
.SYNOPSIS
PowerShell runner for standalone skill repository web-i18n-rtl-localization.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/web-i18n-rtl-localization'
)

$ErrorActionPreference = 'Stop'
$SkillId = '012'
$SkillSlug = 'web-i18n-rtl-localization'
$RepoUrl = 'https://github.com/vbc-official/web-i18n-rtl-localization.git'

$RequiredInputs = @(
    @{ Field = 'Target Locales & Scripts'; Detail = 'BCP-47 locale codes (e.g., `en-US`, `vi-VN`, `ar-SA`, `ja-JP`) and whether RTL is required.' },
    @{ Field = 'i18n Library & Framework'; Detail = 'Library in use (e.g., `next-intl`, `react-i18next`, `vue-i18n`, `FormatJS`) and routing strategy (subpath vs. domain).' },
    @{ Field = 'Translation Workflow'; Detail = 'JSON/PO/XLIFF file structure, TMS integration, and fallback locale rules.' },
    @{ Field = 'Formatting & SEO Needs'; Detail = 'Currency display, timezone handling, and localized URL/metadata requirements.' }
)
$Checklist = @(
    'Type-safe i18n configuration with lazy-loaded locale namespaces.',
    'ICU-compliant message catalogs and missing-key CI validation script.',
    'Locale-aware `Intl` formatters for numbers, currencies, and dates.',
    'RTL-ready logical CSS layout verified with pseudo-localization.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Frontend Internationalization, Pluralization, and RTL Support'
            Category = 'Frontend & Web Engineering'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
