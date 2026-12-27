// Genera ilustraciones SVG coherentes para el catálogo de AUREA.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "products");
mkdirSync(OUT, { recursive: true });

const wrap = (id, bgTop, bgBottom, arch, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="Ilustración de producto AUREA">
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${bgTop}"/>
      <stop offset="1" stop-color="${bgBottom}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#bg-${id})"/>
  <path d="M170 830 V430 A230 230 0 0 1 630 430 V830 Z" fill="${arch}"/>
  ${inner}
</svg>
`;

const shadow = (cy = 760, rx = 180) =>
  `<ellipse cx="400" cy="${cy}" rx="${rx}" ry="24" fill="#2A2119" opacity="0.10"/>`;

const Vase = ({ main, dark, light }) => `
  ${shadow(748, 150)}
  <path d="M400 352 C 516 398 542 540 506 648 C 480 722 320 722 294 648 C 258 540 284 398 400 352 Z" fill="${main}"/>
  <path d="M400 352 C 470 386 496 470 486 560 C 478 628 448 668 400 676 Z" fill="${dark}" opacity="0.22"/>
  <path d="M340 400 C 312 470 312 560 336 630" stroke="${light}" stroke-width="22" stroke-linecap="round" fill="none" opacity="0.55"/>
  <rect x="364" y="266" width="72" height="100" rx="16" fill="${main}"/>
  <rect x="364" y="266" width="72" height="100" rx="16" fill="${dark}" opacity="0.12"/>
  <ellipse cx="400" cy="266" rx="54" ry="14" fill="${dark}"/>
  <ellipse cx="400" cy="264" rx="38" ry="8" fill="${light}"/>`;

const Mug = ({ main, dark, light }) => `
  ${shadow(700, 150)}
  <path d="M496 486 C 596 470 616 616 496 628" stroke="${dark}" stroke-width="30" fill="none" stroke-linecap="round"/>
  <rect x="286" y="432" width="214" height="252" rx="34" fill="${main}"/>
  <rect x="286" y="540" width="214" height="46" fill="${dark}" opacity="0.18"/>
  <ellipse cx="393" cy="440" rx="107" ry="21" fill="${dark}"/>
  <ellipse cx="393" cy="438" rx="90" ry="15" fill="${light}"/>`;

const Candle = ({ main, dark, light }) => `
  ${shadow(712, 130)}
  <rect x="314" y="442" width="172" height="252" rx="28" fill="${main}"/>
  <rect x="314" y="548" width="172" height="58" fill="${dark}" opacity="0.16"/>
  <ellipse cx="400" cy="448" rx="86" ry="17" fill="${dark}"/>
  <ellipse cx="400" cy="446" rx="72" ry="12" fill="${light}"/>
  <rect x="396" y="396" width="8" height="54" rx="4" fill="${dark}"/>
  <path d="M400 322 C 428 358 432 388 400 406 C 368 388 372 358 400 322 Z" fill="#E8A13C"/>
  <path d="M400 344 C 412 362 414 378 400 388 C 386 378 388 362 400 344 Z" fill="#F6D08B"/>`;

const Lamp = ({ main, dark, light }) => `
  <circle cx="400" cy="470" r="160" fill="#F3D9A6" opacity="0.45"/>
  ${shadow(712, 130)}
  <path d="M262 490 C 262 342 538 342 538 490 Z" fill="${main}"/>
  <path d="M262 490 C 262 342 538 342 538 490 Z" fill="${dark}" opacity="0.10"/>
  <ellipse cx="400" cy="490" rx="138" ry="19" fill="${dark}"/>
  <rect x="387" y="490" width="26" height="182" rx="13" fill="${dark}"/>
  <ellipse cx="400" cy="688" rx="100" ry="22" fill="${dark}"/>
  <ellipse cx="400" cy="682" rx="100" ry="22" fill="${main}"/>
  <ellipse cx="400" cy="680" rx="70" ry="14" fill="${light}" opacity="0.6"/>`;

const Cushion = ({ main, dark, light }) => `
  ${shadow(716, 160)}
  <g transform="rotate(-7 400 520)">
    <defs><clipPath id="cut-cushion"><rect x="264" y="386" width="272" height="272" rx="56"/></clipPath></defs>
    <rect x="264" y="386" width="272" height="272" rx="56" fill="${main}"/>
    <g clip-path="url(#cut-cushion)">
      <rect x="264" y="386" width="68" height="272" fill="${light}" opacity="0.45"/>
      <rect x="400" y="386" width="68" height="272" fill="${light}" opacity="0.45"/>
    </g>
    <rect x="264" y="386" width="272" height="272" rx="56" fill="none" stroke="${dark}" stroke-width="8" opacity="0.28"/>
    <circle cx="264" cy="386" r="16" fill="${dark}"/>
    <circle cx="536" cy="386" r="16" fill="${dark}"/>
    <circle cx="264" cy="658" r="16" fill="${dark}"/>
    <circle cx="536" cy="658" r="16" fill="${dark}"/>
  </g>`;

const Blanket = ({ main, dark, light }) => `
  ${shadow(742, 190)}
  <rect x="238" y="560" width="324" height="150" rx="26" fill="${main}"/>
  <rect x="252" y="470" width="296" height="150" rx="26" fill="${light}"/>
  <rect x="266" y="384" width="268" height="150" rx="26" fill="${main}"/>
  <g stroke="${dark}" stroke-width="6" opacity="0.25">
    <path d="M238 610 H562"/><path d="M252 520 H548"/><path d="M266 434 H534"/>
  </g>
  <g stroke="${dark}" stroke-width="6" opacity="0.35" stroke-linecap="round">
    <path d="M270 710 v26"/><path d="M300 710 v26"/><path d="M330 710 v26"/><path d="M470 710 v26"/><path d="M500 710 v26"/><path d="M530 710 v26"/>
  </g>`;

const Plates = ({ main, dark, light }) => `
  ${shadow(730, 210)}
  <circle cx="310" cy="560" r="150" fill="${light}"/>
  <circle cx="310" cy="560" r="150" fill="none" stroke="${dark}" stroke-width="6" opacity="0.25"/>
  <circle cx="310" cy="560" r="106" fill="${main}"/>
  <circle cx="310" cy="560" r="106" fill="none" stroke="${dark}" stroke-width="5" opacity="0.22"/>
  <circle cx="502" cy="600" r="122" fill="${light}"/>
  <circle cx="502" cy="600" r="122" fill="none" stroke="${dark}" stroke-width="6" opacity="0.25"/>
  <circle cx="502" cy="600" r="84" fill="${main}"/>
  <circle cx="502" cy="600" r="84" fill="none" stroke="${dark}" stroke-width="5" opacity="0.22"/>`;

const Basket = ({ main, dark, light }) => `
  ${shadow(724, 150)}
  <path d="M332 442 C 332 320 468 320 468 442" stroke="${dark}" stroke-width="20" fill="none" stroke-linecap="round"/>
  <path d="M298 438 L 502 438 L 474 716 Q 471 736 450 736 L 350 736 Q 329 736 326 716 Z" fill="${main}"/>
  <g stroke="${dark}" stroke-width="7" opacity="0.22">
    <path d="M303 486 H497"/><path d="M308 534 H492"/><path d="M314 582 H486"/><path d="M320 630 H480"/><path d="M326 678 H474"/>
  </g>
  <rect x="288" y="420" width="224" height="32" rx="16" fill="${dark}"/>
  <rect x="288" y="420" width="224" height="32" rx="16" fill="${light}" opacity="0.18"/>`;

const Tray = ({ main, dark, light }) => `
  ${shadow(700, 210)}
  <ellipse cx="400" cy="610" rx="196" ry="52" fill="${dark}"/>
  <rect x="228" y="512" width="344" height="140" rx="70" fill="${main}"/>
  <rect x="252" y="532" width="296" height="100" rx="50" fill="${light}" opacity="0.5"/>
  <path d="M228 582 C 190 566 190 616 228 606" stroke="${dark}" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M572 582 C 610 566 610 616 572 606" stroke="${dark}" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g stroke="${dark}" stroke-width="5" opacity="0.18">
    <path d="M270 556 H530"/><path d="M270 592 H530"/>
  </g>`;

const palettes = {
  terracotta: { bgTop: "#F0E3D6", bgBottom: "#E9D9C6", arch: "#E2CDB4", main: "#B4552D", dark: "#8A3C1E", light: "#DE9568" },
  sand:       { bgTop: "#F2EBDF", bgBottom: "#EBE0CE", arch: "#E3D5BE", main: "#C9A876", dark: "#A5824E", light: "#E4CDA3" },
  indigo:     { bgTop: "#E6E8EE", bgBottom: "#DCDFE9", arch: "#D2D7E4", main: "#3E4C6B", dark: "#2B3852", light: "#7383A6" },
  sage:       { bgTop: "#E9EEE5", bgBottom: "#DFE6DA", arch: "#D5DFD0", main: "#7C8C6B", dark: "#5C6C4D", light: "#A7B692" },
  cream:      { bgTop: "#F4EFE5", bgBottom: "#EDE5D5", arch: "#E5DBC6", main: "#D8C4A0", dark: "#B79E74", light: "#EADCC0" },
  clay:       { bgTop: "#EFE5DC", bgBottom: "#E7D9CC", arch: "#DFCDBB", main: "#A9714B", dark: "#7F4E2E", light: "#C99872" },
};

const products = [
  { file: "jarron-atlas",      palette: "terracotta", motif: Vase },
  { file: "taza-luna",         palette: "cream",      motif: Mug },
  { file: "plato-arena",       palette: "sand",       motif: Plates },
  { file: "cojin-sierra",      palette: "sage",       motif: Cushion },
  { file: "manta-amanecer",    palette: "terracotta", motif: Blanket },
  { file: "cojin-mosaico",     palette: "indigo",     motif: Cushion },
  { file: "lampara-nordica",   palette: "sand",       motif: Lamp },
  { file: "lampara-terracota", palette: "clay",       motif: Lamp },
  { file: "vela-indigo",       palette: "indigo",     motif: Candle },
  { file: "cesta-raquel",      palette: "sand",       motif: Basket },
  { file: "bandeja-madera",    palette: "cream",      motif: Tray },
  { file: "jarron-duna",       palette: "cream",      motif: Vase },
];

for (const p of products) {
  const c = palettes[p.palette];
  const svg = wrap(p.file, c.bgTop, c.bgBottom, c.arch, p.motif(c));
  writeFileSync(join(OUT, `${p.file}.svg`), svg);
  console.log("ok", p.file);
}
console.log(`Generadas ${products.length} ilustraciones en ${OUT}`);
