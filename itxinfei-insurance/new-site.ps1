# 从母版新建一个项目官网
#
# 用法：
#   pwsh .\new-site.ps1 -Name "XFPay" -Full "支付中台" -Dir "D:\MyCode\xfpay-site" `
#       -Gitee "https://gitee.com/itxinfei/itxinfei-pay" -Github "https://github.com/itxinfei/itxinfei-pay"
#
# 脚本只做四件事：复制母版（不带 node_modules/dist）、改写 site.yaml 的品牌与仓库、装依赖、打印下一步。
# home.yaml 保留 JPower 示例内容，复制后按项目替换文案与 public 里的架构图。

param(
  [Parameter(Mandatory = $true)][string]$Name,
  [Parameter(Mandatory = $true)][string]$Dir,
  [string]$Full = '',
  [string]$Glyph = '',
  [string]$Gitee = '',
  [string]$Github = '',
  [switch]$SkipInstall
)

$ErrorActionPreference = 'Stop'
$base = Split-Path -Parent $MyInvocation.MyCommand.Path

if (Test-Path -LiteralPath $Dir) {
  throw "目标已存在：$Dir。换一个目录，或先自己确认里面没有要保留的东西。"
}

New-Item -ItemType Directory -Force -Path $Dir | Out-Null
Write-Host "复制母版 -> $Dir"
robocopy $base $Dir /E /NFL /NDL /NJH /NJS /NC /NS `
  /XD node_modules dist .astro vendor .git .vscode | Out-Null
if ($LASTEXITCODE -ge 8) { throw "复制失败（robocopy 退出码 $LASTEXITCODE）" }
$global:LASTEXITCODE = 0

if (-not $Glyph) { $Glyph = ($Name -replace '[^0-9A-Za-z]', ''); if ($Glyph.Length -gt 2) { $Glyph = $Glyph.Substring(0, 2) } }

$siteYaml = Join-Path $Dir 'src\data\site.yaml'
$text = Get-Content -LiteralPath $siteYaml -Raw -Encoding utf8

$text = [regex]::Replace($text, "(?m)^\s*name:\s*(?:'[^']*'|JPower)\s*$", "  name: '$Name'", 1)
$text = [regex]::Replace($text, "(?m)^\s*full:\s*(?:'[^']*'|微服务快速开发平台)\s*$", "  full: '$Full'", 1)
$text = [regex]::Replace($text, "(?m)^\s*glyph:\s*(?:'[^']*'|JP)\s*$", "  glyph: '$Glyph'", 1)
if ($Gitee)  { $text = [regex]::Replace($text, "(?m)^\s*gitee:\s*'[^']*'", "  gitee: '$Gitee'", 1) }
if ($Github) { $text = [regex]::Replace($text, "(?m)^\s*github:\s*'[^']*'", "  github: '$Github'", 1) }
# 新项目默认没有上游 fork，清空，末屏 CTA 会自动只留 Gitee 一条
$text = [regex]::Replace($text, "(?m)^\s*upstream:\s*'[^']*'", "  upstream: ''")
$text = [regex]::Replace($text, "(?m)^\s*upstreamName:\s*'[^']*'", "  upstreamName: ''")

Set-Content -LiteralPath $siteYaml -Value $text -Encoding utf8NoBOM

Write-Host ''
Write-Host "已生成：$Dir"
Write-Host '接下来手改两处：'
Write-Host '  1. src/data/site.yaml  -> demos.platforms 的 base（换成 <repo> 与 itxinfei-<repo>）'
Write-Host '  2. src/data/home.yaml  -> 首屏与分区文案；public/*.svg 换成你的架构图'
Write-Host ''

if (-not $SkipInstall) {
  Push-Location $Dir
  try {
    Write-Host '安装依赖（npm install）...'
    npm install --no-fund --no-audit
    Write-Host '完成。npm run dev 起步，npm run build 出 dist/。'
  } finally {
    Pop-Location
  }
}
