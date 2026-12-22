// Drawn at build time only. Pango lays out and wraps the text in Comic Neue.
import { createRequire } from "node:module";
import { Buffer } from "node:buffer";
import sharp, { type OverlayOptions, type Sharp } from "sharp";
import { author, pages, role, type Page } from "./pages";

const fontfile = createRequire(import.meta.url).resolve(
  "@expo-google-fonts/comic-neue/700Bold/ComicNeue_700Bold.ttf",
);

const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#eedfbb"/>
  <g fill="none">
    <rect x="24" y="24" width="1152" height="582" stroke="#995218" stroke-width="3"/>
    <rect x="33" y="33" width="1134" height="564" stroke="#c0903e" stroke-width="2"/>
  </g>
</svg>`);

function typeset(text: string, size: number, color: string, width: number, height: number) {
  // sharp accepts Pango markup, so escape any literal markup in a post title.
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return sharp({
    text: {
      text: `<span foreground="${color}">${escaped}</span>`,
      font: `Comic Neue Bold ${size}`,
      fontfile,
      width,
      align: "center",
      wrap: "word-char",
      rgba: true,
    },
  }).resize(width, height, { fit: "inside", withoutEnlargement: true });
}

export async function renderPreview(page: Page) {
  const layers: OverlayOptions[] = [];
  async function center(layer: Sharp, x: number, y: number) {
    const { data, info } = await layer.png().toBuffer({ resolveWithObject: true });
    layers.push({
      input: data,
      left: Math.round(x - info.width / 2),
      top: Math.round(y - info.height / 2),
    });
  }

  const x = page.illustration ? 370 : 600;
  const width = page.illustration ? 580 : 1000;
  const titleSize = page.illustration ? 62 : page.published ? 78 : 116;
  const subtitle = page.path === pages.home.path ? `${author} · ${role}`
    : page.path === pages.cv.path ? `Curriculum vitae · ${role}`
    : `${author} · rehanzo.com`;

  const flourish = sharp("public/cv-flourish.svg", { density: 144 });
  await center(flourish.clone(), x - 166, 140);
  await center(sharp("public/favicon.svg", { density: 252 }), x, 140);
  await center(flourish.flop(), x + 166, 140);
  // Keep the last two words together to avoid a one-word final line.
  const heading = page.heading.replace(/ (\S+)$/, "\u00a0$1");
  await center(typeset(heading, titleSize, "#2e1f10", width, 212), x, 334);
  await center(typeset(subtitle, 43, "#7a2d5c", width, 56), x, 496);
  if (page.illustration) {
    const image = sharp(`src/content/blog/images/${page.illustration}`);
    await center(image.resize(423, 455, { fit: "inside" }), 902, 315);
  }

  return sharp(frame).composite(layers).png().toBuffer();
}
