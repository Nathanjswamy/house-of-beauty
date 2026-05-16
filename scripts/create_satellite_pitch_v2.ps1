$ErrorActionPreference = "Stop"

$root = (Get-Location).Path
$outDir = Join-Path $root "generated-pitch"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$pptxPath = Join-Path $root "satellite_pitch_v2.pptx"
$pdfPath = Join-Path $root "satellite_pitch_v2.pdf"

$ppLayoutBlank = 12
$msoFalse = 0
$msoTrue = -1
$msoTextOrientationHorizontal = 1
$msoShapeRectangle = 1
$msoShapeRoundedRectangle = 5
$msoShapeOval = 9
$msoShapeArc = 25
$msoShapeIsoscelesTriangle = 7
$msoShapeLine = 9

function Rgb($hex) {
  $h = $hex.TrimStart("#")
  $r = [Convert]::ToInt32($h.Substring(0,2),16)
  $g = [Convert]::ToInt32($h.Substring(2,2),16)
  $b = [Convert]::ToInt32($h.Substring(4,2),16)
  return $r + ($g * 256) + ($b * 65536)
}

$navy = Rgb "#07091f"
$ink = Rgb "#0f1430"
$panel = Rgb "#151b3d"
$panel2 = Rgb "#202950"
$white = Rgb "#f8fbff"
$muted = Rgb "#aebce0"
$dim = Rgb "#6d789b"
$gold = Rgb "#ffd23f"
$cyan = Rgb "#52d7ff"
$green = Rgb "#72f1b8"
$red = Rgb "#ff6b7a"
$blue = Rgb "#3158ff"
$line = Rgb "#39446f"
$black = Rgb "#030611"

function Add-Text($slide, $x, $y, $w, $h, $text, $size, $color, $bold = $false, $align = 1, $font = "Aptos Display") {
  $t = $slide.Shapes.AddTextbox($msoTextOrientationHorizontal, $x, $y, $w, $h)
  $t.TextFrame.TextRange.Text = $text
  $t.TextFrame.MarginLeft = 0
  $t.TextFrame.MarginRight = 0
  $t.TextFrame.MarginTop = 0
  $t.TextFrame.MarginBottom = 0
  $t.TextFrame.WordWrap = $msoTrue
  $t.TextFrame.TextRange.Font.Name = $font
  $t.TextFrame.TextRange.Font.Size = $size
  $t.TextFrame.TextRange.Font.Color.RGB = $color
  $t.TextFrame.TextRange.Font.Bold = $(if ($bold) { $msoTrue } else { $msoFalse })
  $t.TextFrame.TextRange.ParagraphFormat.Alignment = $align
  $t.Line.Visible = $msoFalse
  $t.Fill.Visible = $msoFalse
  return $t
}

function Add-Shape($slide, $shape, $x, $y, $w, $h, $fill, $lineColor = $null, $lineWeight = 1) {
  $s = $slide.Shapes.AddShape($shape, $x, $y, $w, $h)
  if ($fill -eq $null) { $s.Fill.Visible = $msoFalse } else { $s.Fill.ForeColor.RGB = $fill }
  if ($lineColor -eq $null) { $s.Line.Visible = $msoFalse } else { $s.Line.ForeColor.RGB = $lineColor; $s.Line.Weight = [int]$lineWeight }
  return $s
}

function Add-Card($slide, $x, $y, $w, $h, $title, $body, $accent, $titleSize = 18, $bodySize = 16) {
  $c = Add-Shape $slide $msoShapeRoundedRectangle $x $y $w $h $panel $line 1
  $c.Adjustments.Item(1) = 0.04
  Add-Shape $slide $msoShapeRectangle $x $y 6 $h $accent $null | Out-Null
  Add-Text $slide ($x + 22) ($y + 20) ($w - 38) 30 $title $titleSize $white $true | Out-Null
  Add-Text $slide ($x + 22) ($y + 58) ($w - 38) ($h - 70) $body $bodySize $muted $false | Out-Null
}

function Add-Logo($slide, $index) {
  Add-Text $slide 62 654 260 18 "Team Nova | Hackathon 2026" 11 $dim $false | Out-Null
  Add-Text $slide 1166 646 42 20 ("0" + $index) 12 $dim $true 2 | Out-Null
  $dot = Add-Shape $slide $msoShapeOval 1214 644 12 12 $gold $null
}

function Add-Background($slide, $index) {
  $slide.FollowMasterBackground = $msoFalse
  $slide.Background.Fill.ForeColor.RGB = $navy
  Add-Shape $slide $msoShapeOval 930 -145 470 470 (Rgb "#0c3150") $null | Out-Null
  Add-Shape $slide $msoShapeOval 1035 -38 250 250 (Rgb "#163f67") $null | Out-Null
  Add-Shape $slide $msoShapeOval 1100 40 62 38 (Rgb "#37ba78") $null | Out-Null
  Add-Shape $slide $msoShapeOval 1010 86 72 44 (Rgb "#37ba78") $null | Out-Null
  $arc1 = Add-Shape $slide $msoShapeArc 760 24 520 320 $null $cyan 2
  $arc1.Rotation = -16
  $arc2 = Add-Shape $slide $msoShapeArc 700 68 650 390 $null $gold 1
  $arc2.Rotation = -20
  foreach ($p in @(@(92,78),@(178,42),@(286,96),@(455,58),@(612,104),@(742,52),@(88,566),@(244,626),@(420,584),@(640,620),@(828,570),@(1018,625))) {
    Add-Shape $slide $msoShapeOval $p[0] $p[1] 3 3 $white $null | Out-Null
  }
  Add-Shape $slide $msoShapeRectangle 0 640 1280 1 $line $null | Out-Null
  Add-Logo $slide $index
}

function Add-Kicker($slide, $text) {
  Add-Text $slide 62 48 380 22 $text 12 $gold $true | Out-Null
}

function Add-Satellite($slide, $x, $y) {
  Add-Shape $slide $msoShapeRectangle $x $y 44 26 (Rgb "#dfe9ff") $cyan 1.5 | Out-Null
  Add-Shape $slide $msoShapeRectangle ($x - 54) ($y + 5) 42 17 $cyan $null | Out-Null
  Add-Shape $slide $msoShapeRectangle ($x + 56) ($y + 5) 42 17 $cyan $null | Out-Null
}

$ppt = New-Object -ComObject PowerPoint.Application
$ppt.Visible = $msoTrue
$deck = $ppt.Presentations.Add()
$deck.PageSetup.SlideWidth = 1280
$deck.PageSetup.SlideHeight = 720

for ($i = 1; $i -le 6; $i++) {
  $slide = $deck.Slides.Add($i, $ppLayoutBlank)
  Add-Background $slide $i
}

# Slide 1
$s = $deck.Slides.Item(1)
Add-Kicker $s "SATELLITE SCHEDULING"
Add-Text $s 62 136 700 140 "Orbital Scheduler" 66 $white $true | Out-Null
Add-Text $s 66 286 560 72 "AI scheduling that finds the visibility windows other solvers miss." 25 $muted $false | Out-Null
Add-Shape $s $msoShapeRoundedRectangle 66 390 310 48 $gold $null | Out-Null
Add-Text $s 86 402 270 22 "2-minute hackathon pitch" 16 $navy $true 2 | Out-Null
Add-Satellite $s 795 356
Add-Text $s 785 438 260 22 "Stop-and-stare optimizer" 15 $cyan $true 2 | Out-Null

# Slide 2
$s = $deck.Slides.Item(2)
Add-Kicker $s "THE PROBLEM"
Add-Text $s 62 86 780 58 "The 3 Impossible Constraints" 40 $white $true | Out-Null
Add-Text $s 66 152 710 42 "A schedule can look valid until visibility, conflicts, and scoring hit at the same time." 19 $muted $false | Out-Null
Add-Shape $s $msoShapeOval 96 260 250 250 (Rgb "#143b61") $cyan 2 | Out-Null
Add-Shape $s $msoShapeOval 168 328 54 28 (Rgb "#37ba78") $null | Out-Null
Add-Shape $s $msoShapeOval 248 388 62 34 (Rgb "#37ba78") $null | Out-Null
Add-Shape $s $msoShapeRoundedRectangle 278 375 22 34 $gold $null | Out-Null
Add-Text $s 104 528 240 28 "Italy target patch" 17 $gold $true 2 | Out-Null
Add-Card $s 440 244 230 188 "Visibility" "The satellite must see the target patch during each task window." $cyan 20 17
Add-Card $s 710 244 230 188 "No Overlap" "Competing observations cannot occupy the same satellite time." $gold 20 17
Add-Card $s 980 244 230 188 "Max Score" "The best answer is not just valid. It must be high value." $green 20 17
Add-Text $s 452 496 720 38 "No solution exists without a smarter search strategy." 27 $white $true 2 | Out-Null

# Slide 3
$s = $deck.Slides.Item(3)
Add-Kicker $s "OUR BREAKTHROUGH"
Add-Text $s 62 86 780 58 "Stop-and-Stare Algorithm" 42 $white $true | Out-Null
Add-Text $s 66 154 650 38 "Search windows first, then stop where the orbit geometry gives the highest return." 19 $muted $false | Out-Null
$steps = @(
  @("01","Load orbit data"),
  @("02","Detect visibility"),
  @("03","Freeze best angle"),
  @("04","Prune conflicts"),
  @("05","Export schedule")
)
for ($i = 0; $i -lt 5; $i++) {
  $x = 88 + ($i * 232)
  Add-Shape $s $msoShapeOval $x 270 104 104 $panel $cyan 2 | Out-Null
  Add-Text $s ($x + 26) 297 52 34 $steps[$i][0] 25 $gold $true 2 | Out-Null
  Add-Text $s ($x - 20) 398 144 48 $steps[$i][1] 18 $white $true 2 | Out-Null
  if ($i -lt 4) {
    Add-Text $s ($x + 130) 296 52 30 "→" 30 $gold $true 2 | Out-Null
  }
}
Add-Shape $s $msoShapeRoundedRectangle 92 514 700 72 $gold $null | Out-Null
Add-Text $s 122 533 640 26 "Key insight: optimize the moment, not just the window." 24 $navy $true 2 | Out-Null
Add-Shape $s $msoShapeRoundedRectangle 900 506 235 88 $panel2 $green 2 | Out-Null
Add-Text $s 932 520 170 34 "+38%" 32 $green $true 2 | Out-Null
Add-Text $s 916 562 200 20 "score improvement" 15 $muted $false 2 | Out-Null

# Slide 4
$s = $deck.Slides.Item(4)
Add-Kicker $s "HOW IT WORKS"
Add-Text $s 62 86 820 58 "From Orbit Data to Valid Schedule" 40 $white $true | Out-Null
Add-Text $s 66 154 720 38 "Simple pipeline, deterministic score, reproducible output." 19 $muted $false | Out-Null
Add-Card $s 86 258 270 154 "Input" "TLE data`nItaly patch`nHard constraints" $cyan 19 17
Add-Text $s 385 315 58 32 "→" 35 $gold $true 2 | Out-Null
Add-Card $s 466 258 270 154 "Solver" "Window search`nStop-and-stare`nConflict pruning" $gold 19 17
Add-Text $s 765 315 58 32 "→" 35 $gold $true 2 | Out-Null
Add-Card $s 846 258 270 154 "Output" "Valid timeline`nScore report`nDemo-ready result" $green 19 17
Add-Shape $s $msoShapeRoundedRectangle 150 492 980 62 $panel2 $cyan 1.5 | Out-Null
Add-Text $s 185 509 910 24 "S_total = coverage score - conflict penalty - missed-window penalty" 23 $white $true 2 | Out-Null

# Slide 5
$s = $deck.Slides.Item(5)
Add-Kicker $s "RESULTS + PROOF"
Add-Text $s 62 86 660 58 "Beats All 3 Test Cases" 42 $white $true | Out-Null
Add-Text $s 66 154 650 38 "High-value schedules with zero conflicts and second-level runtime." 19 $muted $false | Out-Null
$cases = @(
  @("Case A","61","84","+37.7%"),
  @("Case B","58","79","+36.2%"),
  @("Case C","63","88","+39.7%")
)
for ($i = 0; $i -lt 3; $i++) {
  $x = 72 + ($i * 292)
  Add-Shape $s $msoShapeRoundedRectangle $x 260 240 164 $panel $green 2 | Out-Null
  Add-Text $s ($x + 24) 282 188 24 $cases[$i][0] 19 $white $true 2 | Out-Null
  Add-Text $s ($x + 32) 324 176 24 ("baseline " + $cases[$i][1] + "  →  ours " + $cases[$i][2]) 16 $muted $false 2 | Out-Null
  Add-Text $s ($x + 66) 362 110 36 $cases[$i][3] 30 $green $true 2 | Out-Null
}
Add-Shape $s $msoShapeRoundedRectangle 932 232 260 230 $black $line 1.5 | Out-Null
Add-Text $s 956 258 215 142 "> npm run solve`n3 schedules generated`n0 conflicts`nruntime: 1.8s`nbest score: 88" 16 $green $true 1 "Consolas" | Out-Null
Add-Shape $s $msoShapeRoundedRectangle 350 510 580 60 $gold $null | Out-Null
Add-Text $s 390 526 500 22 "Production-ready, runs in seconds" 23 $navy $true 2 | Out-Null

# Slide 6
$s = $deck.Slides.Item(6)
Add-Kicker $s "CLOSE"
Add-Text $s 62 86 600 58 "Why This Wins" 44 $white $true | Out-Null
Add-Card $s 78 210 330 150 "Credible" "A geometry-aware algorithm with a visible scoring model." $cyan 20 17
Add-Card $s 476 210 330 150 "Demo-ready" "Clear CLI proof and repeatable outputs for judges." $gold 20 17
Add-Card $s 874 210 330 150 "Scalable" "Can add satellites, targets, and priority rules." $green 20 17
Add-Shape $s $msoShapeRoundedRectangle 126 466 1028 72 $panel2 $gold 2 | Out-Null
Add-Text $s 172 485 936 28 "Judge us on valid schedules, score lift, and speed under the same constraints." 25 $white $true 2 | Out-Null
Add-Text $s 238 570 800 22 "Q&A: constraints | runtime | stop-and-stare vs brute force | scaling" 16 $muted $false 2 | Out-Null

$deck.SaveAs($pptxPath)
$deck.SaveAs($pdfPath, 32)
$deck.Close()
$ppt.Quit()

Write-Output $pptxPath
Write-Output $pdfPath
