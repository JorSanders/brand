// Generates the jor.dev logo SVGs in logo/ from fonts/SpaceMono-Bold.ttf.
// The glyph outlines are baked into the SVGs so the logos never depend on an installed font.
import * as fontkit from "fontkit";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const brandDirectory = dirname(dirname(fileURLToPath(import.meta.url)));
const logoDirectory = join(brandDirectory, "logo");
const font = fontkit.openSync(join(brandDirectory, "fonts", "SpaceMono-Bold.ttf"));

const colors = {
  turquoise: "#3dd6cf",
  pink: "#f06aa5",
  charcoal: "#1a1d21",
  lightText: "#e8eaed",
};

const round = (number) => Math.round(number * 100) / 100;

// Lays out text with kerning and returns each glyph's outline in font units (y pointing up).
function shapeText(text) {
  const run = font.layout(text);
  let penX = 0;
  const glyphs = run.glyphs.map((glyph, index) => {
    const position = run.positions[index];
    const shaped = { character: text[index], outline: glyph.path.toSVG(), x: penX + position.xOffset };
    penX += position.xAdvance;
    return shaped;
  });
  return { glyphs, width: penX };
}

// Maps a font-unit outline into SVG space: scale, baseline origin, flipped y axis.
function toSvgSpace(outline, scale, originX, baselineY) {
  return outline.replace(
    /(-?\d+\.?\d*) (-?\d+\.?\d*)/g,
    (_, x, y) => `${round(originX + x * scale)} ${round(baselineY - y * scale)}`,
  );
}

// Text as SVG paths at `size` pixels per em. colorFor picks the fill per character.
function textPaths(text, size, originX, baselineY, colorFor) {
  const scale = size / font.unitsPerEm;
  const shaped = shapeText(text);
  const paths = shaped.glyphs.map(
    (glyph) =>
      `  <path fill="${colorFor(glyph.character)}" d="${toSvgSpace(glyph.outline, scale, originX + glyph.x * scale, baselineY)}"/>`,
  );
  return { paths, width: shaped.width * scale };
}

const circle = (centerX, centerY, radius, fill) =>
  `  <circle cx="${round(centerX)}" cy="${round(centerY)}" r="${round(radius)}" fill="${fill}"/>`;

// The mark: "Jor" over "dev" with the pink dot at the right, halfway between the lines.
function stackedMark(size, textColor, dotColor) {
  const firstBaseline = size * 0.78;
  const secondBaseline = firstBaseline + size * 1.03;
  const top = textPaths("Jor", size, 0, firstBaseline, () => textColor);
  const bottom = textPaths("dev", size, 0, secondBaseline, () => textColor);
  const textWidth = Math.max(top.width, bottom.width);
  const dotRadius = size * 0.11;
  const dotCenterX = textWidth + size * 0.06 + dotRadius;
  const dotCenterY = (firstBaseline + secondBaseline - size * 0.72) / 2 + size * 0.05;
  return {
    body: [...top.paths, ...bottom.paths, circle(dotCenterX, dotCenterY, dotRadius, dotColor)].join("\n"),
    width: round(dotCenterX + dotRadius),
    height: round(secondBaseline + size * 0.26),
  };
}

// The wordmark: "Jor" in turquoise, a pink period, "dev" in the text color.
function wordmark(size, devColor) {
  const baseline = size * 0.78;
  const colorFor = (character) => {
    if (character === ".") return colors.pink;
    if ("Jor".includes(character)) return colors.turquoise;
    return devColor;
  };
  const line = textPaths("Jor.dev", size, 0, baseline, colorFor);
  return { body: line.paths.join("\n"), width: round(line.width), height: round(size * 1.0) };
}

function svgDocument(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">\n${body}\n</svg>\n`;
}

// Centres a shape inside a square tile.
function tile(side, radius, shape) {
  const offsetX = round((side - shape.width) / 2);
  const offsetY = round((side - shape.height) / 2);
  return `  <rect width="${side}" height="${side}" rx="${radius}" fill="${colors.charcoal}"/>\n  <g transform="translate(${offsetX} ${offsetY})">\n${shape.body}\n  </g>`;
}

const mark = stackedMark(100, colors.turquoise, colors.pink);
const monoMark = stackedMark(100, "currentColor", "currentColor");
const iconSide = 512;
const iconMark = stackedMark(iconSide * 0.36, colors.turquoise, colors.pink);
const lightWordmark = wordmark(100, "currentColor");
const darkWordmark = wordmark(100, colors.lightText);

// The wordmark on a charcoal rounded rectangle, for places that need a solid, wide logo.
function wordmarkTile(padding) {
  const inner = wordmark(100, colors.lightText);
  const width = round(inner.width + padding * 2);
  const height = round(inner.height + padding * 2);
  const body = `  <rect width="${width}" height="${height}" rx="${round(height * 0.22)}" fill="${colors.charcoal}"/>\n  <g transform="translate(${padding} ${padding})">\n${inner.body}\n  </g>`;
  return { body, width, height };
}
const tileWordmark = wordmarkTile(28);

const files = {
  "mark.svg": svgDocument(mark.width, mark.height, mark.body),
  "mark-mono.svg": svgDocument(monoMark.width, monoMark.height, monoMark.body),
  "icon.svg": svgDocument(iconSide, iconSide, tile(iconSide, 112, iconMark)),
  "wordmark.svg": svgDocument(lightWordmark.width, lightWordmark.height, lightWordmark.body),
  "wordmark-on-dark.svg": svgDocument(darkWordmark.width, darkWordmark.height, darkWordmark.body),
  "wordmark-tile.svg": svgDocument(tileWordmark.width, tileWordmark.height, tileWordmark.body),
};

mkdirSync(logoDirectory, { recursive: true });
for (const [fileName, content] of Object.entries(files)) {
  writeFileSync(join(logoDirectory, fileName), content);
  console.log(`wrote logo/${fileName}`);
}
