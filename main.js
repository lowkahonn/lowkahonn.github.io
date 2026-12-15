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
// Draw the walker at a higher resolution than the scenery so small details
// survive the change from the large illustration to the compact strip.
const detail = 4;
function walker(surface, background, camera, x, distance, direction, scale) {
  const c = surface.getContext("2d");
  c.setTransform(detail, 0, 0, detail, 0, 0);
  c.clearRect(0, 0, surface.width / detail, 174);
  c.imageSmoothingEnabled = false;
  c.drawImage(background, -camera, 0);
  c.save();
  c.translate(x - camera, 157);
  c.scale(direction * scale, scale);
  c.lineJoin = "round";
  c.lineCap = "round";
  const edge = "#171c29",
    skin = "#ffce9e",
    shade = "#da8f65",
    shirt = "#c7c6ca";
  function path(data, fill, stroke = edge, width = 0.85) {
    const shape = new Path2D(data);
    if (fill) {
      c.fillStyle = fill;
      c.fill(shape);
    }
    if (stroke) {
      c.lineWidth = width;
      c.strokeStyle = stroke;
      c.stroke(shape);
    }
  }
  const mark = (data, color = edge, width = 0.6) =>
    path(data, null, color, width);
  function ellipse(x, y, rx, ry, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
  }
  ellipse(0, 1, 16, 1.9, "#26355155");
  // Mirror the contact phase too, keeping the planted shoe still in world space.
  const forward = (distance / 48 + 0.04) % 1;
  const phase = direction === 1 ? forward : (1.5 - forward) % 1;
  const swing = Math.cos(phase * Math.PI * 2);
  const hip = -25 + 1.1 * Math.cos(phase * Math.PI * 4);
  function segment(a, b, r1, r2, fill) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      length = Math.hypot(dx, dy);
    c.save();
    c.translate(...a);
    c.rotate(-Math.atan2(dx, dy));
    path(
      `M${-r1} 0 Q0 ${-r1 * 1.8} ${r1} 0 L${r2} ${length} Q0 ${length + r2} ${-r2} ${length} Z`,
      fill,
    );
    c.restore();
  }
  function leg(t, near) {
    const step = t < 0.5 ? 1 - 4 * t : -Math.cos(2 * Math.PI * (t - 0.5));
    const lift = t < 0.5 ? 0 : Math.sin((t - 0.5) * 2 * Math.PI) * 6;
    const ankle = [step * 12, -4 - lift],
      knee = [ankle[0] * 0.5 + lift * 0.92 + 1, -14 - lift * 0.4];
    const jeans = near ? "#3d5275" : "#273752";
    segment([0, hip], knee, 4.6, 3.2, jeans);
    segment(knee, ankle, 3.25, 2.5, jeans);
    ellipse(...knee, 2.84, 2.35, jeans);
    if (near) {
      mark(
        `M-2 ${hip + 2} L${knee[0] - 1.8} ${knee[1] - 1} l2 1.6 -1.5 .6 L${ankle[0] - 1.2} ${ankle[1] - 1}`,
        "#60799e",
        0.85,
      );
      mark(`M${knee[0] + 2} ${knee[1] + 1} l-2 1`, "#25354e");
    }
    c.save();
    c.translate(...ankle);
    c.rotate(lift * 0.065);
    path(
      "M-3 -1 L2 -1 4 1 7 1.7 Q8.6 2.4 8 4 H-3.4 Z",
      near ? "#fff9e9" : "#d3d9db",
    );
    path("M-3 0 H-1 L.5 2.4 H-3Z", "#8393a9", null);
    mark("M-3 2.9 H8 M2 0 l-1 .9 M3.5 1 l-1 .8", "#52617a", 0.55);
    c.restore();
  }
  function arm(near) {
    const turn = near ? -swing : swing;
    // Each joint inherits its parent transform, so the sleeve, elbow,
    // wrist and hand stay connected throughout the swing.
    const tone = near ? skin : shade;
    c.save();
    c.translate(near ? -4.5 : 5, hip - 15);
    c.rotate(0.14 - turn * 0.52);
    path("M-2.15 4 H2.15 L2.05 10 Q0 13 -2.05 10Z", tone);
    c.save();
    c.translate(0, 9.5);
    c.rotate(-0.32 - 0.17 * turn);
    path(
      "M-2 0 Q-1.8 4 -1.55 7 L-1.8 9 Q-1.6 11.2 .4 11 L1.7 10.5 Q2.6 9 1.6 7 L2 0",
      tone,
    );
    ellipse(0, 0, 1.88, 1.55, tone);
    mark("M1.7 8.2 L.65 9.1 M-.4 10.7 V10", "#b67552", 0.45);
    if (near) {
      path("M-1.9 5.3 H1.9 V7 H-1.9Z", edge, edge, 0.4);
      path("M-1.65 4.8 H.9 V7.4 H-1.65Z", "#354969", edge, 0.5);
      mark("M-1 5.5 h.9", "#a6d5ef", 0.4);
    }
    c.restore();
    path(
      "M-3 6 L-3.2 0 Q-3.4 -4 0 -4 Q3 -4 3.2 0 L3.4 6 Z",
      near ? shirt : "#918f9c",
    );
    path("M-2.6 5 L-2.5 -1 0 -3 -1.2 1 .2 4.9Z", "#a7a6b2", null);
    mark("M-2.7 4.9 H3", "#81818c");
    c.restore();
  }
  leg((phase + 0.5) % 1, false);
  arm(false);
  leg(phase, true);
  c.save();
  c.translate(0, hip);
  path(
    "M-7 0 L-6 -11 Q-8 -17 -3 -19 L2 -20 Q7 -20 8 -15 L8 -8 9 0 Q4 1 -7 0Z",
    shirt,
  );
  path(
    "M-6.5 -.6 L-5 -14 1 -17 -1 -8 3 -5 -2 -5 1 -2 -4 -3 -3 -.4Z",
    "#9294a3",
    null,
  );
  mark("M-6 -1.6 Q1 -.8 8 -1.5 M1 -4 l4 1", "#747988", 0.55);
  path("M2 -13 H7 V-9 L4.5 -8 2 -9Z", "#b3b4be", "#4e505d", 0.6);
  mark("M2 -12 H7 M6 -17 L7 -15", "#ecebea", 0.8);
  path("M-2 -23 H4 V-18 Q.5 -15 -3 -19Z", shade);
  mark("M-3 -18.5 Q1 -14 5 -18", "#6e6d7b", 1);
  // Face, ears, asymmetric smile and swept spikes.
  c.translate(1, -20);
  c.scale(0.86, 0.9);
  c.rotate(0.016 * swing);
  path(
    "M-11 -16 Q-10 -27 1 -26 Q12 -26 12 -15 Q12 -7 8 -4 L4 -.8 Q2.5 .4 .5 -.4 L-6 -5 Q-11 -8 -11 -16Z",
    skin,
  );
  path("M-10 -16 L-6 -18 -6 -11 Q-5 -5 2 -.6 L-6 -5 -10 -10Z", shade, null);
  path("M-8 -13 Q-13 -16 -12 -10 Q-11 -7 -8 -8", skin);
  mark("M-10.7 -11.5 Q-9 -12 -9.4 -10", shade, 0.8);
  path(
    "M-9 -11 L-11 -14 -12 -19 -14 -21 -11 -21 -13 -24 -9 -23 -10 -27 -6 -25 -5 -29 -2 -27 0 -30 3 -27 4 -29 8 -26 8 -28 Q14 -24 12 -14 L10 -19 Q6 -21 -4 -19 L-7 -17 -8 -11Z",
    "#161924",
  );
  path(
    "M-10 -22 L-7 -22 -8 -25 -5 -23 -4 -26 0 -23 -1 -26 4 -23 3 -26 8 -23 Q-1 -25 -10 -20Z",
    "#444756",
    null,
  );
  mark(
    "M-7 -21 l3 -1 M0 -27 l1.5 1.4 M7 -25 l2 2 M-10 -18 l1.2 2",
    "#737582",
    0.65,
  );
  for (const eye of [-2.9, 7]) {
    c.save();
    c.translate(eye, -12.4);
    if (eye > 0) c.scale(0.87, 1);
    mark("M-2.5 -2.3 Q-.7 -3.1 1.9 -2.55", "#393037", 0.7);
    path("M-2.3 .1 Q0 -1.1 2.3 0 Q0 2.6 -2.3 .1Z", "#fff9f0", null);
    ellipse(0.38, 0.26, 1.05, 1.18, edge);
    ellipse(0.7, -0.14, 0.28, 0.28, "white");
    mark("M-2.3 .1 Q-.2 -.88 2.15 -.1", edge, 0.56);
    c.restore();
  }
  mark("M3.1 -10.3 l.65 1.3 -.95 .2", "#ba7555", 0.53);
  mark("M.2 -5.85 Q3.3 -4.2 6 -6.4", "#733e35", 0.7);
  c.restore();
  arm(true);
  c.restore();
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
  lastScale,
  stride = 0,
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
  const range = Math.max(100, hero.height - height + 40);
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
    // Piecewise linear travel keeps each city aligned with its section.
    const start = [140, 240, 480][stage];
    const finish = [240, 480, 654][stage];
    x = Math.round(start - 20 * (1 - intro) + (finish - start) * progress);
  } else {
    const from = [87, 240, 480][stage],
      to = [240, 480, 676][stage];
    x = Math.round(mix(42 + 45 * intro, from + (to - from) * progress));
  }
  if (phone) camera = x - Math.floor(width / 2);
  labels.forEach((label, i) => {
    label.classList.toggle("active", stage === i);
    if (phone) {
      // Slide each name with its landmark, fading near the city limits.
      const delta = 120 + i * 240 - x;
      const shift = reduced.matches ? 0 : (delta * w) / width;
      const opacity = reduced.matches
        ? Number(stage === i)
        : clamp((190 - Math.abs(delta)) / 70);
      label.style.setProperty("--shift", shift + "px");
      label.style.setProperty("--visibility", opacity);
    }
  });
  const scale = 1 + dock * (phone ? 0.26 : 0.18);
  if (lastX === x && lastScale === scale && walk.width === width * detail)
    return;
  if (lastX != null && x !== lastX) {
    facing = x < lastX ? -1 : 1;
    // Measure the stride in character space as the artwork docks.
    stride = (stride + (x - lastX) / scale + 720) % 48;
  }
  lastScale = scale;
  if (walk.width !== width * detail) {
    walk.width = width * detail;
    walk.height = 174 * detail;
  }
  walker(
    walk,
    panorama,
    camera,
    x,
    reduced.matches ? 0 : stride,
    reduced.matches ? 1 : facing,
    scale,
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
