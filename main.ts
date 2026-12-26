// BotArena bidding strategy (deterministic, plain JS in main.ts, Node 22):
// cost = 3 * size. Valid bid: > cost, <= ceiling, size <= capacity.
// Deterministic: same input, same output.
// Bid halfway: cost+1+floor((ceiling-cost-1)/2), else pass.
const fs = require("fs");
const path = require("path");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const files = fs.readdirSync(inputDir).filter((f) => fs.statSync(path.join(inputDir, f)).isFile());
const inputName = files[0];
const text = fs.readFileSync(path.join(inputDir, inputName), "utf8");
const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
const n = parseInt(lines[0], 10);
const out = [];
for (let i = 0; i < n; i++) {
  const p = lines[i + 1].trim().split(/\s+/).map(Number);
  const size = p[1], ceiling = p[2], capacity = p[3];
  const cost = 3 * size;
  out.push(size <= capacity && ceiling > cost ? String(cost + 1 + Math.floor((ceiling - cost - 1) / 2)) : "pass");
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, inputName.replace(/\.[^.]*$/, "") + ".out"), out.join("\n") + "\n");
