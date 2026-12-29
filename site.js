const header = document.querySelector("header");
const sections = Array.from(document.querySelectorAll("main > section, #contact"));
const navigation = document.querySelectorAll("nav a, .rail a");
const root = document.documentElement;

const layoutObserver = new ResizeObserver(() => {
  root.style.setProperty("--bar", header.offsetHeight + "px");
  root.style.setProperty("--page-width", root.clientWidth + "px");
  root.classList.add("header-measured");
});
layoutObserver.observe(header);
layoutObserver.observe(root);

function requestedSection() {
  return location.hash.slice(1) || new URLSearchParams(location.search).get("mode");
}

function markLocation() {
  const middle = (innerHeight + header.offsetHeight) / 2;
  const current = sections.filter(item => item.getBoundingClientRect().top <= middle).pop() || sections[0];
  const active = current.id;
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
  const topic = Array.from(document.querySelectorAll(".choices a")).find(link => link.dataset.topic === id);
  const target = topic || document.getElementById(id);
  if (!target) return;
  const guide = target.closest("#guide");
  if (topic) {
    selectTour(id);
    target.focus({ preventScroll: true });
  }
  const destination = guide || target.closest("#contact") || target;
  moveToSection(destination);
  markLocation();
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.hash === "#main") return;
  event.preventDefault();
  if (link.matches(".card[aria-haspopup=dialog]")) {
    openStory(link);
    return;
  }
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
  scheduleSlide();
  const second = album.classList.toggle("swapped");
  swap.setAttribute("aria-label", second ? "첫날 사진 크게 보기" : "둘째 날 사진 크게 보기");
});

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero");
const controls = hero.querySelector(".slides");
const pages = controls.querySelector(".pages");
const [back, forward] = controls.querySelectorAll("button");
const heading = hero.querySelector("h1");
const description = hero.querySelector(".copy p");
const cta = hero.querySelector(".primary");
const portrait = album.querySelector(".picture img");
const label = album.querySelector("figcaption");
const slides = [
  ["tram", "모아의 바다 여행", heading.innerHTML, description.innerHTML, "organize", "정리하는 법 보기"],
  ["haru", "하루와 친구들", "뒤섞인 여행 사진을<br><em>하루씩</em> 나눕니다", "첫날 바닷가 사진과 둘째 날 등대 사진을<br>촬영 날짜별로 나눠 정리합니다.", "organize", "날짜별 정리 보기"],
  ["gaeul", "가을이의 봄 소풍", "소풍 사진을<br><em>촬영한 달</em>로 찾습니다", "정확한 날짜를 모를 때는<br>‘5월’만 입력해 사진을 찾을 수 있습니다.", "search", "사진 검색 보기"],
  ["family", "엄마와 아들의 피크닉", "닮은 듯 다른<br><em>아이의 웃음</em>", "연달아 찍은 사진을 모아 놓고<br>두 사람의 표정을 비교합니다.", "similar", "비슷한 사진 비교하기"],
  ["dad", "아빠와 딸의 기념사진", "원본은 그대로,<br><em>사본은 가볍게</em>", "사진의 용량이 클 때는 화질을 선택해<br>용량이 작은 사본을 만듭니다.", "compress", "용량 줄이는 법 보기"],
  ["moa", "모아의 깜짝 선물", "생일 전까진<br><em>우리만의 비밀</em>", "친구에게 사진을 보여 주기 전에<br>선물 사진을 잠가 둘 수 있습니다.", "lock", "사진 잠금 보기"]
];
const originalAlt = portrait.alt;
let current = 0;
let onScreen = false;
let timer;

const slideDuration = 7000;
const picture = portrait.parentElement;
let scene;
function mountScene(name) {
  scene?.remove();
  scene = motion.matches ? null : animateScene(name, picture, portrait);
}

mountScene(hero.dataset.slide);
function scheduleSlide() {
  clearTimeout(timer);
  const visible = onScreen && !document.hidden;
  const running = !motion.matches && visible;
  hero.classList.toggle("live", running);
  scene?.setPlaying(running);
  if (running) timer = setTimeout(() => displaySlide(current + 1), slideDuration);
}

function displaySlide(position) {
  current = (position + slides.length) % slides.length;
  const [name, title, headline, body, topic, action] = slides[current];
  hero.dataset.slide = name;
  album.classList.remove("swapped");
  swap.hidden = current !== 0;
  swap.setAttribute("aria-label", "둘째 날 사진 크게 보기");
  portrait.src = "assets/" + name + ".webp?v=4";
  portrait.alt = current ? title : originalAlt;
  label.textContent = current ? title : "바다 여행 · 첫날";
  heading.innerHTML = headline;
  description.innerHTML = body;
  cta.href = "#" + topic;
  cta.firstChild.textContent = action + " ";
  Array.from(pages.children).forEach((dot, n) => dot.setAttribute("aria-current", String(n === current)));
  if (!motion.matches) {
    for (const item of [album, heading, description, cta]) {
      item.getAnimations().forEach(animation => animation.cancel());
      item.animate([{opacity: .5}, {opacity: 1}],
        {duration: 340, easing: "ease-out"});
    }
  }
  mountScene(name);
  scheduleSlide();
}

slides.forEach((slide, n) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", slide[1]);
  dot.setAttribute("aria-current", String(n === 0));
  dot.onclick = () => displaySlide(n);
  pages.append(dot);
});
controls.hidden = false;
back.onclick = () => displaySlide(current - 1);
forward.onclick = () => displaySlide(current + 1);
cta.addEventListener("pointerenter", () => clearTimeout(timer));
cta.addEventListener("pointerleave", () => scheduleSlide());
motion.addEventListener("change", () => {
  mountScene(hero.dataset.slide);
  scheduleSlide();
});
document.addEventListener("visibilitychange", () => scheduleSlide());
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  scheduleSlide();
}, { threshold: 0 }).observe(album);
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
    if (target === hero) window.scrollTo({top: 0, behavior: "instant"});
    else target.scrollIntoView({behavior: "instant"});
    return;
  }
  const start = scrollY;
  const startTime = performance.now();
  root.style.scrollSnapType = "none";
  function tick(now) {
    const rect = target.getBoundingClientRect();
    const top = header.offsetHeight;
    const adjustment = fromBelow && rect.height > innerHeight - top ? rect.bottom - innerHeight : rect.top - top;
    const end = target === hero && !fromBelow ? 0 :
      Math.max(0, Math.min(scrollY + adjustment, root.scrollHeight - innerHeight));
    const t = Math.abs(end - start) <= 1 ? 1 : Math.min(1, Math.max(0, now - startTime) / 680);
    const eased = t * t * t * (10 + t * (6 * t - 15));
    window.scrollTo({top: start + (end - start) * eased, behavior: "instant"});
    if (t < 1) travel = requestAnimationFrame(tick);
    else stopTravel();
  }
  travel = requestAnimationFrame(tick);
}
window.addEventListener("touchstart", stopTravel, {passive: true});
window.addEventListener("keydown", stopTravel);
motion.addEventListener("change", stopTravel);
window.addEventListener("wheel", event => {
  if (document.querySelector("dialog[open]")) return;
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

const stories = document.querySelector("#stories");
const storyDialog = document.querySelector(".story-dialog");
let pointerCard, activeCard, effects;

function openStory(card) {
  stopTravel();
  pointerCard = null;
  showPhotoStory(card, storyDialog);
  syncStory();
}

storyDialog.addEventListener("click", event => {
  if (event.target === storyDialog || event.target.closest(".story-close")) storyDialog.close();
});
storyDialog.addEventListener("close", syncStory);

function syncStory() {
  const card = document.hidden || storyDialog.open ? null : pointerCard || stories.querySelector(".card:focus-visible");
  if (activeCard !== card || motion.matches) {
    effects?.remove();
    effects = null;
  }
  activeCard = card;
  if (!card) {
    delete stories.dataset.story;
    return;
  }
  const artwork = card.querySelector(".story-art");
  const name = artwork.dataset.story;
  stories.dataset.story = name;
  if (!motion.matches && !effects) {
    effects = sceneLayer(artwork, "ambience");
    effects.setAttribute("aria-hidden", "true");
    addAtmosphere(name, effects, true);
  }
}

for (const card of stories.querySelectorAll(".card")) {
  if (storyDialog.showModal) {
    card.setAttribute("aria-haspopup", "dialog");
    const cue = card.querySelector("small span");
    cue.setAttribute("aria-hidden", "true");
    cue.textContent = "›";
  }
  const image = card.querySelector("img");
  const frame = document.createElement("span");
  frame.className = "story-frame";
  const artwork = sceneLayer(frame, "story-art");
  artwork.dataset.story = image.getAttribute("src").split("/").pop().split(".")[0];
  image.replaceWith(frame);
  artwork.append(image);
  card.addEventListener("pointerenter", event => {
    if (event.pointerType === "touch") return;
    pointerCard = card;
    syncStory();
  });
  function resetHover() {
    if (pointerCard === card) pointerCard = null;
    syncStory();
  }
  card.addEventListener("pointerleave", resetHover);
  card.addEventListener("pointercancel", resetHover);
  card.addEventListener("focus", syncStory);
  card.addEventListener("blur", syncStory);
}
document.addEventListener("visibilitychange", syncStory);
motion.addEventListener("change", syncStory);
