$ErrorActionPreference = "Stop"
$path = Join-Path (Get-Location).Path "satellite_pitch_v2.pptx"
$ppt = New-Object -ComObject PowerPoint.Application
$presentation = $ppt.Presentations.Open($path, $true, $false, $false)
Write-Output $presentation.Slides.Count
$presentation.Close()
$ppt.Quit()
