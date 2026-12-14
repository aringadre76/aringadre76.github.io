import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

// Inline the same vector drawings so the share card works as a standalone file.
const bridge = readFileSync("dist/art/golden-gate.svg", "utf8");
const monogram = readFileSync("dist/favicon.svg", "utf8");
const card = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <title>Arin Gadre | Software &amp; ML Engineer</title>
  <rect width="1200" height="630" fill="#050910"/>
  <g transform="translate(248 90)">${bridge}</g>
  <svg x="56" y="44" width="92" height="92">${monogram}</svg>
  <g font-family="Liberation Sans, Arial, DejaVu Sans, sans-serif">
    <text x="64" y="310" fill="white" font-size="104" font-weight="700" letter-spacing="-4">Arin Gadre<tspan fill="#46d6ff">.</tspan></text>
    <text x="68" y="382" fill="#46d6ff" font-size="38">Software &amp; ML Engineer</text>
    <text x="68" y="570" fill="#b6c5d6" font-size="26">aringadre76.github.io</text>
  </g>
</svg>
`;

writeFileSync("dist/art/portfolio.svg", card);
// Social preview crawlers need a raster fallback.
writeFileSync("dist/art/portfolio.png", new Resvg(card).render().asPng());
