# Smoke test for the AI Training section of aignitelk.com. Windows PowerShell 5.1 compatible.
# Usage:
#   powershell -ExecutionPolicy Bypass -File scripts\smoke-training.ps1 -BaseUrl https://aignitelk.com
# Exit code 0 when every check passes, 1 otherwise.
param([string]$BaseUrl = 'http://localhost:8088')

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$script:fails = 0
$base = $BaseUrl.TrimEnd('/')
function Check([string]$name, [bool]$ok, [string]$detail = '') {
  if ($ok) { Write-Output ("PASS  {0} {1}" -f $name, $detail) } else { $script:fails++; Write-Output ("FAIL  {0} {1}" -f $name, $detail) }
}
function Get-Url([string]$path) {
  try { return Invoke-WebRequest -Uri ($base + $path) -UseBasicParsing -TimeoutSec 20 -MaximumRedirection 5 } catch { return $null }
}
# Status of one request without following redirects. Invoke-WebRequest -MaximumRedirection 0
# throws without a response object on Windows PowerShell 5.1, so use HttpWebRequest.
function Get-Status([string]$path) {
  $req = [Net.HttpWebRequest]::Create($base + $path)
  $req.AllowAutoRedirect = $false
  $req.Timeout = 20000
  try { $r = $req.GetResponse(); $code = [int]$r.StatusCode; $r.Close(); return $code }
  catch [Net.WebException] { if ($_.Exception.Response) { return [int]$_.Exception.Response.StatusCode } return 0 }
}

$homePage = Get-Url '/'
Check 'home 200' ($homePage -ne $null -and $homePage.StatusCode -eq 200)
Check 'nav links to /training' ($homePage -ne $null -and $homePage.Content -match 'href="/training"[^>]*>AI Training<')

$list = Get-Url '/training'
Check '/training 200' ($list -ne $null -and $list.StatusCode -eq 200)
Check '/training has one h1' ($list -ne $null -and ([regex]::Matches($list.Content, '<h1[\s>]')).Count -eq 1)
Check '/training links the Remotion guide' ($list -ne $null -and $list.Content.Contains('href="/training/claude-remotion-video-guide"'))
Check '/training/ is not an error' ((Get-Status '/training/') -in 200, 301)

$guide = Get-Url '/training/claude-remotion-video-guide'
Check 'guide 200' ($guide -ne $null -and $guide.StatusCode -eq 200)
Check 'guide is html' ($guide -ne $null -and $guide.Headers['Content-Type'] -like 'text/html*')
Check 'guide title' ($guide -ne $null -and $guide.Content.Contains('<h1>Make videos with Claude and Remotion</h1>'))
Check 'guide has the simple-vlog skill' ($guide -ne $null -and $guide.Content.Contains('name: simple-vlog'))
Check 'guide links back to /training' ($guide -ne $null -and $guide.Content.Contains('href="/training"'))

foreach ($n in 1..4) {
  $img = Get-Url ("/training/media/remotion-demo-frame-{0}.jpg" -f $n)
  Check ("demo frame {0} is an image" -f $n) ($img -ne $null -and $img.Headers['Content-Type'] -like 'image/*' -and $img.RawContentLength -gt 5000)
}

Check 'unknown guide is 404' ((Get-Status '/training/no-such-guide') -eq 404)
$map = Get-Url '/sitemap.xml'
Check 'sitemap lists the guide' ($map -ne $null -and $map.Content.Contains('https://aignitelk.com/training/claude-remotion-video-guide'))

if ($script:fails -gt 0) { Write-Output ("{0} check(s) failed" -f $script:fails); exit 1 }
Write-Output 'All checks passed'; exit 0
