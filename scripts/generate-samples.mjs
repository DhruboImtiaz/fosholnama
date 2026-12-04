import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../public/samples");
mkdirSync(outDir, { recursive: true });

function grain(cx, cy, rx, ry, rot, fill, stroke) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${fill}" stroke="${stroke}" stroke-width="0.6"/>`;
}

function makeSample(name, grains) {
  const body = grains
    .map((g) => grain(g.cx, g.cy, g.rx, g.ry, g.rot, g.fill, g.stroke))
    .join("\n  ");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="Demonstration rice sample">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F4F1EA"/>
      <stop offset="100%" stop-color="#E8E2D4"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <rect x="48" y="48" width="704" height="504" rx="16" fill="#FBF9F4" stroke="#D9D2C4" stroke-width="1"/>
  <circle cx="120" cy="520" r="22" fill="none" stroke="#C5A56A" stroke-width="2"/>
  <text x="120" y="524" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="#8A7350">10mm</text>
  <g filter="url(#soft)">
  ${body}
  </g>
  <text x="64" y="36" font-family="system-ui,sans-serif" font-size="12" fill="#66736D">Demo sample · ${name}</text>
</svg>`;
}

const whole = "#F2E4B8";
const wholeStroke = "#C9B57A";
const broken = "#E8D39A";
const impurity = "#8B7355";
const discoloured = "#D4B06A";

function scatter(seed, mix) {
  const grains = [];
  let n = 0;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 12; col++) {
      const cx = 90 + col * 55 + ((row + seed) % 3) * 6;
      const cy = 90 + row * 58 + ((col + seed) % 2) * 8;
      const type = mix[(n + seed) % mix.length];
      n++;
      if (type === "whole") {
        grains.push({ cx, cy, rx: 9 + (n % 3), ry: 18 + (n % 4), rot: -25 + (n % 7) * 8, fill: whole, stroke: wholeStroke });
      } else if (type === "broken") {
        grains.push({ cx, cy, rx: 8, ry: 10 + (n % 3), rot: (n % 5) * 12, fill: broken, stroke: "#B89E68" });
      } else if (type === "impurity") {
        grains.push({ cx, cy, rx: 5, ry: 6, rot: n * 17, fill: impurity, stroke: "#6B563F" });
      } else {
        grains.push({ cx, cy, rx: 9, ry: 17, rot: -10 + (n % 6) * 7, fill: discoloured, stroke: "#A8884A" });
      }
    }
  }
  return grains;
}

writeFileSync(
  join(outDir, "rice-premium.svg"),
  makeSample("Higher quality", scatter(1, ["whole", "whole", "whole", "whole", "whole", "whole", "broken", "whole", "whole", "discoloured", "whole", "impurity"])),
);
writeFileSync(
  join(outDir, "rice-mixed.svg"),
  makeSample("Mixed quality", scatter(2, ["whole", "broken", "whole", "discoloured", "broken", "whole", "impurity", "whole", "broken", "whole", "discoloured", "broken"])),
);
writeFileSync(
  join(outDir, "rice-broken.svg"),
  makeSample("Higher broken", scatter(3, ["broken", "broken", "whole", "impurity", "broken", "discoloured", "broken", "impurity", "whole", "broken", "discoloured", "broken"])),
);

console.log("Generated sample SVGs");
