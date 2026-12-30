const waterRegions = {
  tram: {
    height: 390, horizon: 174, left: 294, right: 585, bottom: 380,
    breaks: [[370, 250, 64, 12, 1.1], [454, 298, 92, 18, 0], [486, 340, 83, 14, 2.3]],
    outline: "M294 197 L417 193 442 179 491 179 491 199 526 199 526 177 585 177 585 377 484 345 452 304 478 301 400 270 363 250 337 247 323 214 294 213Z"
  },
  coast: {
    height: 437, horizon: 221, left: 0, right: 385, bottom: 437,
    breaks: [[238, 323, -92, -5, 1.2], [287, 342, -113, 14, 0], [367, 351, -82, 14, 2.1]],
    outline: "M0 225 H105 L92 262 95 272 145 272 141 258 131 226 181 226 184 232 365 235 349 261 303 285 291 278 265 287 249 315 230 328 207 324 193 334 230 336 297 340 380 352 366 382 330 364 299 384 259 403 201 384 164 399 121 437 H0Z"
  },
  haru: {
    height: 437, horizon: 133, left: 0, right: 585, bottom: 294,
    outline: "M0 137 H30 V176 H0Z M161 137 H202 L215 174 253 207 247 220 193 250 176 287 166 254 119 220 154 177Z M354 139 H392 L389 185 409 219 446 233 417 253 400 289 380 251 327 221 325 204 351 183Z"
  },
  gaeul: {
    height: 437, horizon: 231, left: 326, right: 585, bottom: 350,
    outline: "M354 240 H585 V319 L513 332 471 343 387 332Z"
  }
};

function waterSurface(parent, image, name) {
  const {height, horizon, left, right, bottom, outline, breaks = []} = waterRegions[name];
  const canvas = document.createElement("canvas");
  canvas.className = "water";
  canvas.width = 585;
  canvas.height = height;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  parent.append(canvas);
  ctx.clip(new Path2D(outline));
  const width = right - left;
  const depth = bottom - horizon;
  const sunset = name === "coast";
  const swell = breaks.length ? 1 : .4;
  const rows = Array.from({length: depth}, (_, i) => {
    const distance = i / depth;
    return {
      y: horizon + i, amplitude: swell * distance * (2.6 + 3.4 * distance),
      phase: 27 * Math.log(1 + distance * 3.6)
    };
  });
  const ripples = Array.from({length: Math.ceil(width * depth / 170)}, (_, i) => ({
    x: left + width * ((i * .618034) % 1),
    seed: (i * .754878) % 1, phase: i * 4.37, speed: .065 + .026 * Math.sin(i * 13)
  }));

  function drawSurf(t) {
    ctx.fillStyle = "#f6ffff";
    for (const [x, y, length, slope, delay] of breaks) {
      const phase = (t + delay) % 3.8 / 3.8;
      const foam = Math.sin(Math.PI * phase);
      for (let i = 0; i < 160; i++) {
        const u = (i * .618034) % 1;
        const advance = (1 - phase) ** 2 * 26;
        const scatter = (1 + Math.cos(i * 31)) * (1.4 + 5 * phase);
        const crest = Math.sin(u * 12 + t) * 1.7 + Math.sin(u * 39 - t) * .85;
        const px = x + length * u + Math.sign(length) * advance;
        const py = y + slope * u + crest + scatter - advance * .35;
        ctx.globalAlpha = foam * Math.sin(u * Math.PI) * (.45 + .25 * Math.sin(i * 7 + t * 4));
        ctx.beginPath();
        ctx.ellipse(px, py, 1 + 2.4 * foam, .55 + .8 * foam, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  let texture;
  function draw(t) {
    if (!image.complete || !image.naturalWidth) return;
    if (!texture) {
      texture = document.createElement("canvas");
      texture.width = 585;
      texture.height = height;
      texture.getContext("2d").drawImage(image, 0, 0, 585, height);
    }
    for (const row of rows) {
      const a = row.phase - 2.6 * t;
      const b = row.phase * 1.63 - 3.3 * t;
      const dy = row.amplitude * (.68 * Math.sin(a) + .32 * Math.sin(b));
      const dx = row.amplitude * (.72 * Math.cos(a) + .47 * Math.cos(b));
      const y = Math.max(0, Math.min(height - 1, row.y + dy));
      ctx.drawImage(texture, left, y, width, 1, left - 7 + dx, row.y, width + 14, 1);
    }
    ctx.lineCap = "round";
    for (const ripple of ripples) {
      const p = (ripple.seed + t * ripple.speed * swell) % 1;
      const d = p * (.36 + .64 * p);
      const a = ripple.phase + t * 2.5;
      const x = ripple.x + d * 8 * Math.cos(a * .61);
      const y = horizon + d * depth + d * 2.4 * Math.sin(a);
      const length = (3 + d * 25) * (1 + .52 * Math.cos(a)) * swell;
      const light = sunset && Math.abs(x - 105) < 24 + 50 * d;
      const shimmer = Math.pow(.5 + .5 * Math.sin(a + Math.sin(t + x)), 3);
      const fade = Math.min(1, p * 8, (1 - p) * 8);
      const bow = Math.sin(a * .75) * d * 3;
      ctx.lineWidth = .5 + d * 1.6;
      const crest = new Path2D();
      crest.moveTo(x, y);
      crest.quadraticCurveTo(x + length * .5, y + bow, x + length, y + d * Math.sin(a));
      ctx.globalAlpha = fade * (.12 + shimmer * .22);
      ctx.strokeStyle = "#063e58";
      ctx.stroke(crest);
      ctx.translate(0, -.6 - d * 1.8);
      ctx.globalAlpha = fade * (.08 + shimmer * (light ? .91 : .68));
      ctx.strokeStyle = light ? "#ffe9ae" : "#f1ffff";
      ctx.stroke(crest);
      ctx.resetTransform();
    }
    drawSurf(t);
    ctx.globalAlpha = 1;
  }
  return {canvas, draw};
}
