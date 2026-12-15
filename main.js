const clock = document.querySelector("time");
const london = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  clock.textContent = london.format(new Date());
}
tick();
setInterval(tick, 10000);

// A small pixel postcard of the Thames, drawn on an integer grid.
const slot = document.querySelector(".postcard");
function layer() {
  const canvas = document.createElement("canvas");
  canvas.width = 240;
  canvas.height = 174;
  return canvas;
}
const sky = layer(),
  cities = [layer(), layer(), layer()];
let ctx = sky.getContext("2d");
function box(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function line(x, y, X, Y, c) {
  const n = Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y)));
  for (let i = 0; i <= n; i++)
    box(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, 1, 1, c);
}
function oval(x, y, w, h, c) {
  for (let i = -h; i <= h; i++) {
    let r = Math.round(w * Math.sqrt(1 - (i / h) ** 2));
    box(x - r, y + i, 2 * r + 1, 1, c);
  }
}
let seed = 413;
const rand = (n) =>
  Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
const ink = "#20293b",
  slate = "#445774",
  blue = "#86afd6",
  light = "#c2daec",
  cream = "#fff2c9",
  gold = "#dda259",
  stone = "#ba7650";
function cloud(x, y, s) {
  for (const [a, b, w, h] of [
    [0, 0, 42, 2],
    [4, -3, 33, 3],
    [9, -6, 15, 4],
    [14, -9, 9, 4],
    [25, -5, 6, 3],
    [-5, 1, 3, 1],
    [44, 1, 5, 1],
  ]) {
    box(x + a * s, y + b * s, w * s, h * s, "#d5e7f4");
    box(x + a * s, y + b * s, w * s, 1, "#b3d3ef");
  }
}
cloud(27, 52, 1);
cloud(144, 38, 1);
cloud(95, 23, 0.65);
cloud(190, 66, 0.72);
for (const [x, y] of [
  [80, 36],
  [87, 32],
  [94, 39],
  [147, 60],
  [153, 56],
]) {
  line(x, y, x + 2, y + 2, slate);
  line(x + 2, y + 2, x + 4, y, slate);
}
ctx = cities[0].getContext("2d");
// The Eye
for (let r of [30, 32]) {
  for (let a = 0; a < 6.29; a += 0.014)
    box(67 + r * Math.cos(a), 89 + r * Math.sin(a), 1, 1, blue);
}
for (let i = 0; i < 32; i++) {
  const a = (i * Math.PI) / 16,
    x = 67 + 33 * Math.cos(a),
    y = 89 + 33 * Math.sin(a);
  if (i % 2 === 0) line(67, 89, x, y, light);
  box(x - 1, y - 1, 3, 2, "#7399c0");
}
for (let x of [54, 55, 78, 79]) line(67, 89, x, 127, slate);
oval(67, 89, 2, 2, slate);
for (let x = 9; x < 227;) {
  const w = 4 + rand(10),
    y = 98 + rand(19);
  box(x, y, w, 132 - y, light);
  box(x, y, 2, 132 - y, "#abc8df");
  for (let j = y + 2; j < 126; j += 4) box(x + 3, j, w - 4, 1, "#97b8d7");
  x += w;
}
function spire(x, y, w, h) {
  for (let i = 0; i < h; i++) {
    const r = Math.floor((w * i) / h);
    box(x - r, y + i, r * 2 + 1, 1, ink);
    box(x - r + 1, y + i, r, 1, slate);
  }
}
function tower(x, y, w, h) {
  box(x, y, w, h, slate);
  box(x + 1, y, w - 4, h, gold);
  for (let i = x + 3; i < x + w - 4; i += 4) {
    box(i, y, 2, h, stone);
    for (let j = y + 4; j < y + h - 3; j += 8) box(i, j, 1, 5, slate);
  }
  for (let i of [0, 3, h - 3]) {
    box(x - 1, y + i, w + 2, 1, ink);
    box(x, y + i + 1, w - 2, 1, cream);
  }
}
// Westminster
tower(89, 103, 112, 29);
for (let x = 90; x < 200; x += 8) spire(x, 95, 3, 8);
for (let x of [103, 152, 179]) {
  tower(x - 5, 89, 12, 42);
  spire(x + 1, 72, 6, 17);
  for (let d of [-5, 6]) spire(x + d, 80, 2, 9);
}
tower(116, 62, 21, 70);
spire(126, 13, 11, 38);
box(121, 31, 11, 9, gold);
for (let i = 122; i < 132; i += 3) box(i, 32, 2, 7, ink);
box(120, 30, 13, 2, ink);
box(119, 39, 15, 2, ink);
tower(115, 49, 23, 25);
oval(126, 61, 10, 10, ink);
oval(126, 61, 9, 9, cream);
for (let i = 0; i < 12; i++)
  box(
    126 + 8 * Math.cos((i * Math.PI) / 6),
    61 + 8 * Math.sin((i * Math.PI) / 6),
    1,
    1,
    stone,
  );
line(126, 61, 126, 55, ink);
line(126, 61, 131, 63, ink);
box(126, 10, 1, 6, stone);
box(125, 12, 3, 1, gold);
function tree(x, y, r) {
  for (let i = 0; i < 16; i++) {
    const a = x + rand(r * 2) - r,
      b = y + rand(r);
    oval(a, b, r - 2, r - 2, "#315658");
    oval(a - 1, b - 2, r - 3, r - 3, "#50826c");
    oval(a - 2, b - 3, r - 4, r - 5, "#94ab64");
  }
}
for (let x of [24, 36, 87, 146, 192, 206]) tree(x, 116, 7);
box(9, 130, 215, 19, "#93c6e6");
for (let i = 0; i < 175; i++)
  box(
    10 + rand(205),
    130 + rand(19),
    2 + rand(8),
    1,
    [light, blue, cream, "#709dc7"][rand(4)],
  );
for (let x = 12; x < 205; x += 32) {
  for (let i = 0; i < 32; i++) {
    const h = 12 - Math.round(9 * Math.sqrt(1 - ((i - 16) / 16) ** 2));
    box(x + i, 125, 1, h, "#376270");
    box(x + i, 125 + h, 1, 1, ink);
  }
  box(x, 120, 1, 6, ink);
  box(x - 1, 119, 3, 2, gold);
}
box(12, 124, 194, 1, ink);
box(43, 112, 24, 12, "#b73636");
box(44, 111, 22, 11, "#f05539");
for (let j of [113, 118]) for (let i = 45; i < 66; i += 5) box(i, j, 4, 3, ink);
for (let x of [48, 62]) oval(x, 123, 2, 2, ink);
// Victoria Harbour and Kuala Lumpur share distant hills and apartment blocks.
function skyline(index) {
  ctx = cities[index].getContext("2d");
  const hk = index === 1;
  for (let x = 10; x < 226; x++) {
    const y =
      84 + Math.round(9 * Math.sin(x / 18) + 6 * Math.sin(x / 9)) + rand(3);
    box(x, y, 1, 130 - y, hk ? "#a2b6cb" : "#a1c9ab");
    box(x, y + 12, 1, 124 - y, hk ? "#839ab5" : "#7caf93");
  }
  function block(x, y, w, color) {
    box(x, y, w, 129 - y, color);
    box(x + w - 3, y, 3, 129 - y, slate);
    for (let a = x + 2; a < x + w - 3; a += 4)
      for (let b = y + 3; b < 125; b += 5)
        box(a, b, 2, 2, rand(4) ? light : cream);
  }
  for (let x = 13; x < 210; x += 12)
    block(
      x,
      79 + rand(29),
      12 + rand(4),
      [slate, "#718aa4", "#6499b0"][rand(3)],
    );
  if (hk) {
    // Two IFC, the Bank of China Tower and the Convention Centre.
    for (let i = 0; i < 4; i++)
      box(46 + i * 2, 45 - i * 3, 22 - i * 4, 81 + i * 3, slate);
    for (let x = 48; x < 66; x += 3) box(x, 38 + Math.abs(x - 57), 1, 80, blue);
    for (let y = 49; y < 111; y += 5) box(46, y, 22, 1, "#729abd");
    for (let x of [103, 109]) box(x, 22, 1, 28, slate);
    for (let x = 0; x < 26; x++)
      box(100 + x, 39 + x, 1, 82 - x, x < 13 ? "#567294" : "#314973");
    for (let y = 40; y < 117; y += 26) {
      line(100, y, 125, y + 25, cream);
      if (y > 40) line(125, y, 100, y + 25, light);
    }
    for (let x of [100, 113, 125]) box(x, 39 + x - 100, 1, 86 - x + 100, light);
    block(146, 69, 15, "#6795a8");
    for (let i = 0; i < 44; i++) {
      const y = 122 - Math.round(13 * Math.sin(i / 20));
      box(68 + i, y, 1, 128 - y, slate);
      box(68 + i, y, 1, 3, cream);
    }
    box(9, 127, 216, 22, "#61a3ca");
    for (let i = 0; i < 140; i++)
      box(
        10 + rand(206),
        128 + rand(21),
        rand(8) + 1,
        1,
        [cream, light, blue][rand(3)],
      );
    // Red sails of a junk boat.
    for (let [x, y, w] of [
      [43, 94, 16],
      [61, 104, 11],
    ]) {
      box(x, y - 3, 1, 140 - y, ink);
      for (let i = y; i < 134; i++) {
        const width = Math.round(w * Math.sqrt((i - y) / (134 - y)));
        box(x - width, i, width + 2, 1, i % 6 ? "#cb3931" : "#832338");
      }
    }
    for (let i = 0; i < 6; i++) box(22 + i * 2, 135 + i, 48 - i * 4, 1, ink);
    box(29, 135, 37, 1, gold);
  } else {
    // Petronas Towers, skybridge and KL Tower.
    for (let x of [87, 122]) {
      box(x, 15, 1, 28, slate);
      box(x - 1, 24, 3, 14, blue);
      for (let y = 32; y < 124; y++) {
        let r = Math.min(12, 2 + Math.floor((y - 32) / 9) * 2);
        box(x - r, y, r * 2 + 1, 1, y % 3 === 0 ? slate : "#7b9bb4");
        box(x - r + 1, y, r, 1, y % 3 === 0 ? blue : "#d8edf3");
        box(x + 2, y, 2, 1, light);
      }
    }
    box(98, 76, 14, 5, slate);
    box(98, 77, 14, 2, cream);
    line(98, 89, 105, 80, slate);
    line(105, 80, 111, 89, slate);
    box(48, 43, 1, 78, slate);
    box(46, 74, 5, 50, "#b68d72");
    for (let y = 46; y < 65; y += 4) box(48, y, 1, 2, "#d04b36");
    oval(48, 70, 9, 8, stone);
    box(38, 67, 21, 4, slate);
    box(39, 66, 19, 1, cream);
    for (let x = 20; x < 220; x += 14) tree(x, 118, 8);
    box(10, 132, 215, 17, "#77986a");
    for (let i = 0; i < 80; i++)
      box(12 + rand(202), 133 + rand(14), rand(9) + 1, 1, "#9cbd6d");
    for (let i = 0; i < 3; i++) {
      const x = 39 + i * 29;
      box(x, 119, 28, 12, cream);
      box(x, 128, 28, 2, "#d04734");
      for (let j = 0; j < 5; j++) box(x + 2 + j * 5, 121, 4, 5, slate);
    }
    box(13, 131, 142, 3, slate);
    for (let x of [33, 82, 131]) box(x, 134, 5, 14, slate);
  }
}
skyline(1);
skyline(2);
// Build the scenery once. Only the walker and the viewport change on scroll.
function street(stops) {
  const strip = layer();
  strip.width = stops.length * 240;
  ctx = strip.getContext("2d");
  stops.forEach((city, i) => {
    const x = i * 240;
    ctx.drawImage(sky, x, 0);
    ctx.drawImage(city, x, 0);
    if (i) {
      box(x - 15, 129, 25, 20, "#73acca");
      tree(x, 125, 12);
    }
    for (const pos of [21, 48, 193, 215]) tree(x + pos, 139, 8);
  });
  box(9, 149, strip.width - 18, 10, "#b9c4cc");
  box(9, 159, strip.width - 18, 4, slate);
  for (let x = 10; x < strip.width - 14; x += 24) {
    box(x, 149, 1, 10, "#8293a8");
    box(x, 159, 1, 4, ink);
    box(x, 149, Math.min(23, strip.width - 10 - x), 1, "#dee5de");
    box(x + rand(12), 153, 6, 1, "#a5b3c2");
    box(x, 164 + rand(4), rand(9) + 2, 1, slate);
  }
  return strip;
}

const panorama = street(cities);
const walk = document.querySelector(".walk canvas");
const labels = document.querySelectorAll(".walk span");
const colors = {
  k: ink,
  h: "#35435b",
  p: "#ffd1a0",
  s: "#eb9e67",
  b: "#2251bc",
  c: "#4479ed",
  l: "#81aefa",
  w: "#fffaf0",
  g: "#bb6237",
  a: "#eea552",
};
const body = [
  "     kkk kkkk",
  "    kkkkkkkhhkk",
  "   kkkkkkkkkhhkk",
  "   kkkkkkkkkkkkkk",
  "   kkkkkkkkkkkkk",
  "   kkkkkkkkspppk",
  "   kkkkkkksspppk",
  "    kksksspppkpk",
  "     kssssspppppk",
  "      kssssppppk",
  "     kckssssskk",
  "    kllccksskbk",
  "   kcccccbkkcck",
  "  kkbbbbkcckccck",
  " kakkkkckcckccck",
  "kaagkkccckckccck",
  "kgggkbccckkkccck",
  "kaagkbccccccccck",
  "kgggkbbcccccccbk",
  " kkkkbbbbbbbbbbk",
  "     kkkkkkkkkk",
];
function walker(
  surface,
  background,
  camera,
  x,
  distance,
  direction,
  scale = 1,
) {
  ctx = surface.getContext("2d");
  ctx.clearRect(0, 0, surface.width, 174);
  ctx.drawImage(background, -camera, 0);
  ctx.save();
  ctx.translate(Math.round(x - camera), 157);
  ctx.scale(direction * scale, scale);
  oval(0, 0, 17, 2, "#718196");
  // One foot stays planted while the other swings forward.
  // Mirror the contact phase as well as the sprite on the return walk.
  const forward = (distance / 48 + 0.06) % 1;
  const phase = direction === 1 ? forward : (1.5 - forward) % 1;
  const bob = Math.round(2 * Math.sin(phase * 4 * Math.PI));
  const hip = -19 - bob;
  function limb(x, y, u, v, width, color) {
    for (let i = 0; i <= 16; i++) {
      box(
        x + ((u - x) * i) / 16 - width / 2,
        y + ((v - y) * i) / 16 - width / 2,
        width,
        width,
        color,
      );
    }
  }
  function leg(t, near) {
    const step = t < 0.5 ? 1 - 4 * t : -Math.cos(2 * Math.PI * (t - 0.5));
    const foot = step * 12;
    const lift = t < 0.5 ? 0 : Math.sin((t - 0.5) * 2 * Math.PI) * 6;
    const knee = foot * 0.5 + lift * 0.9 + 1;
    for (const [width, c] of [
      [9, ink],
      [5, near ? "#425779" : "#293652"],
    ]) {
      limb(0, hip, knee, -12 - lift * 0.4, width, c);
      limb(knee, -12 - lift * 0.4, foot, -5 - lift, width, c);
    }
    box(foot - 4, -6 - lift, 9, 6, ink);
    box(foot - 4, -4 - lift, 13, 5, ink);
    box(foot - 2, -5 - lift, 5, 3, colors.w);
    box(foot - 2, -3 - lift, 9, 2, colors.w);
  }
  function arm(swing, near) {
    const hand = 3 + swing * 10;
    const y = hip - 3 - 4 * Math.abs(swing);
    for (const [w, c] of [
      [10, ink],
      [6, near ? colors.c : colors.b],
    ]) {
      limb(0, hip - 14, hand * 0.4 - 1, hip - 8, w, c);
      limb(hand * 0.4 - 1, hip - 8, hand, y, w, c);
    }
    box(hand - 3, y, 7, 7, ink);
    box(hand - 2, y + 1, 5, 4, colors.p);
  }
  const swing = Math.cos(phase * 2 * Math.PI);
  arm(swing, false);
  leg((phase + 0.5) % 1, false);
  leg(phase, true);
  body.forEach((row, j) =>
    [...row].forEach((key, i) => {
      if (colors[key]) box(i * 2 - 19, hip - 42 + j * 2, 2, 2, colors[key]);
    }),
  );
  arm(-swing, true);
  ctx.restore();
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const strip = walk.parentElement;
const mobile = matchMedia("(max-width:740px)");

const stops = ["#work", "#hong-kong", "#about", "#projects"].map((id) =>
  document.querySelector(id),
);
const clamp = (n) => Math.max(0, Math.min(1, n));
let frame,
  lastX,
  facing = 1;
function paintJourney() {
  frame = 0;
  const hero = slot.getBoundingClientRect(),
    anchor = strip.parentElement.getBoundingClientRect();
  const height = parseFloat(getComputedStyle(strip, "::before").height);
  const safe = parseFloat(getComputedStyle(strip).top);
  const [work, hk, kl, end] = stops.map(
    (el) => el.getBoundingClientRect().top - safe,
  );
  const phone = mobile.matches;
  const sceneWidth = phone ? 360 : 720;
  // Wait for the introduction to clear before crossing over the text column.
  const range = Math.max(1, hero.height - height + 40);
  const fraction = clamp(1 - (work - height) / range);
  const dock = reduced.matches
    ? Math.round(fraction)
    : fraction * fraction * (3 - 2 * fraction);
  const release = Math.min(0, end - height) - Math.min(0, end);
  const mix = (a, b) => a + (b - a) * dock;
  const stripHeight = Math.min(height - 21, (anchor.width * 174) / sceneWidth);
  const h = Math.max(
    stripHeight,
    Math.min(mix(hero.height, stripHeight), work - 10),
  );
  const w = mix(hero.width, (stripHeight * sceneWidth) / 174);
  const width = Math.min(sceneWidth, Math.round((w * 174) / h));
  const startLeft = hero.left - anchor.left;
  const centered = (anchor.width - (stripHeight * sceneWidth) / 174) / 2;
  const desktop = startLeft > anchor.width / 3;
  const slide = desktop
    ? Math.min(dock ** 3, clamp(1 - (work - height) / 90))
    : dock;
  const left = Math.min(
    anchor.width - w + Math.max(0, hero.right - anchor.right),
    startLeft + (centered - startLeft) * slide,
  );
  const top = Math.max(0, hero.top - Math.max(safe, anchor.top));
  // Reveal the labels only once the skyline fits above their baseline.
  strip.style.setProperty("--dock", clamp((height - h - 16) / 5));
  strip.style.transform = "translateY(" + release + "px)";
  walk.style.width = w + "px";
  walk.style.height = h + "px";
  walk.style.left = left + "px";
  walk.style.top = top + "px";
  // Use actual section boundaries, including after a font or viewport change.
  const at = height + Math.min(120, innerHeight * 0.15);
  const stage = hk > at ? 0 : kl > at ? 1 : 2;
  const between = (a, b) => clamp((at - a) / Math.max(1, b - a));
  const progress =
    stage === 0
      ? between(work, hk)
      : stage === 1
        ? between(hk, kl)
        : between(kl, end);
  const intro = clamp(scrollY / (hero.bottom + scrollY));
  let x,
    camera = 0;
  if (reduced.matches) {
    x = stage * 240 + 120;
  } else if (phone) {
    // Keep the walker centred. Pan slowly within a city and cross between
    // landmarks as the next section reaches the reading position.
    const transition = Math.min(120, innerHeight * 0.14);
    const cross = (boundary) => {
      const t = clamp(0.5 + (at - boundary) / (2 * transition));
      return t * t * (3 - 2 * t);
    };
    x = Math.round(
      100 +
        20 * intro +
        48 * (stage + progress) +
        192 * (cross(hk) + cross(kl)),
    );
  } else {
    const from = [87, 240, 480][stage],
      to = [240, 480, 676][stage];
    x = Math.round(mix(42 + 45 * intro, from + (to - from) * progress));
  }
  if (phone) camera = x - Math.floor(width / 2);
  labels.forEach((label, i) => label.classList.toggle("active", stage === i));
  if (lastX != null && x !== lastX) facing = x < lastX ? -1 : 1;
  if (walk.width !== width) walk.width = width;
  walker(
    walk,
    panorama,
    camera,
    x,
    reduced.matches ? 0 : x - 42,
    reduced.matches ? 1 : facing,
    phone ? 1 + dock * 0.4 : 1,
  );
  lastX = x;
}
function queuePaint() {
  if (!frame) frame = requestAnimationFrame(paintJourney);
}
addEventListener("scroll", queuePaint, { passive: true });
addEventListener("resize", queuePaint);
reduced.addEventListener("change", queuePaint);
new ResizeObserver(queuePaint).observe(document.querySelector("main"));
paintJourney();
