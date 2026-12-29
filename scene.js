const scenePoses = {
  tram: [
    ["passenger", "30% 82%", [0, -1.3, .5, -1, 0], [0, -.9, 0, -.7, 0]]
  ],
  haru: [
    ["friends", "50% 88%", [0, 1.35, -.9, .6, 0], [0, -1, -.2, -1.2, 0]]
  ],
  gaeul: [
    ["student", "37% 92%", [0, -1.8, .6, -1.2, 0], [0, -.7, 0, -.6, 0]]
  ],
  family: [
    ["picnic", "49% 90%", [0, 1.4, -.8, 1, 0], [0, -1.1, 0, -.8, 0]]
  ],
  dad: [
    ["father", "27% 86%", [0, 1.7, -.4, 1.3, 0], [0, .9, 0, .6, 0]],
    ["daughter", "70% 88%", [0, -1.6, .7, -1.1, 0], [0, -1.9, 0, -1.5, 0]]
  ],
  moa: [
    ["birthday", "52% 93%", [0, -1.1, .5, -1.1, 0], [0, -.4, 0, -.5, 0]],
    ["present", "55% 100%", [0, 1, -.4, .8, 0], [0, -1.8, 0, -1.5, 0]]
  ]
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
  const timing = {duration, fill: "both"};
  const soften = "cubic-bezier(.42,0,.42,1)";
  const copy = parent => {
    const image = portrait.cloneNode();
    image.alt = "";
    parent.append(image);
  };
  if (name === "tram") {
    const coast = sceneLayer(stage, "coast");
    copy(coast);
    coast.firstChild.animate([{transform:"translateX(3%)"}, {transform:"translateX(0)"}], timing);
  }

  let actors = stage;
  for (const [role, pivot, turns, lifts] of scenePoses[name]) {
    const part = sceneLayer(actors, "pose " + role);
    copy(part);
    if (role === "birthday") actors = part;
    part.style.transformOrigin = pivot;
    part.animate(turns.map((turn, i) => ({
      transform: "translateY(" + lifts[i] + "%) rotate(" + turn + "deg)",
      easing: soften
    })), timing);
    if (role === "passenger") part.append(picture.querySelector(".blink").cloneNode());
    if (expressions && role !== "present") {
      const layer = sceneLayer(part, "expressions");
      for (const [person, x, y, intervals] of expressions) {
        if (name === "dad" && (person === "daughter") !== (role === "daughter")) continue;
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
  }
  const outdoor = name === "gaeul" || name === "family";
  const sea = name === "tram" || name === "haru";
  const lights = {
    tram: [[61,54],[88,62],[72,57],[93,49],[82,73]],
    haru: [[5,35],[34,55],[3,24],[93,16],[9,42]],
    dad: [[67,8],[91,6],[62,14],[11,9]],
    moa: [[14,50],[25,9],[70,7],[81,8],[92,55]]
  };
  if (outdoor) {
    for (const [i, x] of [87, 8, 70, 97, 15, 79].entries()) {
      const petal = sceneLayer(stage, "petal");
      const period = 4400 + i * 310;
      petal.style.left = x + "%";
      petal.animate(Array.from({length: 9}, (_, j) => ({
        opacity: j === 0 || j === 8 ? 0 : 1,
        top: -5 + j * 14 + "%",
        transform: "translateX(" + (Math.sin(j * 1.8 + i) * 260 - j * 70) + "%) rotate(" + (j * 80) + "deg) rotateX(" + (j * 63) + "deg)"
      })), {duration: period, delay: -i * 970, iterations: (duration + i * 970) / period});
    }
  } else {
    lights[name].forEach(([x,y], i) => {
      const light = sceneLayer(stage, sea ? "spark" : "lamp");
      const period = sea ? 1850 : 3200;
      light.style.left = x + "%";
      light.style.top = y + "%";
      light.animate([
        {opacity:0, transform:"scale(.35)"},
        {opacity:sea ? .95 : .72, transform:"scale(1)", offset:.35},
        {opacity:0, transform:"scale(.45)"}
      ], {duration: period, delay: -i * 710, iterations: (duration + i * 710) / period, easing: "ease-in-out"});
    });
  }
  return stage;
}
