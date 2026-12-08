#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const repositoryRoot = path.resolve(process.argv[2] ?? process.cwd());
const variantFilter = (process.argv.slice(3).find(argument => argument.startsWith("--variant=")) ?? "")
  .slice("--variant=".length)
  .split(",")
  .map(value => value.trim())
  .filter(Boolean);
const includeLegacy = process.argv.slice(3).includes("--include-legacy");
const referenceRoot = path.join(repositoryRoot, "src", "data", "aircraft-references");
const legacyProfileRoot = path.join(referenceRoot, "ww1-profiles");
const rendererFiles = [path.join(repositoryRoot, "src", "content", "2d", "ww1ReviewPlates.ts")];
const sharedBoundaryFiles = [
  path.join(repositoryRoot, "src", "content", "2d", "pistonFighterReviewPlate.ts"),
  path.join(repositoryRoot, "src", "content", "3d", "pistonFighterModel.ts"),
  path.join(repositoryRoot, "src", "data", "aircraft-references", "fighterReviewPipeline.ts"),
];
const lessonLedgerFile = path.join(repositoryRoot, ".agents", "skills", "aircraft-reference-pipeline", "LESSONS_LEARNED.md");
const lessonLedgerSource = fs.existsSync(lessonLedgerFile) ? fs.readFileSync(lessonLedgerFile, "utf8") : "";
const lessonIds = new Set([...lessonLedgerSource.matchAll(/\|\s*`(ARP-L\d{3})`\s*\|/g)].map(match => match[1]));

const failures = [];
const profileFiles = fs.existsSync(referenceRoot)
  ? walk(referenceRoot).filter(isProfileFile)
  : [];
const canonicalProfileFiles = includeLegacy
  ? profileFiles
  : profileFiles.filter(file => path.dirname(file) !== legacyProfileRoot);
const selectedProfileFiles = variantFilter.length
  ? canonicalProfileFiles.filter(file => variantFilter.includes(path.basename(path.dirname(file))))
  : canonicalProfileFiles;

if (!selectedProfileFiles.length) failures.push(`没有找到机型 profile: ${referenceRoot}`);

const requiredProfileFields = [
  "stageLedger",
  "stage1",
  "stage2",
  "stage3",
  "stage4",
  "sourcePanels",
  "rawContours",
  "correctedContours",
  "evidenceMatrix",
  "generationGate",
  "h5Revision",
  "meshAcceptance",
  "lessonRefs",
];

const forbiddenGenericTokens = [
  "bodyPath(",
  "wingPath(",
  "engineMark(",
  "cockpitMark(",
  "gearMarks(",
  "supportMarks(",
  "renderLocators(",
  "Record<string, Ww1Profile>",
  "const specs",
];

const pathOwners = new Map();
for (const file of selectedProfileFiles) {
  const source = fs.readFileSync(file, "utf8");
  const relative = path.relative(repositoryRoot, file);
  for (const field of requiredProfileFields) {
    if (!new RegExp(`\\b${field}\\b`).test(source)) {
      failures.push(`${relative}: 缺少阶段产物 ${field}`);
    }
  }
  const lessonRefs = source.match(/lessonRefs\s*:\s*\[([\s\S]*?)\]/)?.[1] ?? null;
  if (lessonRefs === null) {
    failures.push(`${relative}: 缺少 lessonRefs，无法追踪适用的经验规则`);
  } else {
    for (const match of lessonRefs.matchAll(/["'](ARP-L\d{3})["']/g)) {
      if (!lessonIds.has(match[1])) failures.push(`${relative}: 引用了不存在的经验 ${match[1]}`);
    }
  }
  if (/status\s*:\s*["']approved["']/.test(source) && !/stage3[\s\S]{0,180}?status\s*:\s*["']passed["']/.test(source)) {
    failures.push(`${relative}: profile 已标记 approved，但 stage3 没有 passed`);
  }
  for (const match of source.matchAll(/\bd\s*:\s*["']([^"']+)["']/g)) {
    const drawingPath = match[1];
    if (!pathOwners.has(drawingPath)) pathOwners.set(drawingPath, new Set());
    pathOwners.get(drawingPath).add(relative);
  }
}

for (const [drawingPath, owners] of pathOwners) {
  if (owners.size >= 4 && !drawingPath.includes("datum")) {
    failures.push(`跨机型重复 SVG 路径 ${owners.size} 个 profile: ${drawingPath}`);
  }
}

for (const file of rendererFiles.filter(file => fs.existsSync(file))) {
    const source = fs.readFileSync(file, "utf8");
    const relative = path.relative(repositoryRoot, file);
    for (const token of forbiddenGenericTokens) {
      if (source.includes(token)) failures.push(`${relative}: 残留通用机型生成 token ${token}`);
    }
}

for (const file of sharedBoundaryFiles.filter(file => fs.existsSync(file))) {
  const source = fs.readFileSync(file, "utf8");
  const relative = path.relative(repositoryRoot, file);
  if (/\b(?:profile|geometryProfile|frameId)\s*===/.test(source)) {
    failures.push(`${relative}: 共享生成代码按机型或 profile 分支选择内容`);
  }
  if (/\b(?:spitfireVb|zero21|fokkerDr1|a6m2-21)\b/.test(source)) {
    failures.push(`${relative}: 共享生成代码残留具体机型标识`);
  }
}

const centralizedSpecs = walk(repositoryRoot)
  .filter(file => file.endsWith(".ts"))
  .filter(file => !file.includes(`${path.sep}node_modules${path.sep}`) && !file.includes(`${path.sep}dist${path.sep}`));
for (const file of centralizedSpecs) {
  const source = fs.readFileSync(file, "utf8");
  if (/Record<string,\s*Ww1Profile>/.test(source) || /const\s+specs\s*:\s*Record<string/.test(source)) {
    failures.push(`${path.relative(repositoryRoot, file)}: 发现集中式多机型规格表`);
  }
}

if (failures.length) {
  console.error("aircraft-reference-pipeline validation failed");
  for (const failure of [...new Set(failures)]) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`aircraft-reference-pipeline validation passed for ${selectedProfileFiles.length} profiles`);
}

function walk(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

function isProfileFile(file) {
  const base = path.basename(file);
  if (base === "profile.ts") return true;
  const parent = path.dirname(file);
  return parent === legacyProfileRoot && file.endsWith(".ts") && base !== "types.ts" && base !== "index.ts";
}
