$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
$pptx = Join-Path $root "satellite_pitch.pptx"
$pdf = Join-Path $root "satellite_pitch.pdf"

$powerpoint = New-Object -ComObject PowerPoint.Application
$presentation = $powerpoint.Presentations.Open($pptx, $true, $false, $false)
$presentation.SaveAs($pdf, 32)
Write-Output $presentation.Slides.Count
$presentation.Close()
$powerpoint.Quit()
