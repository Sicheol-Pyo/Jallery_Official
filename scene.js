function sceneLayer(parent, className) {
  const element = document.createElement("span");
  element.className = className;
  parent.append(element);
  return element;
}

function edgeOpacity(x) {
  const distance = Math.min(x, 100 - x);
  if (distance <= 6) return 1;
  if (distance <= 16) return 1 - (distance - 6) * .027;
  return Math.max(.13, .73 - (distance - 16) * .04);
}

function scatterConfetti(stage, pairs = 14) {
  const backdrop = stage.classList.contains("story-backdrop");
  const colors = ["#f64f43", "#ffbc19", "#0eaf98", "#ff7596", "#528ad9", "#fff3a6"];
  for (const side of [-1, 1]) {
    for (let i = 0; i < pairs; i++) {
      const piece = sceneLayer(stage, "confetti");
      const seed = i * 17 + side * 3 + 6;
      const peak = 4 + (seed * 13 % 35);
      const spread = 4 + (seed * 7 % (backdrop ? 19 : 25));
      const fall = 1.9 + (seed % 11) * .11;
      const rise = .36 + (seed % 6) * .032;
      const duration = rise + fall;
      piece.style.backgroundColor = colors[seed % colors.length];
      piece.style.width = backdrop ? (6 + seed % 8) + "px" : (1.6 + seed % 4 * .48) + "%";
      const path = [];
      const steps = backdrop ? 24 : 36;
      for (let j = 0; j <= steps; j++) {
        const time = j * duration / steps;
        const up = Math.min(1, time / rise);
        const down = Math.max(0, (time - rise) / fall);
        const drift = down * 3 + Math.sin(down * 12 + seed) * 3.5 * down;
        const x = 50 + side * (47 - spread * up * (2 - up) - drift);
        const y = peak + (79 - peak) * (1 - up) ** 2 + (105 - peak) * down ** 1.38;
        const turn = side * (seed * 37 + 550 * time / duration);
        path.push({
          opacity: Math.min(1, (1 - down) * 6) * (backdrop ? edgeOpacity(x) : 1),
          transform: "translate(" + x + "cqw," + y + "cqh) rotate(" + turn + "deg) rotateX(" + (turn * 1.9) + "deg)"
        });
      }
      piece.animate(path, {duration: duration * (backdrop ? 1550 : 1000), delay: seed % 7 * (backdrop ? 36 : 12)});
    }
  }
}

function windowLight(stage) {
  sceneLayer(stage, "sunbeam");
  for (const [i, x] of [57, 85, 44, 69, 93, 51, 76].entries()) {
    const dust = sceneLayer(stage, "sun-dust");
    dust.style.left = x + "%";
    dust.style.top = (11 + i * 13) + "%";
    dust.style.animationDelay = -i * .83 + "s";
  }
}

function addAtmosphere(name, stage, card) {
  if (card && name === "moa") return scatterConfetti(stage);
  if (card && name === "dad") return windowLight(stage);
  if (name === "gaeul" || name === "family") {
    const paths = card ? [91, 10, 69, 99, 23] : [87, 8, 70, 97, 15, 79];
    for (const [i, x] of paths.entries()) {
      const petal = sceneLayer(stage, "petal");
      petal.style.left = x + "%";
      petal.animate(Array.from({length: 9}, (_, j) => ({
        opacity: j === 0 || j === 8 ? 0 : 1,
        top: -5 + j * 14 + "%",
        transform: "translateX(" + (Math.sin(j * 1.8 + i) * 260 - j * 70) + "%) rotate(" + (j * 80) + "deg) rotateX(" + (j * 63) + "deg)"
      })), {duration: (card ? 5600 : 4400) + i * 310, delay: -i * 970, iterations: Infinity});
    }
  }
  const lights = {
    haru: card ? [[3,37],[30,47],[63,46],[98,50],[32,56]] : [],
    dad: [[67,8],[91,6],[62,14],[11,9]],
    moa: [[8,19],[19,42],[76,12],[91,16],[82,48]]
  };
  lights[name]?.forEach(([x,y], i) => {
    const light = sceneLayer(stage, "lamp");
    light.style.left = x + "%";
    light.style.top = y + "%";
    light.animate([
      {opacity:0, transform:"scale(.35)"},
      {opacity:.72, transform:"scale(1)", offset:.35},
      {opacity:0, transform:"scale(.45)"}
    ], {duration: 3200, delay: -i * 710, iterations: Infinity, easing: "ease-in-out"});
  });
}

function storyBackdrop(parent, name) {
  const stage = sceneLayer(parent, "ambience story-backdrop");
  stage.setAttribute("aria-hidden", "true");
  stage.dataset.story = name;
  const pairs = Math.max(8, Math.min(12, Math.round(innerWidth * innerHeight / 88000)));
  if (name === "moa") {
    scatterConfetti(stage, pairs);
    return stage;
  }
  if (name === "dad") sceneLayer(stage, "sunbeam");
  const type = {dad: "sun-dust", haru: "lamp"}[name] || "petal";
  for (let i = 0; i < pairs * 2; i++) {
    const side = i % 2 ? -1 : 1;
    const distance = 2 + (i * 13 % 21);
    const x = side === 1 ? distance : 100 - distance;
    const row = Math.floor(i / 2) + .5 + .33 * Math.sin(i * 7);
    const y = (row * 100 / pairs + (side < 0 ? 31 : 0)) % 100;
    const size = .65 + (i * 13 % 9) / 10;
    const particle = sceneLayer(stage, type);
    particle.style.left = x + "%";
    particle.style.scale = size;
    if (type === "petal") {
      const duration = (name === "family" ? 10500 : 8300) + i * 719 % 3600;
      const path = Array.from({length: 9}, (_, j) => {
        const sway = Math.sin(j * 1.6 + i) * 2.6 + j * .45;
        const tilt = Math.sin(i + j * 1.25) * 54;
        return {
          opacity: j === 0 || j === 8 ? 0 : .85 * edgeOpacity(x + side * sway),
          transform: `translate(${side * sway}cqw, ${j * 14 - 6}cqh) rotate(${i * 37 + j * 61}deg) rotateX(${tilt}deg)`
        };
      });
      particle.animate(path, {duration, delay: -duration * y / 100, iterations: Infinity});
    } else {
      particle.style.setProperty("--strength", edgeOpacity(x));
      particle.style.top = y + "%";
      particle.style.animationDelay = -i * .87 + "s";
    }
  }
  return stage;
}

function sceneFilm(name, picture, thumbnail) {
  if (name === "moa") return "birthday";
  if (name === "dad") return "dance";
  if (name !== "haru") return name;
  if (thumbnail) {
    const width = picture.clientWidth * devicePixelRatio;
    if (width < 256) return "haru-small";
    if (width < 610) return "haru-card";
  }
  return "haru-hd";
}

function animateScene(name, picture, portrait, thumbnail = false) {
  const stage = sceneLayer(picture, "scene");
  stage.setAttribute("aria-hidden", "true");
  const clip = document.createElement("video");
  clip.className = "performance";
  clip.defaultMuted = clip.muted = clip.loop = clip.playsInline = true;
  clip.preload = "none";
  clip.src = "assets/films/" + sceneFilm(name, picture, thumbnail) + ".mp4?v=4";
  clip.addEventListener("playing", () => clip.classList.add("ready"));
  clip.addEventListener("error", () => clip.classList.remove("ready"));
  stage.append(clip);

  if (name === "moa" || name === "dad") {
    stage.classList.add("illustrated");
    addAtmosphere(name, stage, true);
  } else if (!thumbnail) addAtmosphere(name, stage, false);
  const surfaces = [];
  if (!thumbnail && waterRegions[name]) surfaces.push(waterSurface(stage, portrait, name));
  if (name === "tram") {
    const coast = document.querySelector(".seascape");
    surfaces.push(waterSurface(coast, coast.querySelector("img"), "coast"));
  }
  let frame, last, elapsed = 0;
  function update(now) {
    if (last === undefined || now - last >= 32) {
      if (last !== undefined) elapsed += Math.min(now - last, 100);
      for (const surface of surfaces) surface?.draw(elapsed / 1000);
      last = now;
    }
    frame = requestAnimationFrame(update);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = last = undefined;
  }
  return {
    setPlaying(active) {
      if (!active) clip.pause();
      else if (clip.paused) {
        clip.play().catch(error => {
          if (error.name !== "AbortError") clip.classList.remove("ready");
        });
      }
      for (const animation of stage.getAnimations({subtree: true})) {
        if (active) animation.play();
        else animation.pause();
      }
      if (!active) stop();
      else if (surfaces.length && frame === undefined) frame = requestAnimationFrame(update);
    },
    remove() {
      stop();
      clip.pause();
      clip.removeAttribute("src");
      clip.load();
      surfaces.forEach(surface => surface?.canvas.remove());
      stage.remove();
    }
  };
}
