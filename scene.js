function sceneLayer(parent, className) {
  const element = document.createElement("span");
  element.className = className;
  parent.append(element);
  return element;
}

function addAtmosphere(name, stage, card) {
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

function animateScene(name, picture, portrait) {
  const stage = sceneLayer(picture, "scene");
  stage.setAttribute("aria-hidden", "true");
  const clip = document.createElement("video");
  clip.className = "performance";
  clip.defaultMuted = clip.muted = clip.loop = clip.playsInline = true;
  clip.preload = "none";
  clip.src = "assets/films/" + name + ".mp4?v=4";
  clip.addEventListener("playing", () => clip.classList.add("ready"));
  clip.addEventListener("error", () => clip.classList.remove("ready"));
  stage.append(clip);

  addAtmosphere(name, stage, false);
  const surfaces = [];
  if (waterRegions[name]) surfaces.push(waterSurface(stage, portrait, name));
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
