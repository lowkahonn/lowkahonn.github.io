// Interactive postcards, drawn at the same pixel scale as the London skyline.
(() => {
  const dark = "#182039",
    white = "#fff8e1",
    yellow = "#ffc762";
  let ctx, seed;
  const random = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  function rect(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function disc(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      const w = Math.round(Math.sqrt(r * r - i * i));
      rect(x - w, y + i, 2 * w + 1, 1, c);
    }
  }
  function star(x, y, r, c) {
    rect(x - r, y, 2 * r + 1, 1, c);
    rect(x, y - r, 1, 2 * r + 1, c);
  }
  function sky(colors) {
    let grad = ctx.createLinearGradient(0, 0, 0, 105);
    colors.forEach((c, i) => grad.addColorStop(i / (colors.length - 1), c));
    rect(0, 0, 240, 120, grad);
  }
  function stars(count) {
    for (let i = 0; i < count; i++)
      star(random(240), random(65), i % 9 ? 0 : 1, white);
  }
  function hills(y, scale, c) {
    for (let x = 0; x < 240; x++) {
      let h =
        y +
        scale *
          (Math.sin(x / 22) + 0.55 * Math.sin(x / 8) + 0.3 * Math.cos(x / 4)) +
        random(3);
      rect(x, h, 1, 120, c);
    }
  }
  function pines(y, c) {
    for (let x = 0; x < 245; x += 3 + random(5)) {
      let h = 6 + random(18);
      for (let i = 0; i < h; i++) {
        let w = Math.floor(i / 4) + random(2);
        rect(x - w, y - h + i, 2 * w + 1, 1, c);
      }
    }
  }
  function cards(turn, progress) {
    sky(["#75152a", "#ba3036", "#8f1726"]);
    for (let y = -6; y < 140; y += 12)
      for (let x = -6; x < 260; x += 12) {
        for (let i = 0; i < 6; i++)
          rect(x + i, y + i, 12 - i * 2, 1, "#ffffff0a");
      }
    for (let x of [18, 222]) {
      rect(x, 0, 1, 38, yellow);
      rect(x - 1, 39, 3, 15, yellow);
      disc(x, 28, 12, "#f45536");
      disc(x, 28, 9, "#fa7d40");
      disc(x, 28, 6, "#ffac55");
      for (let y of [15, 39]) rect(x - 5, y, 11, 3, "#752032");
    }
    for (let i = 0; i < 35; i++)
      star(random(240), random(120), random(3), yellow);
    seed = 197 + turn;
    const hand = turn ? [] : ["A♠", "7♥", "2♣", "9♦", "K♥"];
    while (hand.length < 5) {
      let card = "A23456789TJQK"[random(13)] + "♥♦♣♠"[random(4)];
      if (!hand.includes(card)) hand.push(card);
    }
    hand.forEach(([rank, suit], i) => {
      ctx.save();
      const t = Math.min(1, Math.max(0, (progress - i * 0.13) / 0.48));
      const remaining = (1 - t) ** 3;
      ctx.translate(120 - 90 * remaining, 157 - 110 * remaining);
      ctx.rotate((i - 2) * 0.27 * (1 - remaining) - 0.3 * remaining);
      const color = "♥♦".includes(suit) ? "#c52939" : dark;
      for (const [x, y, c] of [
        [-21, -138, "#56122b99"],
        [-23, -141, white],
      ]) {
        rect(x + 2, y, 42, 68, c);
        rect(x, y + 2, 46, 64, c);
      }
      ctx.fillStyle = color;
      ctx.textAlign = "left";
      ctx.font = "bold 12px Georgia";
      ctx.fillText(rank === "T" ? "10" : rank, -20, -128);
      ctx.font = "14px Georgia";
      ctx.fillText(suit, -20, -115);
      ctx.textAlign = "center";
      ctx.font = "32px Georgia";
      ctx.fillText(suit, 0, -94);
      ctx.restore();
    });
    return hand.join(", ").replaceAll("T", "10");
  }
  function train(turn, progress) {
    const night = (progress < 0.5 ? turn - 1 : turn) % 2;
    const phase = progress < 0.5 ? progress * 2 : (1 - progress) * 2;
    const offset = progress < 0.5 ? 270 * phase ** 2 : -201 * phase ** 2;
    sky(
      night
        ? ["#132351", "#524d9b", "#ffa676"]
        : ["#51a7df", "#ace7ff", "#fff8d0"],
    );
    if (night) stars(65);
    disc(188, 29, 14, night ? white : "#ffdf67");
    if (night) disc(193, 25, 12, "#373b7a");
    else
      for (let [x, y] of [
        [4, 22],
        [114, 32],
        [202, 47],
      ]) {
        rect(x, y, 32, 3, white);
        rect(x + 6, y - 4, 18, 5, white);
        rect(x + 12, y - 7, 8, 4, white);
      }
    hills(56, 6, night ? "#373879" : "#87bcd4");
    for (let x = 0; x < 240; x += 10) {
      let y = 43 + random(24);
      rect(x, y, 9, 42, night ? "#262850" : "#5589b3");
      for (let j = y + 2; j < 74; j += 4)
        rect(x + 2, j, random(6), 2, night ? yellow : "#a8e1ed");
    }
    for (let x of [60, 84]) {
      rect(x, 7, 1, 22, white);
      for (let i = 0; i < 30; i++) {
        let w = Math.min(8, 1 + Math.floor(i / 3));
        rect(x - w, 17 + i * 2, w * 2, 2, night ? "#5e67a2" : "#6298bd");
        rect(x - w, 17 + i * 2, w + 2, 1, night ? "#ffd992" : white);
      }
    }
    rect(67, 50, 11, 3, white);
    rect(0, 91, 240, 6, dark);
    for (let x = 0; x < 240; x += 6) rect(x, 93, 3, 1, "#8c94a6");
    rect(0, 97, 240, 23, "#465072");
    for (let x = 0; x < 240; x += 44) rect(x, 101, 36, 22, dark);
    ctx.save();
    ctx.translate(Math.round(offset), 0);
    for (let x of [-28, 44, 116]) {
      rect(x, 68, 70, 22, white);
      rect(x + 6, 66, 55, 2, dark);
      rect(x, 72, 70, 10, dark);
      rect(x, 83, 70, 3, "#ec4736");
      rect(x, 86, 70, 2, "#3266bd");
      for (let i = 0; i < 7; i++)
        rect(x + 3 + i * 9, 73, 7, 7, night ? yellow : "#76bddc");
      for (let d of [11, 54]) rect(x + d, 89, 9, 2, dark);
    }
    for (let j = 0; j < 21; j++)
      rect(185, 69 + j, Math.min(12, j), 1, j < 13 ? dark : white);
    rect(192, 83, 5, 2, yellow);
    ctx.restore();
    // Fade through twilight as the outgoing train clears the frame.
    if (phase > 0.55)
      rect(0, 0, 240, 120, "rgba(38,35,78," + (phase - 0.55) / 0.45 + ")");
    return night ? "Kuala Lumpur at night" : "Kuala Lumpur by day";
  }
  // Keep the same left-to-right ordering during each manoeuvre.
  const formations = [
    [
      [48, 63],
      [84, 43],
      [120, 23],
      [156, 43],
      [192, 63],
    ],
    [
      [48, 43],
      [97, 22],
      [120, 68],
      [143, 22],
      [192, 43],
    ],
    [
      [44, 44],
      [82, 44],
      [120, 44],
      [158, 44],
      [196, 44],
    ],
  ];
  let positions = formations[0];
  function swarm(turn) {
    sky(["#174a69", "#4ba8aa", "#ffe5a9"]);
    disc(195, 30, 14, "#ffedb0");
    hills(76, 9, "#73b6aa");
    hills(84, 8, "#36858b");
    hills(98, 9, "#1f626c");
    pines(112, "#174656");
    rect(0, 112, 240, 8, "#174656");
    for (let x of [9, 220])
      for (let y of [9, 110]) {
        rect(x, y, 11, 1, white);
        rect(x === 9 ? x : x + 10, y, 1, y === 9 ? 10 : -10, white);
      }
    const points = positions;
    ctx.strokeStyle = "#bffff8";
    ctx.setLineDash([2, 3]);
    for (const [x, y] of points) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    for (const [x, y] of points) {
      rect(x - 12, y, 25, 3, dark);
      rect(x - 6, y - 3, 13, 8, dark);
      rect(x - 5, y - 3, 11, 4, white);
      for (let d of [-11, 11]) {
        rect(x + d - 1, y - 4, 3, 5, dark);
        rect(x + d - 6, y - 5, 13, 1, white);
        rect(x + d - 3, y - 4, 7, 1, "#94e4e9");
      }
      rect(x - 2, y + 2, 5, 4, dark);
      rect(x - 1, y + 3, 3, 2, "#48fff7");
      rect(x - 12, y + 1, 3, 1, "#ff6550");
    }
    return ["V formation", "Pentagon formation", "Line formation"][turn % 3];
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  for (const [id, draw, duration] of [
    ["ngau", cards, 960],
    ["train", train, 1550],
    ["swarm", swarm, 850],
  ]) {
    const scene = document.getElementById(id),
      button = scene.querySelector("button"),
      canvas = scene.querySelector("canvas");
    let turn = 0,
      animation;
    function render(progress) {
      ctx = canvas.getContext("2d");
      seed = 197;
      const label = draw(turn, progress);
      if (progress === 1) scene.querySelector("output").textContent = label;
    }
    render(1);
    button.hidden = false;
    button.addEventListener("click", () => {
      cancelAnimationFrame(animation);
      turn++;
      if (id === "train")
        button.textContent = turn % 2 ? "Day ride" : "Night ride";
      const start = performance.now(),
        origin = positions,
        target = formations[turn % formations.length];
      function tick(now) {
        const t = reduced.matches
          ? 1
          : Math.max(0, Math.min(1, (now - start) / duration));
        if (id === "swarm") {
          const ease = t * t * (3 - 2 * t);
          positions = origin.map(([x, y], i) => [
            x + (target[i][0] - x) * ease,
            y + (target[i][1] - y) * ease - 6 * Math.sin(Math.PI * t),
          ]);
        }
        render(t);
        if (t < 1) animation = requestAnimationFrame(tick);
      }
      tick(start);
    });
  }
})();
