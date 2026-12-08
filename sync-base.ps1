<#
.SYNOPSIS
    把仓库内的母版 base/ 单向镜像回本机构建缓存目录（默认 D:\MyCode\_astro-base）。

.DESCRIPTION
    真源是仓库里的 base/。本机的 _astro-base 只当构建缓存用：
    18 个站点实例的 node_modules 都 junction 指向它，删了会集体构建失败。

    镜像时保留目标侧的本地构建产物，不删不覆盖：
      node_modules / dist / .astro / .git

.PARAMETER Target
    构建缓存目录，默认 D:\MyCode\_astro-base

.PARAMETER DryRun
    只预演并打印将要发生的变更，不实际写盘

.EXAMPLE
    pwsh .\sync-base.ps1 -DryRun
    pwsh .\sync-base.ps1
#>
[CmdletBinding()]
param(
    [string]$Target = 'D:\MyCode\_astro-base',
    [switch]$DryRun
)

$ErrorActionPreference = 'Stop'

$Source = Join-Path $PSScriptRoot 'base'

# --- 源校验：必须像一份完整母版，否则拒绝执行（防误传参把空目录镜像过去） ---
if (-not (Test-Path -LiteralPath $Source)) {
    throw "源目录不存在：$Source"
}
$markers = @(
    'astro.config.ts',
    'package.json',
    'vendor\integration\index.ts',
    'src\components\widgets\Hero.astro'
)
foreach ($m in $markers) {
    if (-not (Test-Path -LiteralPath (Join-Path $Source $m))) {
        throw "源目录不完整，缺少 $m ：$Source"
    }
}

# --- 目标校验：要么不存在（首次落地），要么已经是一份母版 ---
if (Test-Path -LiteralPath $Target) {
    if (-not (Test-Path -LiteralPath (Join-Path $Target 'package.json'))) {
        throw "目标目录存在但不像母版（无 package.json），拒绝覆盖：$Target"
    }
} else {
    New-Item -ItemType Directory -Path $Target -Force | Out-Null
    Write-Host "目标不存在，已创建：$Target" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "源  : $Source" -ForegroundColor Cyan
Write-Host "目标: $Target" -ForegroundColor Cyan
Write-Host "保留: node_modules / dist / .astro / .git" -ForegroundColor DarkGray
Write-Host ""

# --- 预演：列出差异，先让人看清会改什么 ---
$previewArgs = @(
    $Source, $Target,
    '/MIR', '/XD', 'node_modules', 'dist', '.astro', '.git',
    '/XF', '*.bak-*',
    '/L', '/NJH', '/NJS', '/NDL', '/FP'
)
$preview = & robocopy @previewArgs
$deleted = @($preview | Where-Object { $_ -match '^\s*\*EXTRA' })
$changed = @($preview | Where-Object { $_ -match '^\s*(New File|Newer|Older|Changed|\*EXTRA)' })

if ($changed.Count -eq 0) {
    Write-Host "已一致，无需同步。" -ForegroundColor Green
    exit 0
}

Write-Host "预演差异 $($changed.Count) 项：" -ForegroundColor Yellow
$changed | ForEach-Object { $_.ToString().Trim() } | Select-Object -First 40 | ForEach-Object { "  $_" }
if ($changed.Count -gt 40) { "  ... 其余 $($changed.Count - 40) 项略" }
if ($deleted.Count -gt 0) {
    Write-Host ""
    Write-Host "注意：下列文件只存在于目标侧，会被删除：" -ForegroundColor Yellow
    $deleted | Select-Object -First 20 | ForEach-Object { "  " + $_.ToString().Trim() }
}
Write-Host ""

if ($DryRun) {
    Write-Host "DryRun：未写盘。" -ForegroundColor Magenta
    exit 0
}

# --- 实际镜像 ---
$runArgs = @(
    $Source, $Target,
    '/MIR', '/XD', 'node_modules', 'dist', '.astro', '.git',
    '/XF', '*.bak-*',
    '/R:2', '/W:2', '/NFL', '/NDL', '/NJH', '/NP'
)
$null = & robocopy @runArgs
$rc = $LASTEXITCODE

# robocopy: 0-7 为成功语义（1=有复制，2=有删除，3=复制+删除）
if ($rc -ge 8) {
    throw "robocopy 失败，退出码 $rc"
}

Write-Host "同步完成（robocopy 退出码 $rc）" -ForegroundColor Green

# --- 收口核对：两侧应逐文件一致 ---
$srcFiles = Get-ChildItem -LiteralPath $Source -Recurse -File -Force |
    Where-Object { $_.FullName -notmatch '\\node_modules\\|\\dist\\|\\.astro\\|\\.git\\' }
$diff = @()
foreach ($f in $srcFiles) {
    $rel = $f.FullName.Substring($Source.Length).TrimStart('\')
    $t = Join-Path $Target $rel
    if (-not (Test-Path -LiteralPath $t)) { $diff += "缺失 $rel"; continue }
    if ((Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $t -Algorithm SHA256).Hash) {
        $diff += "内容不一致 $rel"
    }
}
if ($diff.Count -eq 0) {
    Write-Host "核对通过：$($srcFiles.Count) 个文件两侧一致。" -ForegroundColor Green
} else {
    Write-Host "核对发现 $($diff.Count) 处差异：" -ForegroundColor Red
    $diff | Select-Object -First 20 | ForEach-Object { "  $_" }
    exit 1
}