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
  syncStory();
  for (const link of navigation) {
    const selected = link.hash === "#" + active;
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function followLink() {
  const id = requestedSection();
  if (storyDialog.open) storyDialog.close();
  if (!id) return;
  const artwork = Array.from(document.querySelectorAll(".story-art")).find(item => id === "story-" + item.dataset.story);
  if (artwork) {
    stories.scrollIntoView();
    openStory(artwork.closest(".card"));
    return;
  }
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
  if (link.closest(".choices")) {
    selectTour(link.dataset.topic);
    return;
  }
  followLink();
});
window.addEventListener("hashchange", followLink);
window.addEventListener("scroll", markLocation, { passive: true });
window.addEventListener("resize", markLocation);
window.addEventListener("load", followLink, { once: true });

const album = document.querySelector(".album");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero");
const controls = hero.querySelector(".slides");
const pages = controls.querySelector(".pages");
const [back, forward] = controls.querySelectorAll("button");
const heading = hero.querySelector("h2");
const description = hero.querySelector(".copy p");
const cta = hero.querySelector(".primary");
const portrait = album.querySelector(".picture img");
const label = album.querySelector("figcaption");
const slides = [
  ["haru", "하루와 친구들의 추억", "자주 보고 싶은<br><em>소중한 추억</em>", "사진 아래 별표 버튼을 누르면<br>즐겨찾기에서 쉽게 찾을 수 있습니다.", "favorite", "즐겨찾기 사용법 보기"],
  ["moa", "모아의 비밀 선물", "생일 전까지<br><em>나만 가지고 싶은 비밀</em>", "사진 아래 자물쇠 버튼을 눌러<br>Jallery에서 사진 대신 대체 화면이 보입니다.", "lock", "사진 잠금 보기"],
  ["gaeul", "가을이의 봄 소풍", "행복했던 그날,<br><em>다시 만나다</em>", "정확한 날짜를 모를 때<br>'5월'만 입력해 사진을 찾을 수 있습니다.", "search", "사진 검색 보기"],
  ["family", "아름다운 그 순간", "다른 듯 닮은<br><em>우리의 사진</em>", "‘유사한 사진 찾기’ 기능으로<br>비슷한 여러 사진을 비교하고 관리합니다.", "similar", "유사한 사진 찾기 보기"],
  ["dad", "아빠의 스마트폰은 너로 가득해", "나의 삶은 어느덧<br><em>너로 가득해</em>", "‘사진 용량 줄이기’에서 압축 화질을 선택하고<br>예상 용량을 확인한 뒤 압축합니다.", "compress", "사진 용량 줄이기 보기"]
];
let current = 0;
let onScreen = false;
let timer;

for (const slide of slides) {
  for (const field of [1, 2, 3, 5]) slide[field] = t(slide[field]);
}
const slideDuration = 10000;
const picture = portrait.parentElement;
let scene;
function mountScene(name) {
  scene?.remove();
  scene = null;
  if (!onScreen || document.hidden || motion.matches) return;
  if (name === "moa" || name === "dad") {
    const layer = sceneLayer(picture, "scene");
    addAtmosphere(name, layer, true);
    scene = {
      remove: () => layer.remove(),
      setPlaying(active) {
        for (const animation of layer.getAnimations({subtree: true})) {
          if (active) animation.play();
          else animation.pause();
        }
      }
    };
  } else scene = animateScene(name, picture, portrait);
}

function scheduleSlide() {
  clearTimeout(timer);
  const running = onScreen && !document.hidden && !motion.matches;
  if (running && !scene) mountScene(album.dataset.slide);
  hero.classList.toggle("live", running);
  scene?.setPlaying(running);
  if (running && !cta.matches(":focus-visible") && !(matchMedia("(hover: hover)").matches && cta.matches(":hover"))) {
    timer = setTimeout(() => displaySlide(current + 1), slideDuration);
  }
}

function showMessage() {
  const [name, , headline, body, topic, action] = slides[current];
  hero.dataset.slide = name;
  heading.innerHTML = headline;
  description.innerHTML = body;
  cta.href = "#" + topic;
  cta.textContent = action;
}

function showAlbum() {
  const [name, title] = slides[current];
  album.dataset.slide = name;
  portrait.src = document.querySelector('.card[data-story="' + name + '"] img').src;
  portrait.alt = label.textContent = title;
  mountScene(name);
  scene?.setPlaying(hero.classList.contains("live"));
}

const message = hero.querySelector(".intro-message");
function cancelFade(element) {
  for (const animation of element.getAnimations()) {
    animation.onfinish = null;
    animation.cancel();
  }
}

function fadeThrough(element, update, duration) {
  const opacity = getComputedStyle(element).opacity;
  cancelFade(element);
  const fade = element.animate([{opacity}, {opacity: 0}], {
    duration: duration * .4, easing: "ease-in", fill: "both"
  });
  fade.onfinish = () => {
    update();
    fade.cancel();
    element.animate([{opacity: 0}, {opacity: 1}], {
      duration: duration * .6, easing: "ease-out"
    });
  };
}

function settleSlide() {
  cancelFade(message);
  cancelFade(album);
  showMessage();
  showAlbum();
}

function displaySlide(position, manual = false) {
  const next = (position + slides.length) % slides.length;
  if (current === next) return;
  current = next;
  scheduleSlide();
  Array.from(pages.children).forEach((dot, n) => dot.setAttribute("aria-current", String(n === current)));
  if (motion.matches || !onScreen || document.hidden) {
    settleSlide();
    return;
  }
  const duration = manual ? 850 : 1150;
  fadeThrough(message, showMessage, duration);
  fadeThrough(album, showAlbum, duration);
}

slides.forEach((slide, n) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", slide[1]);
  dot.setAttribute("aria-current", String(n === 0));
  dot.onclick = () => displaySlide(n, true);
  pages.append(dot);
});
controls.hidden = false;
back.onclick = () => displaySlide(current - 1, true);
forward.onclick = () => displaySlide(current + 1, true);
for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) {
  cta.addEventListener(event, scheduleSlide);
}
motion.addEventListener("change", () => {
  if (album.getAnimations().length) settleSlide();
  else mountScene(album.dataset.slide);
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
    if (target === sections[0]) window.scrollTo({top: 0, behavior: "instant"});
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
    const end = target === sections[0] && !fromBelow ? 0 :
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
let pointerCard, effects, fadingEffects;

function openStory(card, initial) {
  stopTravel();
  pointerCard = null;
  showPhotoStory(card, storyDialog, initial);
  syncStory();
}

storyDialog.addEventListener("click", event => {
  if (event.target === storyDialog || event.target.closest(".story-close")) storyDialog.close();
});
storyDialog.addEventListener("close", syncStory);

function syncStory() {
  const visible = !document.hidden && !storyDialog.open && root.dataset.section === "stories";
  const card = visible ? pointerCard || stories.querySelector(".card:focus-visible") : null;
  const name = card?.dataset.story;
  if (name) stories.dataset.story = name;
  else delete stories.dataset.story;
  if (!visible || motion.matches) {
    effects?.remove();
    fadingEffects?.remove();
    effects = fadingEffects = null;
    return;
  }
  if (effects?.dataset.story === name) return;
  if (effects) {
    fadingEffects?.remove();
    const outgoing = effects;
    fadingEffects = outgoing;
    const opacity = getComputedStyle(outgoing).opacity;
    const fade = outgoing.animate([{opacity}, {opacity: 0}], {duration: 320, easing: "ease-out"});
    fade.onfinish = () => {
      outgoing.remove();
      if (fadingEffects === outgoing) fadingEffects = null;
    };
    effects = null;
  }
  if (name) {
    effects = storyBackdrop(stories, name);
    effects.animate([{opacity: 0}, {opacity: 1}], {duration: 360, easing: "ease-out"});
  }
}

for (const card of stories.querySelectorAll(".card")) {
  if (storyDialog.showModal) {
    card.setAttribute("aria-haspopup", "dialog");
    const cue = card.querySelector("small span");
    cue.setAttribute("aria-hidden", "true");
    cue.replaceChildren();
  }
  const image = card.querySelector("img");
  const frame = document.createElement("span");
  frame.className = "story-frame";
  const artwork = sceneLayer(frame, "story-art");
  artwork.dataset.story = card.dataset.story;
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
markLocation();
