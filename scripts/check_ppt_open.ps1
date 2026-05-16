$ErrorActionPreference = "Stop"
$path = Join-Path (Get-Location).Path "generated-pitch\Satellite_Scheduling_Canva_Pitch_FIXED.pptx"
$ppt = New-Object -ComObject PowerPoint.Application
$presentation = $ppt.Presentations.Open($path, $true, $false, $false)
Write-Output $presentation.Slides.Count
$presentation.Close()
$ppt.Quit()
