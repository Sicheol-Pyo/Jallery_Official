const header = document.querySelector("header");
const sections = Array.from(document.querySelectorAll("main > section, #contact"));
const navigation = document.querySelectorAll("nav a, .rail a");
const root = document.documentElement;

new ResizeObserver(() => {
  root.style.setProperty("--bar", header.offsetHeight + "px");
}).observe(header);

function requestedSection() {
  return location.hash.slice(1) || new URLSearchParams(location.search).get("mode");
}

function markLocation() {
  const middle = (innerHeight + header.offsetHeight) / 2;
  const current = sections.filter(item => item.getBoundingClientRect().top <= middle).pop() || sections[0];
  const contact = current.id === "contact";
  const active = contact ? (requestedSection() === "support" ? "support" : "updates") : current.id;
  if (root.dataset.section === active) return;
  root.dataset.section = active;
  for (const link of navigation) {
    const selected = link.hash === "#" + active;
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function followLink() {
  const id = requestedSection();
  if (!id) return;
  const topic = Array.from(document.querySelectorAll("[data-topic]")).find(link => link.dataset.topic === id);
  const target = topic || document.getElementById(id);
  if (!target) return;
  const guide = target.closest("#guide");
  if (topic) {
    selectTour(id);
    target.focus({ preventScroll: true });
  }
  const destination = guide || target.closest("#contact") || target;
  if (target.closest("#contact")) root.dataset.section = "";
  moveToSection(destination);
  markLocation();
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.hash === "#main") return;
  event.preventDefault();
  if (link.hash !== location.hash) history.pushState(null, "", link.hash);
  followLink();
});
window.addEventListener("hashchange", followLink);
window.addEventListener("scroll", markLocation, { passive: true });
window.addEventListener("resize", markLocation);
markLocation();
window.addEventListener("load", followLink, { once: true });

const album = document.querySelector(".album");
const swap = album.querySelector(".swap");
swap.hidden = false;
swap.addEventListener("click", () => {
  pauseSlides();
  const second = album.classList.toggle("swapped");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const photo of album.querySelectorAll("figure")) {
      const direction = photo.classList.contains("print") ? -1 : 1;
      photo.animate(
        [{ translate: "0 0" }, { translate: `${direction * 15}% ${direction * -12}%` }, { translate: "0 0" }],
        { duration: 520, easing: "ease-in-out" },
      );
    }
  }
  swap.setAttribute("aria-label", second ? "첫날 사진 크게 보기" : "둘째 날 사진 크게 보기");
});

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero");
const controls = hero.querySelector(".slides");
const pages = controls.querySelector(".pages");
const [back, forward, auto] = controls.querySelectorAll("button");
const heading = hero.querySelector("h1");
const description = hero.querySelector(".copy p");
const cta = hero.querySelector(".primary");
const portrait = album.querySelector(".picture img");
const label = album.querySelector("figcaption");
const slides = [
  ["tram", "모아의 바다 여행", heading.innerHTML, description.innerHTML, "organize", "정리하는 법 보기"],
  ["haru", "하루와 친구들", "첫날 찍은 사진만<br><em>따로 모아</em> 볼까요?", "친구들한테 보낼 여행 사진,<br>찍은 날짜별로 나눠 보세요.", "organize", "날짜별 정리 보기"],
  ["gaeul", "가을이의 봄 소풍", "소풍 간 날이<br><em>5월 며칠</em>이었지?", "날짜가 기억나지 않아도 괜찮아요.<br>5월에 찍은 사진부터 찾아보세요.", "search", "사진 검색 보기"],
  ["family", "엄마와 아들의 피크닉", "닮은 듯 다른<br><em>아이의 웃음</em>", "눈을 꼭 감고 웃는 사진도, 활짝 웃는 사진도<br>나란히 놓고 천천히 골라요.", "similar", "비슷한 사진 비교하기"],
  ["dad", "아빠와 딸의 저녁", "할머니한테도<br><em>보내 줄래?</em>", "사진이 너무 크면 작은 사본을 만들어요.<br>원본은 그대로 남겨 둘 수 있어요.", "compress", "용량 줄이는 법 보기"],
  ["moa", "모아의 깜짝 선물", "생일 전까진<br><em>우리만의 비밀</em>", "친구에게 사진을 보여 주기 전에<br>선물 사진부터 잠가 두세요.", "lock", "사진 잠금 보기"]
];
const originalAlt = portrait.alt;
let current = 0;
let paused = motion.matches;
let onScreen = false;
let timer;

const expressions = {
  haru: [
    ["friend-left", 79, 100, [[950, 1150], [4450, 4930]]],
    ["haru", 223, 120, [[1810, 2010], [4580, 5140]]],
    ["friend-right", 389, 137, [[2820, 3040], [4770, 5350]]]
  ],
  gaeul: [["gaeul", 145, 95, [[1330, 1520], [4110, 4780]]]],
  family: [
    ["mother", 171, 126, [[2140, 2330], [4950, 5600]]],
    ["son", 300, 158, [[720, 3190], [3930, 4750]]]
  ],
  dad: [
    ["dad", 178, 105, [[1340, 1530], [3990, 4700]]],
    ["daughter", 324, 159, [[620, 2370], [3100, 3720], [5030, 6330]]]
  ],
  moa: [["moa", 319, 83, [[0, 1660], [2180, 4760], [5400, 7000]]]]
};
const slideDuration = 7000;
const picture = portrait.parentElement;
const faces = new Map();

function prepareFaces() {
  for (const [scene, people] of Object.entries(expressions)) {
    const layer = document.createElement("span");
    layer.className = "expressions";
    layer.setAttribute("aria-hidden", "true");
    for (const [person, x, y, intervals] of people) {
      const face = new Image();
      face.alt = "";
      face.style.left = x / 585 * 100 + "%";
      face.style.top = y / 437 * 100 + "%";
      face.onload = () => { face.style.width = face.naturalWidth / 585 * 100 + "%"; };
      face.src = "assets/expressions/" + person + ".webp";
      const frames = [];
      for (const [start, end] of intervals) {
        if (start > 0) frames.push({ offset: (start - 45) / slideDuration, opacity: 0 });
        frames.push({ offset: start / slideDuration, opacity: 1 });
        frames.push({ offset: end / slideDuration, opacity: 1 });
        if (end < slideDuration) frames.push({ offset: (end + 45) / slideDuration, opacity: 0 });
      }
      const animation = face.animate(frames, {duration: slideDuration, fill: "both"});
      animation.pause();
      layer.append(face);
    }
    faces.set(scene, layer);
  }
}

function mountExpressions(name) {
  picture.querySelector(".expressions")?.remove();
  const layer = faces.get(name);
  if (!layer || motion.matches) return;
  picture.append(layer);
  for (const animation of layer.getAnimations({subtree: true})) {
    animation.currentTime = 0;
  }
}

prepareFaces();

function scheduleSlide(manual = false) {
  clearTimeout(timer);
  const running = !paused && onScreen && !document.hidden;
  hero.classList.toggle("live", running);
  const animate = (running || manual) && !motion.matches && !document.hidden;
  hero.classList.toggle("preview-once", manual && animate);
  if (animate && !picture.querySelector(".expressions")) mountExpressions(hero.dataset.slide);
  const layer = picture.querySelector(".expressions");
  if (layer) {
    for (const animation of layer.getAnimations({subtree: true})) {
      if (animate) animation.play();
      else animation.pause();
    }
  }
  auto.textContent = paused ? "▶" : "Ⅱ";
  auto.setAttribute("aria-label", paused ? "자동 재생 시작" : "자동 재생 일시정지");
  if (running) timer = setTimeout(() => displaySlide(current + 1), slideDuration);
}

function pauseSlides() {
  paused = true;
  scheduleSlide();
}

function displaySlide(position, manual = false) {
  const direction = position < current ? -1 : 1;
  current = (position + slides.length) % slides.length;
  const [name, title, headline, body, topic, action] = slides[current];
  hero.dataset.slide = name;
  album.classList.remove("swapped");
  swap.hidden = current !== 0;
  swap.setAttribute("aria-label", "둘째 날 사진 크게 보기");
  portrait.src = "assets/" + name + ".webp";
  portrait.alt = current ? title : originalAlt;
  label.textContent = current ? title : "바다 여행 · 첫날";
  heading.innerHTML = headline;
  description.innerHTML = body;
  cta.href = "#" + topic;
  cta.firstChild.textContent = action + " ";
  Array.from(pages.children).forEach((dot, n) => dot.setAttribute("aria-current", String(n === current)));
  if (!motion.matches) {
    for (const item of [album, hero.querySelector(".copy")]) {
      item.getAnimations().forEach(animation => animation.cancel());
      item.animate([{opacity: .15, translate: direction * 45 + "px 0"}, {opacity: 1, translate: "0 0"}],
        {duration: 650, easing: "cubic-bezier(.2,.75,.22,1)"});
    }
  }
  mountExpressions(name);
  scheduleSlide(manual);
}

slides.forEach((slide, n) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", slide[1]);
  dot.setAttribute("aria-current", String(n === 0));
  dot.onclick = () => { pauseSlides(); displaySlide(n, true); };
  pages.append(dot);
});
controls.hidden = false;
back.onclick = () => { pauseSlides(); displaySlide(current - 1, true); };
forward.onclick = () => { pauseSlides(); displaySlide(current + 1, true); };
auto.onclick = () => { paused = !paused; scheduleSlide(); };
hero.addEventListener("focusin", event => {
  if (event.target !== auto && event.target.matches(":focus-visible")) pauseSlides();
});
cta.addEventListener("pointerenter", () => clearTimeout(timer));
cta.addEventListener("pointerleave", () => scheduleSlide());
motion.addEventListener("change", () => {
  pauseSlides();
  picture.querySelector(".expressions")?.remove();
});
document.addEventListener("visibilitychange", () => scheduleSlide());
new IntersectionObserver(([entry]) => {
  onScreen = entry.intersectionRatio >= .4;
  scheduleSlide();
}, { threshold: .4 }).observe(album);
scheduleSlide();

let travel;
function stopTravel() {
  cancelAnimationFrame(travel);
  travel = null;
  root.style.removeProperty("scroll-snap-type");
}

function moveToSection(target, fromBelow = false) {
  stopTravel();
  if (motion.matches || innerHeight < 560) {
    target.scrollIntoView({behavior: "instant"});
    return;
  }
  const start = scrollY;
  const startTime = performance.now();
  root.style.scrollSnapType = "none";
  function tick(now) {
    const rect = target.getBoundingClientRect();
    const top = header.offsetHeight;
    const adjustment = fromBelow && rect.height > innerHeight - top ? rect.bottom - innerHeight : rect.top - top;
    const end = Math.max(0, Math.min(scrollY + adjustment, root.scrollHeight - innerHeight));
    const t = Math.min(1, Math.max(0, now - startTime) / 680);
    const eased = t * t * t * (10 + t * (6 * t - 15));
    window.scrollTo({top: start + (end - start) * eased, behavior: "instant"});
    if (t < 1 && Math.abs(end - start) > 1) travel = requestAnimationFrame(tick);
    else stopTravel();
  }
  travel = requestAnimationFrame(tick);
}
window.addEventListener("touchstart", stopTravel, {passive: true});
window.addEventListener("keydown", stopTravel);
motion.addEventListener("change", stopTravel);
window.addEventListener("wheel", event => {
  if (motion.matches || event.ctrlKey || event.shiftKey || event.deltaX || !event.cancelable ||
      innerHeight < 560 || (event.deltaMode === 0 && Math.abs(event.deltaY) < 80)) {
    if (travel) stopTravel();
    return;
  }
  if (travel) {
    event.preventDefault();
    return;
  }
  const direction = Math.sign(event.deltaY);
  const top = header.offsetHeight;
  const index = sections.findIndex(section => {
    const box = section.getBoundingClientRect();
    return direction > 0 ? Math.abs(box.bottom - innerHeight) < 6 : Math.abs(box.top - top) < 6;
  });
  const target = sections[index + direction];
  if (index < 0 || !target || !direction) return;
  event.preventDefault();
  moveToSection(target, direction < 0);
}, {passive: false});
