Write-Host ""
Write-Host "=== TerraWatch Website Branding Setup ===" -ForegroundColor Green
Write-Host "Press ENTER on any prompt to keep the current value." -ForegroundColor Gray
Write-Host ""

$orgName  = Read-Host "Organization / Site Name (e.g. Mazingira Watch)"
$logoIcon = Read-Host "Logo Emoji (e.g. 🌿, 🌳, ⛰️)"
$email    = Read-Host "Contact Email (e.g. info@yourgroup.org)"
$whatsapp = Read-Host "WhatsApp Number with country code (e.g. 254712345678)"
$counties = Read-Host "Focus Counties / Region (e.g. Nakuru, Kiambu & Nyeri)"

$waDigits = ($whatsapp -replace '\D', '')
$pages = @("index.html","focus-areas.html","projects.html","campaigns.html","resources.html","report.html","join.html")

foreach ($file in $pages) {
  if (-not (Test-Path $file)) { continue }
  $c = Get-Content $file -Raw -Encoding UTF8

  if ($orgName.Trim()) {
    $c = $c.Replace("TerraWatch", $orgName.Trim())
  }
  if ($logoIcon.Trim()) {
    $c = $c.Replace('<span class="logo-mark">🌿</span>', "<span class=`"logo-mark`">$($logoIcon.Trim())</span>")
    $c = $c.Replace('<span class="logo-mark" style="background:var(--accent);">🌿</span>', "<span class=`"logo-mark`" style=`"background:var(--accent);`">$($logoIcon.Trim())</span>")
    $c = $c.Replace('<span class="logo-mark" style="background:var(--accent);">🌿</span>', "<span class=`"logo-mark`" style=`"background:var(--accent);`">$($logoIcon.Trim())</span>")
  }
  if ($email.Trim()) {
    $c = $c.Replace("hello@terrawatch.example", $email.Trim())
  }
  if ($waDigits -and ($c -notmatch 'id="twBrandWa"')) {
    $waFooter = "<li id=`"twBrandWa`"><a href=`"https://wa.me/$waDigits`" target=`"_blank`" rel=`"noopener`">WhatsApp: +$waDigits</a></li>"
    $c = $c.Replace('<li>Public Hearings & Audits</li>', "$waFooter`n            <li>Public Hearings & Audits</li>")
  }
  if ($counties.Trim() -and ($file -eq "index.html") -and ($c -notmatch 'id="twRegionLine"')) {
    $reg = "<p id=`"twRegionLine`" style=`"font-size:0.9rem;color:#fff2a8;margin-top:-1rem;margin-bottom:1.4rem;`">Active across: $($counties.Trim())</p>"
    $c = $c.Replace('<div class="hero-actions">', "$reg`n          <div class=`"hero-actions`">")
  }

  Set-Content -Path $file -Value $c -Encoding UTF8 -NoNewline
  Write-Host "Updated $file" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Done! Refresh your browser (or run: Start-Process index.html)." -ForegroundColor Green
