<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-copywriting-frameworks-vn.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-copywriting-frameworks-vn'
)

$ErrorActionPreference = 'Stop'
$SkillId = '168'
$SkillSlug = 'mkt-copywriting-frameworks-vn'
$RepoUrl = 'https://github.com/vbc-official/mkt-copywriting-frameworks-vn.git'

$RequiredInputs = @(
    @{ Field = 'Sản phẩm/Dịch vụ & Giá bán'; Detail = 'Tên sản phẩm, tính năng chính, giá bán, ưu đãi hiện có và chính sách bảo hành/đổi trả.' },
    @{ Field = 'Nỗi đau & Mong muốn của khách'; Detail = 'Khách hàng đang khó chịu điều gì nhất và họ khao khát kết quả gì sau khi dùng?' },
    @{ Field = 'Bằng chứng tin cậy'; Detail = 'Số lượng đã bán, phản hồi khách hàng, chứng nhận chất lượng hoặc cam kết hoàn tiền.' },
    @{ Field = 'Vị trí sử dụng'; Detail = 'Bài chạy Facebook Ads, bài ghim Fanpage, hay nội dung Landing Page.' }
)
$Checklist = @(
    'Bảng chuyển đổi Tính năng - Lợi ích (FAB) cho sản phẩm mục tiêu.',
    '2-3 phiên bản bài viết hoàn chỉnh theo các cấu trúc khác nhau (ví dụ: 1 bản PAS, 1 bản AIDA hoặc BAB) để chạy A/B test.',
    '3 biến thể câu mở đầu (Hook) và 2 biến thể CTA tối ưu chuyển đổi.',
    'Checklist rà soát từ ngữ tuân thủ chính sách quảng cáo và Luật Quảng cáo.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Ứng dụng cấu trúc viết bài bán hàng (PAS, AIDA, BAB) tiếng Việt'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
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
