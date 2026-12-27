import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";

const W = 1920,
  H = 1080,
  canvas = createCanvas(W, H),
  c = canvas.getContext("2d");
const hero = await loadImage("hero.webp");
const proof = JSON.parse(readFileSync("proof.json", "utf8"));
const ink = "#090909",
  white = "#fff",
  gray = "#dedede";
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 4;
function box(x, y, w, h, col = ink) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function text(str, x, y, size, col = ink, align = "left") {
  c.font = size + 'px "Departure Mono"';
  c.fillStyle = col;
  c.textAlign = align;
  c.fillText(String(str), x, y);
}
function tag(str, x, y, size = 40) {
  c.font = size + 'px "Departure Mono"';
  box(x, y, c.measureText(str).width + 42, size + 32);
  text(str, x + 21, y + size + 8, size, white);
}
function title(t, end) {
  // Reveal the website's print in alternating bands.
  for (let i = 0; i < 54; i++) {
    const x = 1920 * (1 - ease((t - 0.12 * (i % 3) - 0.003 * i) / 0.7));
    c.save();
    c.beginPath();
    c.rect(x, 20 * i, 1920, 20);
    c.clip();
    c.drawImage(hero, 0, 0, W, H);
    c.restore();
  }
  const grad = c.createLinearGradient(740, 0, 1160, 0);
  grad.addColorStop(0, white);
  grad.addColorStop(1, "rgba(255,255,255,0)");
  box(0, 0, 1160, H, grad);
  const y = 439 + 92 * (1 - ease(t / 0.57));
  if (end) logo(c, 112, y - 111, 118);
  else tag("KUJO  /  CODE REVIEW", 111, 180, 33);
  text("Fence", end ? 261 : 103, y, end ? 143 : 190);
  if (t > 0.26) {
    if (end) {
      tag("github.com/kujolang/fence", 112, 551, 43);
      text("BUILT WITH KUJO", 113, 759, 37);
    } else {
      text("Check imports.", 111, 600, 73);
      tag("Enforce rules.", 110, 661, 64);
      text("$ ./fence.sh check", 111, 884, 46);
    }
  }
}
function heading(a, b) {
  text(a, 107, 114, 37);
  text(b, 1813, 114, 34, ink, "right");
  box(110, 151, 1700, 4);
}
const center = (str, x, y, size, color) =>
  text(str, x, y, size, color, "center");
const violation = proof.before.violations[0];
function reveal(str, x, y, size, t, color = ink) {
  c.save();
  c.beginPath();
  c.rect(x - 5, y - size, 1800 * ease(t / 0.83), size * 1.35);
  c.clip();
  text(str, x, y, size, color);
  c.restore();
}
function stripes(x, y, w, h, col) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  for (let i = -h; i < w + h; i += 48) {
    c.beginPath();
    c.moveTo(x + i, y);
    c.lineTo(x + i + 24, y);
    c.lineTo(x + i + 24 - h, y + h);
    c.lineTo(x + i - h, y + h);
    c.fillStyle = col;
    c.fill();
  }
  c.restore();
}
function hook(t) {
  box(0, 0, W, H);
  text("KUJO    /    AGENT REVIEW", 108, 112, 37, white);
  text("SAMPLE AGENT PATCH", 1810, 112, 37, white, "right");
  stripes(110, 176, 1700 * ease((t + 0.2) / 0.68), 43, white);
  reveal("Catch the", 102, 458, 178, t + 0.14, white);
  reveal("shortcut.", 102, 665, 178, t - 0.34, white);
  const p = ease((t - 1.08) / 0.52);
  box(110, 765, 1260 * p, 161, white);
  if (p > 0.92) text("Before you merge.", 146, 881, 98);
  const x = 1505;
  for (let i = 0; i < 3; i++)
    box(x, 324 + i * 115, 306 * ease((t - 0.16 * i) / 0.6), 41, white);
  if (t > 1.68) {
    box(x + 132, 643, 42, 160 * ease((t - 1.68) / 0.6), white);
    box(x + 132, 872, 42, 48, white);
  }
}
async function gate(t) {
  c.drawImage(await loadImage("frames/" + Math.round(t * 24) + ".png"), 0, 0);
  heading("01   /   SAMPLE PATCH", "CART LABEL   /   PASS");
  center("UI", 260, 385, 79);
  center("DATABASE", 1660, 385, 69);
  center("Cart.ts", 260, 716, 48);
  center("cart.ts", 1660, 716, 48);
  if (t > 2.22) {
    const w = 1160 * ease((t - 2.22) / 0.48);
    box(960 - w / 2, 865, w, 120);
    if (w > 1100) center("FORBIDDEN DEPENDENCY", 960, 947, 66, white);
  }
}
function inspect(t) {
  heading(
    "02   /   FENCE REPORT",
    "EXIT " + proof.before.exit + "   /   FAILED",
  );
  tag("ERROR", 110, 222, 44);
  text(violation.file + ":" + violation.line, 353, 292, 78);
  box(110, 399, 1700, 176, ink);
  text("1", 146, 507, 58, white);
  const line = proof.before.source.split("\n")[0];
  text(line, 263, 507, 53, white);
  c.font = '53px "Departure Mono"';
  const x = 263 + c.measureText(line.split("database")[0]).width;
  box(
    x,
    535,
    c.measureText("database").width * ease((t - 0.45) / 0.65),
    8,
    white,
  );
  if (t > 2.32) {
    text("RULE   /   fence.toml", 112, 721, 43);
    reveal(violation.rule, 109, 831, 57, t - 2.32);
    reveal("UI cannot depend on database.", 109, 964, 70, t - 2.7);
  }
}
function patch(t) {
  heading("03   /   REVIEW THE FIX", violation.file);
  text("Change one import.", 105, 362, 110);
  for (let i = 0; i < 2; i++) {
    const line = (i ? proof.after : proof.before).source.split("\n")[0];
    const y = 451 + 160 * i;
    box(110, y, 1700, 144, i ? ink : gray);
    reveal(
      (i ? "+ " : "- ") + line,
      151,
      y + 94,
      53,
      t - i * 0.63,
      i ? white : ink,
    );
  }
  if (t > 2.38) reveal("$ ./fence.sh check", 110, 939, 65, t - 2.38);
}
function result(t) {
  heading(
    "04   /   VERIFY THE PATCH",
    "EXIT " + proof.after.exit + "   /   PASSED",
  );
  const p = ease(t / 1.1);
  box(240, 338, 1440 * p, 12);
  for (let i = 0; i < 2; i++) {
    const x = 240 + i * 1440;
    box(x - 42, 302, 84, 84);
    center(i ? "DOMAIN" : "UI", x, 259, 54);
  }
  box(240 + p * 1440 - 27, 317, 54, 54);
  if (t > 0.44)
    reveal(
      proof.after.summary.violations + " violations.",
      105,
      701,
      188,
      t - 0.44,
    );
  stripes(110, 799, 1700 * ease((t - 0.68) / 0.7), 36, ink);
  if (t > 1.04)
    reveal(
      "3 files checked   /   Cart label test passed",
      111,
      951,
      53,
      t - 1.04,
    );
}
async function draw(t) {
  box(0, 0, W, H, white);
  if (t < 4.25) hook(t);
  else if (t < 8.5) title(t - 4.25, false);
  else if (t < 13.5) await gate(t - 8.5);
  else if (t < 19.42) inspect(t - 13.5);
  else if (t < 23.95) patch(t - 19.42);
  else if (t < 29.125) result(t - 23.95);
  else title(t - 29.125, true);
}
if (process.argv.includes("preview")) {
  for (const t of [3, 6, 15, 18, 23, 27, 31, 12]) {
    await draw(t);
    writeFileSync("preview" + t + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let frame = 0; frame < 768; frame++) {
    await draw(frame / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
