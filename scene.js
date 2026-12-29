const poses = {
  tram: ["29% 84%", -1.35, .85],
  haru: ["50% 92%", 1.4, .9],
  gaeul: ["36% 91%", -1.85, .8],
  family: ["47% 90%", 1.45, 1.1],
  dad: ["49% 88%", -1.25, 1.25],
  moa: ["53% 95%", 1.3, 1.6]
};

function sceneLayer(parent, className) {
  const element = document.createElement("span");
  element.className = className;
  parent.append(element);
  return element;
}

function animateScene(name, picture, portrait, expressions, duration) {
  const stage = sceneLayer(picture, "scene");
  stage.setAttribute("aria-hidden", "true");
  const timing = {duration, iterations: Infinity};
  const [pivot, turn, lift] = poses[name];
  const group = sceneLayer(stage, "pose");
  const image = portrait.cloneNode();
  image.alt = "";
  group.append(image);
  group.style.transformOrigin = pivot;
  group.animate([0, 1, -.45, .7, 0].map((lean, i) => ({
    transform: "translateY(" + [0, -lift, 0, -lift * .8, 0][i] + "%) rotate(" + turn * lean + "deg)",
    easing: "cubic-bezier(.42,0,.45,1)"
  })), timing);

  if (name === "tram") group.append(picture.querySelector(".blink").cloneNode());
  if (expressions) {
    const layer = sceneLayer(group, "expressions");
    for (const [person, x, y, intervals] of expressions) {
      const face = new Image();
      face.alt = "";
      face.style.left = x / 585 * 100 + "%";
      face.style.top = y / 437 * 100 + "%";
      face.onload = () => { face.style.width = face.naturalWidth / 585 * 100 + "%"; };
      face.src = "assets/expressions/" + person + ".webp";
      layer.append(face);
      const frames = [];
      for (const [start, end] of intervals) {
        if (start > 0) frames.push({offset: (start - 45) / duration, opacity: 0});
        frames.push({offset: start / duration, opacity: 1}, {offset: end / duration, opacity: 1});
        if (end < duration) frames.push({offset: (end + 45) / duration, opacity: 0});
      }
      face.animate(frames, timing);
    }
  }

  if (name === "gaeul" || name === "family") {
    for (const [i, x] of [87, 8, 70, 97, 15, 79].entries()) {
      const petal = sceneLayer(stage, "petal");
      petal.style.left = x + "%";
      petal.animate(Array.from({length: 9}, (_, j) => ({
        opacity: j === 0 || j === 8 ? 0 : 1,
        top: -5 + j * 14 + "%",
        transform: "translateX(" + (Math.sin(j * 1.8 + i) * 260 - j * 70) + "%) rotate(" + (j * 80) + "deg) rotateX(" + (j * 63) + "deg)"
      })), {duration: 4400 + i * 310, delay: -i * 970, iterations: Infinity});
    }
  }
  const lights = {
    dad: [[67,8],[91,6],[62,14],[11,9]],
    moa: [[14,50],[25,9],[70,7],[81,8],[92,55]]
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
      for (const animation of stage.getAnimations({subtree: true})) {
        if (active) animation.play();
        else animation.pause();
      }
      if (!active) stop();
      else if (surfaces.length && frame === undefined) frame = requestAnimationFrame(update);
    },
    remove() {
      stop();
      surfaces.forEach(surface => surface?.canvas.remove());
      stage.remove();
    }
  };
}
