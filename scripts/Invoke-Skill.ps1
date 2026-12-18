<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-saas-metrics-mrr-nrr-burn.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-saas-metrics-mrr-nrr-burn'
)

$ErrorActionPreference = 'Stop'
$SkillId = '377'
$SkillSlug = 'str-saas-metrics-mrr-nrr-burn'
$RepoUrl = 'https://github.com/vbc-official/str-saas-metrics-mrr-nrr-burn.git'

$RequiredInputs = @(
    @{ Field = 'Customer Billing Ledger'; Detail = 'Monthly subscription amounts by customer ID, plan tier, start/end dates, and discounts.' },
    @{ Field = 'Non-Recurring Revenue Tags'; Detail = 'Clear separation of setup fees, professional services, and pass-through usage.' },
    @{ Field = 'Cash Burn Statement'; Detail = 'Monthly operating cash outflow minus cash inflows (excluding financing proceeds).' },
    @{ Field = 'Cohort Window'; Detail = 'Trailing 12-month (TTM) or quarterly evaluation period for retention and burn metrics.' }
)
$Checklist = @(
    'Reconciled 12-month MRR/ARR waterfall bridge table',
    'Cohort-verified GRR, NRR, and logo churn summary',
    'Capital efficiency scorecard (Burn Multiple, Rule of 40, Magic Number)',
    'Metric definitions appendix documenting exact inclusion/exclusion rules'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Calculating SaaS MRR, ARR, Net Revenue Retention, and Burn Multiple'
            Category = 'Startup, SaaS & Business Finance'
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
