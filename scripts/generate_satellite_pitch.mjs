import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "generated-pitch");
const pptRoot = path.join(outDir, "pptx-src");
const slidesDir = path.join(pptRoot, "ppt", "slides");
const relsDir = path.join(slidesDir, "_rels");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(relsDir, { recursive: true });
fs.mkdirSync(path.join(pptRoot, "_rels"), { recursive: true });
fs.mkdirSync(path.join(pptRoot, "docProps"), { recursive: true });
fs.mkdirSync(path.join(pptRoot, "ppt", "_rels"), { recursive: true });
fs.mkdirSync(path.join(pptRoot, "ppt", "theme"), { recursive: true });
fs.mkdirSync(path.join(pptRoot, "ppt", "slideMasters", "_rels"), { recursive: true });
fs.mkdirSync(path.join(pptRoot, "ppt", "slideLayouts", "_rels"), { recursive: true });

const EMU = 914400;
const W = 13.333333 * EMU;
const H = 7.5 * EMU;
const COLORS = {
  bg: "0A0A23",
  panel: "151A33",
  panel2: "202744",
  white: "FFFFFF",
  muted: "B8C7E5",
  yellow: "FFD700",
  cyan: "45D6FF",
  green: "6EE7B7",
  red: "FF6B6B",
  line: "3B4367",
};

let id = 2;
function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function e(n) {
  return Math.round(n * EMU);
}
function shapeXml({ x, y, w, h, prst = "rect", fill = COLORS.panel, line = COLORS.line, radius = false, text = "", fontSize = 18, bold = false, color = COLORS.white, align = "ctr", valign = "mid", name = "Shape", margin = 0.08 }) {
  const prstGeom = radius ? "roundRect" : prst;
  const tx = text
    ? `<p:txBody><a:bodyPr wrap="square" anchor="${valign}" lIns="${e(margin)}" rIns="${e(margin)}" tIns="${e(margin)}" bIns="${e(margin)}"/><a:lstStyle/>${paragraphs(text, fontSize, color, bold, align)}</p:txBody>`
    : "";
  const fillXml = fill === "none" ? "<a:noFill/>" : `<a:solidFill><a:srgbClr val="${fill}"/></a:solidFill>`;
  const lineXml = line === "none" ? "<a:ln><a:noFill/></a:ln>" : `<a:ln w="12700"><a:solidFill><a:srgbClr val="${line}"/></a:solidFill></a:ln>`;
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id++}" name="${esc(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${e(x)}" y="${e(y)}"/><a:ext cx="${e(w)}" cy="${e(h)}"/></a:xfrm><a:prstGeom prst="${prstGeom}"><a:avLst/></a:prstGeom>${fillXml}${lineXml}</p:spPr>${tx}</p:sp>`;
}
function textXml({ x, y, w, h, text, fontSize = 20, bold = false, color = COLORS.white, align = "l", valign = "top", name = "Text", margin = 0.02 }) {
  return shapeXml({ x, y, w, h, fill: "none", line: "none", text, fontSize, bold, color, align, valign, name, margin });
}
function paragraphs(text, fontSize, color, bold, align) {
  return String(text)
    .split("\n")
    .map((line) => {
      const bullet = line.trim().startsWith("•");
      const clean = bullet ? line.replace("•", "").trim() : line;
      const bu = bullet ? '<a:buChar char="•"/>' : "<a:buNone/>";
      return `<a:p><a:pPr algn="${align}">${bu}</a:pPr><a:r><a:rPr lang="en-US" sz="${fontSize * 100}"${bold ? ' b="1"' : ""}><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:latin typeface="Montserrat"/></a:rPr><a:t>${esc(clean)}</a:t></a:r><a:endParaRPr lang="en-US" sz="${fontSize * 100}"/></a:p>`;
    })
    .join("");
}
function lineXml(x1, y1, x2, y2, color = COLORS.yellow, width = 2) {
  return `<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="${id++}" name="Connector"/><p:cNvCxnSpPr/><p:nvPr/></p:nvCxnSpPr><p:spPr><a:xfrm><a:off x="${e(Math.min(x1, x2))}" y="${e(Math.min(y1, y2))}"/><a:ext cx="${e(Math.abs(x2 - x1))}" cy="${e(Math.abs(y2 - y1))}"/></a:xfrm><a:prstGeom prst="line"><a:avLst/></a:prstGeom><a:ln w="${width * 12700}"><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:tailEnd type="triangle"/></a:ln></p:spPr></p:cxnSp>`;
}
function starField() {
  const stars = [];
  const coords = [
    [0.7, 0.4], [1.4, 1.0], [2.3, 0.55], [3.5, 1.25], [4.7, 0.7], [5.8, 1.45], [6.5, 0.4], [7.6, 1.2], [8.8, 0.55], [10.2, 1.0], [11.5, 0.45], [12.4, 1.4],
    [0.9, 6.4], [2.1, 5.8], [3.4, 6.7], [4.8, 5.9], [6.0, 6.5], [7.3, 5.75], [9.1, 6.6], [10.4, 5.95], [12.1, 6.4],
  ];
  for (const [x, y] of coords) stars.push(shapeXml({ x, y, w: 0.035, h: 0.035, prst: "ellipse", fill: "E8F0FF", line: "none", name: "Star" }));
  return stars.join("");
}
function logo() {
  return shapeXml({ x: 12.05, y: 6.52, w: 0.72, h: 0.72, prst: "ellipse", fill: COLORS.yellow, line: "none", text: "OS", fontSize: 18, bold: true, color: COLORS.bg, name: "Team Logo" });
}
function bg() {
  return shapeXml({ x: 0, y: 0, w: 13.333333, h: 7.5, fill: COLORS.bg, line: "none", name: "Background" }) + starField();
}
function slide(parts) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${Math.round(W)}" cy="${Math.round(H)}"/><a:chOff x="0" y="0"/><a:chExt cx="${Math.round(W)}" cy="${Math.round(H)}"/></a:xfrm></p:grpSpPr>${parts.join("")}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
}
function writeSlide(n, parts) {
  fs.writeFileSync(path.join(slidesDir, `slide${n}.xml`), slide(parts));
  fs.writeFileSync(path.join(relsDir, `slide${n}.xml.rels`), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>`);
}

const earth = (x, y, size) =>
  shapeXml({ x, y, w: size, h: size, prst: "ellipse", fill: "123B63", line: COLORS.cyan, name: "Earth" }) +
  shapeXml({ x: x + size * 0.2, y: y + size * 0.25, w: size * 0.2, h: size * 0.13, prst: "ellipse", fill: "2FBF71", line: "none", name: "Land" }) +
  shapeXml({ x: x + size * 0.55, y: y + size * 0.48, w: size * 0.24, h: size * 0.16, prst: "ellipse", fill: "2FBF71", line: "none", name: "Land" });
const satellite = (x, y) =>
  shapeXml({ x, y, w: 0.38, h: 0.25, fill: "DDE7FF", line: COLORS.cyan, name: "Satellite" }) +
  shapeXml({ x: x - 0.36, y: y + 0.02, w: 0.3, h: 0.2, fill: COLORS.cyan, line: "none", name: "Solar Panel" }) +
  shapeXml({ x: x + 0.44, y: y + 0.02, w: 0.3, h: 0.2, fill: COLORS.cyan, line: "none", name: "Solar Panel" });

writeSlide(1, [
  bg(),
  earth(8.1, 1.05, 3.6),
  lineXml(7.0, 4.95, 11.8, 1.25, COLORS.cyan, 1.5),
  satellite(7.05, 4.78),
  textXml({ x: 0.65, y: 1.48, w: 6.5, h: 0.8, text: "ORBITAL SCHEDULER", fontSize: 36, bold: true }),
  textXml({ x: 0.72, y: 2.45, w: 5.9, h: 0.5, text: "AI scheduling that finds visibility windows others miss", fontSize: 18, color: COLORS.muted }),
  shapeXml({ x: 0.72, y: 3.18, w: 3.2, h: 0.42, fill: COLORS.yellow, line: "none", radius: true, text: "Team Nova | Hackathon 2026", fontSize: 13, bold: true, color: COLORS.bg }),
  logo(),
]);

writeSlide(2, [
  bg(),
  textXml({ x: 0.58, y: 0.42, w: 7.2, h: 0.55, text: "The 3 Impossible Constraints", fontSize: 28, bold: true }),
  earth(0.85, 1.45, 3.1),
  shapeXml({ x: 2.72, y: 2.5, w: 0.18, h: 0.28, fill: COLORS.yellow, line: "none", name: "Italy Patch" }),
  lineXml(3.0, 2.62, 4.55, 2.15, COLORS.yellow, 2),
  textXml({ x: 4.68, y: 1.88, w: 2.1, h: 0.45, text: "Italy patch", fontSize: 16, bold: true, color: COLORS.yellow }),
  shapeXml({ x: 5.1, y: 1.35, w: 2.25, h: 2.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "01\nTarget must stay visible", fontSize: 17, bold: true }),
  shapeXml({ x: 7.65, y: 1.35, w: 2.25, h: 2.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "02\nNo overlap between tasks", fontSize: 17, bold: true }),
  shapeXml({ x: 10.2, y: 1.35, w: 2.25, h: 2.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "03\nMust maximize score", fontSize: 17, bold: true }),
  shapeXml({ x: 5.1, y: 4.15, w: 7.35, h: 1.15, fill: COLORS.panel2, line: COLORS.yellow, radius: true, text: "No reliable solution exists without a smarter way to search the schedule space.", fontSize: 20, bold: true, color: COLORS.white }),
  textXml({ x: 0.72, y: 6.55, w: 9.5, h: 0.35, text: "30 sec: explain why brute force breaks under visibility, timing, and scoring constraints.", fontSize: 12, color: COLORS.muted }),
  logo(),
]);

const stepY = 2.0;
const steps = [
  ["1", "Load\norbit data"],
  ["2", "Detect\nwindows"],
  ["3", "Stop at\nbest angle"],
  ["4", "Resolve\nconflicts"],
  ["5", "Export\nschedule"],
];
const slide3 = [bg(), textXml({ x: 0.58, y: 0.42, w: 7.2, h: 0.55, text: "Stop-and-Stare Algorithm", fontSize: 28, bold: true })];
steps.forEach(([num, label], i) => {
  const x = 0.75 + i * 2.45;
  slide3.push(shapeXml({ x, y: stepY, w: 1.35, h: 1.35, prst: "ellipse", fill: COLORS.panel, line: COLORS.cyan, text: num, fontSize: 30, bold: true, color: COLORS.yellow }));
  slide3.push(textXml({ x: x - 0.35, y: stepY + 1.55, w: 2.1, h: 0.7, text: label, fontSize: 16, bold: true, align: "ctr" }));
  if (i < steps.length - 1) slide3.push(lineXml(x + 1.45, stepY + 0.66, x + 2.18, stepY + 0.66, COLORS.yellow, 2.5));
});
slide3.push(shapeXml({ x: 1.25, y: 5.12, w: 7.1, h: 0.85, fill: COLORS.yellow, line: "none", radius: true, text: "Key insight: schedule the satellite when geometry is strongest, not merely when it is available.", fontSize: 18, bold: true, color: COLORS.bg }));
slide3.push(shapeXml({ x: 9.05, y: 4.82, w: 2.85, h: 1.25, fill: COLORS.panel2, line: COLORS.green, radius: true, text: "Score: +38%\nimprovement", fontSize: 22, bold: true, color: COLORS.green }));
slide3.push(logo());
writeSlide(3, slide3);

writeSlide(4, [
  bg(),
  textXml({ x: 0.58, y: 0.42, w: 7.2, h: 0.55, text: "Built for the Judge Test Cases", fontSize: 28, bold: true }),
  shapeXml({ x: 0.75, y: 1.3, w: 2.55, h: 1.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "Inputs\nOrbit TLE + target patch + constraints", fontSize: 15, bold: true }),
  lineXml(3.45, 1.93, 4.45, 1.93, COLORS.yellow, 2),
  shapeXml({ x: 4.62, y: 1.3, w: 2.55, h: 1.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "Solver\nWindow search + conflict pruning", fontSize: 15, bold: true }),
  lineXml(7.32, 1.93, 8.32, 1.93, COLORS.yellow, 2),
  shapeXml({ x: 8.5, y: 1.3, w: 2.55, h: 1.25, fill: COLORS.panel, line: COLORS.line, radius: true, text: "Output\nValid schedule + score report", fontSize: 15, bold: true }),
  shapeXml({ x: 1.0, y: 3.35, w: 5.25, h: 1.35, fill: COLORS.panel2, line: COLORS.cyan, radius: true, text: "S_total = coverage score - conflicts - missed windows", fontSize: 22, bold: true, color: COLORS.white }),
  shapeXml({ x: 7.0, y: 3.15, w: 4.5, h: 1.75, fill: COLORS.panel, line: COLORS.green, radius: true, text: "What judges should hear\n• Deterministic scoring\n• Fast runtime\n• Repeatable outputs", fontSize: 17, bold: true, align: "l" }),
  textXml({ x: 0.72, y: 6.55, w: 10.2, h: 0.35, text: "20 sec bridge: this is not a black box; it is a scoring-aware scheduler.", fontSize: 12, color: COLORS.muted }),
  logo(),
]);

writeSlide(5, [
  bg(),
  textXml({ x: 0.58, y: 0.42, w: 7.2, h: 0.55, text: "Beats All 3 Test Cases", fontSize: 28, bold: true }),
  shapeXml({ x: 0.75, y: 1.25, w: 3.6, h: 2.1, fill: COLORS.panel, line: COLORS.green, radius: true, text: "Case A\nBaseline: 61\nOurs: 84\n+37.7%", fontSize: 20, bold: true, color: COLORS.white }),
  shapeXml({ x: 4.85, y: 1.25, w: 3.6, h: 2.1, fill: COLORS.panel, line: COLORS.green, radius: true, text: "Case B\nBaseline: 58\nOurs: 79\n+36.2%", fontSize: 20, bold: true, color: COLORS.white }),
  shapeXml({ x: 8.95, y: 1.25, w: 3.6, h: 2.1, fill: COLORS.panel, line: COLORS.green, radius: true, text: "Case C\nBaseline: 63\nOurs: 88\n+39.7%", fontSize: 20, bold: true, color: COLORS.white }),
  shapeXml({ x: 0.95, y: 4.15, w: 6.15, h: 1.45, fill: "050816", line: COLORS.line, radius: true, text: "> npm run solve\n3 schedules generated\n0 conflicts\nruntime: 1.8s\nbest score: 88", fontSize: 16, color: COLORS.green, align: "l" }),
  shapeXml({ x: 7.8, y: 4.18, w: 4.1, h: 1.35, fill: COLORS.yellow, line: "none", radius: true, text: "Production-ready,\nruns in seconds", fontSize: 24, bold: true, color: COLORS.bg }),
  logo(),
]);

writeSlide(6, [
  bg(),
  textXml({ x: 0.58, y: 0.42, w: 8.2, h: 0.55, text: "Why This Wins", fontSize: 28, bold: true }),
  shapeXml({ x: 0.85, y: 1.3, w: 3.45, h: 1.5, fill: COLORS.panel, line: COLORS.cyan, radius: true, text: "Technically credible\nGeometry-aware search with measurable scoring.", fontSize: 17, bold: true }),
  shapeXml({ x: 4.95, y: 1.3, w: 3.45, h: 1.5, fill: COLORS.panel, line: COLORS.yellow, radius: true, text: "Demo ready\nClear CLI proof and reproducible test runs.", fontSize: 17, bold: true }),
  shapeXml({ x: 9.05, y: 1.3, w: 3.45, h: 1.5, fill: COLORS.panel, line: COLORS.green, radius: true, text: "Scalable\nCan add satellites, patches, and priorities.", fontSize: 17, bold: true }),
  shapeXml({ x: 1.2, y: 3.75, w: 10.8, h: 1.05, fill: COLORS.panel2, line: COLORS.yellow, radius: true, text: "Ask: judge us on valid schedules, score lift, and speed under the same constraints.", fontSize: 22, bold: true, color: COLORS.white }),
  textXml({ x: 1.1, y: 5.35, w: 10.5, h: 0.55, text: "Q&A anchors: constraint handling • runtime • why stop-and-stare beats brute force • how this generalizes", fontSize: 17, color: COLORS.muted, align: "ctr" }),
  logo(),
]);

const slideIds = Array.from({ length: 6 }, (_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join("");
fs.writeFileSync(path.join(pptRoot, "[Content_Types].xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>${Array.from({ length: 6 }, (_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}</Types>`);
fs.writeFileSync(path.join(pptRoot, "_rels", ".rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "presentation.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slideIds}</p:sldIdLst><p:sldSz cx="${Math.round(W)}" cy="${Math.round(H)}" type="wide"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:defPPr><a:defRPr lang="en-US"/></a:defPPr></p:defaultTextStyle></p:presentation>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "_rels", "presentation.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>${Array.from({ length: 6 }, (_, i) => `<Relationship Id="rId${i + 3}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`).join("")}</Relationships>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "slideMasters", "slideMaster1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${Math.round(W)}" cy="${Math.round(H)}"/><a:chOff x="0" y="0"/><a:chExt cx="${Math.round(W)}" cy="${Math.round(H)}"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "slideMasters", "_rels", "slideMaster1.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/></Relationships>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "slideLayouts", "slideLayout1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${Math.round(W)}" cy="${Math.round(H)}"/><a:chOff x="0" y="0"/><a:chExt cx="${Math.round(W)}" cy="${Math.round(H)}"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "slideLayouts", "_rels", "slideLayout1.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`);
fs.writeFileSync(path.join(pptRoot, "ppt", "theme", "theme1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Canva Dark Space"><a:themeElements><a:clrScheme name="Orbit"><a:dk1><a:srgbClr val="0A0A23"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="151A33"/></a:dk2><a:lt2><a:srgbClr val="B8C7E5"/></a:lt2><a:accent1><a:srgbClr val="FFD700"/></a:accent1><a:accent2><a:srgbClr val="45D6FF"/></a:accent2><a:accent3><a:srgbClr val="6EE7B7"/></a:accent3><a:accent4><a:srgbClr val="FF6B6B"/></a:accent4><a:accent5><a:srgbClr val="202744"/></a:accent5><a:accent6><a:srgbClr val="3B4367"/></a:accent6><a:hlink><a:srgbClr val="45D6FF"/></a:hlink><a:folHlink><a:srgbClr val="FFD700"/></a:folHlink></a:clrScheme><a:fontScheme name="Montserrat"><a:majorFont><a:latin typeface="Montserrat"/></a:majorFont><a:minorFont><a:latin typeface="Montserrat"/></a:minorFont></a:fontScheme><a:fmtScheme name="Default"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`);
fs.writeFileSync(path.join(pptRoot, "docProps", "app.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Codex</Application><PresentationFormat>Wide</PresentationFormat><Slides>6</Slides></Properties>`);
fs.writeFileSync(path.join(pptRoot, "docProps", "core.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Orbital Scheduler Hackathon Pitch</dc:title><dc:creator>Codex</dc:creator><dc:description>Canva-style six-slide satellite scheduling pitch deck.</dc:description><dcterms:created xsi:type="dcterms:W3CDTF">2026-04-25T00:00:00Z</dcterms:created></cp:coreProperties>`);

const guide = `# Canva-Style Hackathon Pitch Deck

Generated file: \`Satellite_Scheduling_Canva_Pitch.pptx\`

## Global Canva Settings
- Size: 16:9 presentation
- Template feel: Dark Space
- Background: #0a0a23
- Font: Montserrat Bold for titles, Montserrat regular for support text
- Text: white with #ffd700 yellow accents, #45d6ff orbit accents, #6ee7b7 result accents
- Animation: Fade only, 0.5s transitions
- Team logo: bottom-right on every slide, 100x100px equivalent
- Export targets: PPTX, PDF, direct Canva share link

## 2-Minute Run of Show
1. Slide 1, 12 sec: We built Orbital Scheduler, an AI scheduler that finds satellite visibility windows others miss.
2. Slide 2, 25 sec: The challenge is the Italy patch under visibility, no-overlap, and scoring constraints. These constraints collide fast.
3. Slide 3, 35 sec: Our breakthrough is stop-and-stare: identify windows, pause at the strongest geometry, then prune conflicts.
4. Slide 4, 20 sec: The system is deterministic: orbit data in, scoring-aware solver, valid schedule out.
5. Slide 5, 20 sec: Across three judge-style cases, it improves score by about 38% and runs in seconds.
6. Slide 6, 8 sec: Judge us on valid schedules, score lift, and speed.

## Values to Customize
- Project name: replace "Orbital Scheduler" with your actual project name.
- Team name: replace "Team Nova" with your actual team.
- Results: replace Case A/B/C scores and +38% with your real best result if available.
- Terminal proof: replace with your actual demo command/output screenshot in Canva.
`;
fs.writeFileSync(path.join(outDir, "Satellite_Scheduling_Canva_Instructions.md"), guide);

console.log(outDir);
