const header = document.querySelector("header");
let sections = Array.from(document.querySelectorAll("main > section, #contact"));
let activeSection;
let storySlides = [];
const navigation = document.querySelectorAll("nav a, .rail a");
const root = document.documentElement;
let sectionStarts;

function measureLayout() {
  root.style.setProperty("--bar", header.offsetHeight + "px");
  root.style.setProperty("--page-width", root.clientWidth + "px");
  measureSections();
  measureStoryZoom();
}

const layoutObserver = new ResizeObserver(() => {
  measureLayout();
  root.classList.add("header-measured");
});
layoutObserver.observe(header);
layoutObserver.observe(root);
for (const section of sections) layoutObserver.observe(section);

function requestedSection() {
  return location.hash.slice(1) || new URLSearchParams(location.search).get("mode");
}

function measureSections() {
  const middle = (innerHeight + (innerHeight > 550 ? header.offsetHeight : 0)) / 2;
  const origin = scrollY - middle;
  sectionStarts = sections.map(section => section.getBoundingClientRect().top + origin);
  markLocation();
}

function markLocation() {
  const top = scrollY;
  let index = 0;
  while (index + 1 < sections.length && top >= sectionStarts[index + 1]) index++;
  if (activeSection === sections[index]) return;
  activeSection = sections[index];
  const active = activeSection.classList.contains("story-slide") ? "stories" : activeSection.id;
  if (root.dataset.section === active) {
    syncStory();
    return;
  }
  root.dataset.section = active;
  syncStory();
  for (const link of navigation) {
    const selected = link.hash === "#" + active;
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function followLink() {
  resetIntroSwipe();
  const id = requestedSection();
  if (storyDialog.open) storyDialog.close();
  if (!id) return;
  const card = storyCards.find(item => id === "story-" + item.dataset.story);
  if (card) {
    storyTarget(card).scrollIntoView();
    openStory(card);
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

let scrolling = false;
let touchHeld = false;
let introSwipe;
let scrollTimer;
let wheelTarget;

function scheduleScrollEnd() {
  clearTimeout(scrollTimer);
  if (!touchHeld) scrollTimer = setTimeout(finishScroll, storySlides.length ? 280 : 95);
}

function resetIntroSwipe() {
  if (introSwipe?.pastIntro) sections[0].style.removeProperty("scroll-snap-align");
  introSwipe = null;
}

function trackTouch(event) {
  const held = storySlides.length > 0 && event.touches?.length > 0;
  if (event.type !== "touchend") resetIntroSwipe();
  if (held && event.type === "touchstart" && event.touches.length === 1 &&
      activeSection === hero && !motion.matches && innerHeight >= 560 &&
      matchMedia("(pointer: coarse)").matches && !storyDialog.open &&
      (window.visualViewport?.scale ?? 1) === 1 &&
      Math.abs(hero.getBoundingClientRect().top - header.offsetHeight) <= 2) {
    introSwipe = { top: scrollY, threshold: innerHeight * .2, pastIntro: false };
  }
  if (held === touchHeld) return;
  touchHeld = held;
  if (scrolling) scheduleScrollEnd();
}

for (const type of ["touchstart", "touchend", "touchcancel"]) {
  window.addEventListener(type, trackTouch, { passive: true });
}
window.addEventListener("blur", trackTouch);

function finishScroll() {
  resetIntroSwipe();
  scrolling = false;
  wheelTarget = null;
  scheduleSlide();
  syncStory();
}

function trackScroll() {
  if (touchHeld && introSwipe) {
    const distance = scrollY - introSwipe.top;
    if (distance < -introSwipe.threshold) resetIntroSwipe();
    else if (!introSwipe.pastIntro && distance > introSwipe.threshold) {
      introSwipe.pastIntro = true;
      sections[0].style.scrollSnapAlign = "none";
    }
  }
  if (!scrolling) {
    scrolling = true;
    if (storySlides.length && onScreen && album.getAnimations().length) settleSlide();
    scheduleSlide();
    syncStory();
  }
  markLocation();
  if (!touchHeld) scheduleScrollEnd();
}

window.addEventListener("scroll", trackScroll, { passive: true });
const landscape = matchMedia("(orientation: landscape)");
let wasLandscape = landscape.matches;
let viewportWidth = root.clientWidth;
window.addEventListener("resize", () => {
  const rotated = wasLandscape !== landscape.matches && viewportWidth !== root.clientWidth;
  wasLandscape = landscape.matches;
  viewportWidth = root.clientWidth;
  if (!rotated || !matchMedia("(pointer: coarse)").matches) {
    measureSections();
    return;
  }
  const active = activeSection;
  resetIntroSwipe();
  measureLayout();
  if (active === sections[0]) window.scrollTo({ top: 0, behavior: "instant" });
  else active?.scrollIntoView({ block: "start", behavior: "instant" });
});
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
const saveData = navigator.connection?.saveData === true;
let scene;
function mountScene(name) {
  scene?.remove();
  scene = null;
  if (!onScreen || scrolling || document.hidden || motion.matches || saveData) return;
  scene = animateScene(name, picture, portrait);
}

function scheduleSlide() {
  clearTimeout(timer);
  const running = onScreen && !scrolling && !document.hidden && !motion.matches &&
    (!storySlides.length || storySlides[0].getBoundingClientRect().top >= innerHeight - 1);
  const start = running && !scene && !saveData;
  if (start) mountScene(album.dataset.slide);
  if (start || hero.classList.contains("live") !== running) {
    hero.classList.toggle("live", running);
    scene?.setPlaying(running);
  }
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
  if (storySlides.length) {
    orderStories();
    measureLayout();
  }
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
  measureStoryZoom();
  scheduleSlide();
});
document.addEventListener("visibilitychange", () => scheduleSlide());
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  scheduleSlide();
}, { threshold: 0 }).observe(album);
scheduleSlide();

function moveToSection(target, fromBelow = false) {
  target.scrollIntoView({block: fromBelow ? "end" : "start", inline: "nearest"});
}

let fineWheelTime = -Infinity;
window.addEventListener("wheel", event => {
  if (motion.matches || innerHeight < 560 || event.ctrlKey || event.shiftKey || !event.deltaY ||
      !event.cancelable || event.defaultPrevented || document.querySelector("dialog[open]")) return;
  if (event.deltaX || (!event.deltaMode && (Math.abs(event.deltaY) < 80 || event.timeStamp - fineWheelTime < 150))) {
    fineWheelTime = event.timeStamp;
    wheelTarget = null;
    return;
  }
  const down = event.deltaY > 0;
  const top = header.offsetHeight;
  const ordered = down ? sections : sections.slice().reverse();
  for (const section of ordered) {
    const box = section.getBoundingClientRect();
    if (down ? box.bottom <= innerHeight + 1 : box.top >= top - 1) continue;
    if (down ? box.top < top - 1 : box.bottom > innerHeight + 1) return;
    event.preventDefault();
    if (wheelTarget !== section) {
      wheelTarget = section;
      moveToSection(section, !down);
    }
    return;
  }
}, {passive: false});

const stories = document.querySelector("#stories");
const storyDialog = document.querySelector(".story-dialog");
const storyCards = Array.from(stories.querySelectorAll(".card"));
const mobileStories = matchMedia("(max-width: 740px), (pointer: coarse) and (max-width: 1024px)");
const hoverDelay = 55;
const previewDelay = 90;
let pointerCard, effects, fadingEffects;
let previewCard, previewScene, previewTimer, hoverTimer;
let previewPaused = false;

function storyTarget(card) {
  return storySlides.find(slide => slide.dataset.story === card.dataset.story) || stories;
}

function storyOpener(card) {
  return storyTarget(card).querySelector(".story-read") || card;
}

function buildStorySlide(card, index) {
  const slide = document.createElement("article");
  slide.className = "story-slide";
  slide.dataset.story = card.dataset.story;
  const feature = card.querySelector("small").textContent.trim();
  const title = document.createElement("h2");
  title.textContent = feature;
  const frame = card.querySelector(".story-frame").cloneNode(true);
  const quote = card.querySelector("strong").cloneNode(true);
  const read = document.createElement("button");
  read.type = "button";
  read.className = "story-read primary";
  read.textContent = t("이야기 보기");
  read.setAttribute("aria-label", feature + " · " + read.textContent);
  read.setAttribute("aria-haspopup", "dialog");
  read.onclick = () => openStory(card);
  const steps = document.createElement("div");
  steps.className = "story-steps pages";
  for (const [i, other] of storyCards.entries()) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", other.querySelector("small").textContent.trim());
    dot.setAttribute("aria-current", String(index === i));
    dot.onclick = () => {
      const target = storyTarget(other);
      target.querySelector(".story-read").focus({preventScroll: true});
      moveToSection(target);
    };
    steps.append(dot);
  }
  const copy = document.createElement("div");
  copy.className = "story-copy";
  copy.append(title, quote, read, steps);
  slide.append(frame, copy);
  return slide;
}

function measureStoryZoom() {
  const slide = storySlides[0];
  if (!slide || motion.matches) return;
  const frame = slide.querySelector(".story-frame");
  const photo = picture.getBoundingClientRect();
  const box = slide.getBoundingClientRect();
  const x = photo.left + photo.width / 2 - box.left - frame.offsetLeft - frame.offsetWidth / 2;
  const y = photo.top + photo.height / 2 - box.top - frame.offsetTop - frame.offsetHeight / 2;
  const scale = picture.offsetWidth / frame.clientWidth;
  const captionY = photo.bottom - box.top - frame.offsetTop - frame.offsetHeight + frame.clientTop * scale;
  frame.style.setProperty("--intro-photo", `translate(${x}px, ${y}px) rotate(-3deg) scale(${scale})`);
  slide.querySelector(".story-copy").style.setProperty("--intro-caption-y", `${captionY}px`);
}

function orderStories() {
  const index = storySlides.findIndex(slide => slide.dataset.story === album.dataset.slide);
  if (index > 0) {
    const moved = storySlides.splice(0, index);
    storySlides.push(...moved);
    stories.append(...moved);
    for (const slide of storySlides) {
      const steps = slide.querySelector(".story-steps");
      steps.append(...Array.from(steps.children).slice(0, index));
    }
  }
  sections = Array.from(document.querySelectorAll("main > section:not(.expanded), .story-slide, #contact"));
}

function arrangeStories() {
  const expanded = mobileStories.matches && !!storyDialog.showModal;
  if (expanded === stories.classList.contains("expanded")) return;
  const inside = root.dataset.section === "stories";
  const current = storyDialog.open ? storyDialog.dataset.story : activeSection?.dataset.story;
  clearTimeout(hoverTimer);
  pointerCard = null;
  previewStory(null);
  for (const slide of storySlides) {
    layoutObserver.unobserve(slide);
    slide.remove();
  }
  storySlides = expanded ? storyCards.map(buildStorySlide) : [];
  stories.classList.toggle("expanded", expanded);
  stories.append(...storySlides);
  orderStories();
  if (expanded) layoutObserver.observe(picture);
  else layoutObserver.unobserve(picture);
  for (const slide of storySlides) layoutObserver.observe(slide);
  if (inside) {
    const target = storySlides.find(slide => slide.dataset.story === current);
    (target || stories).scrollIntoView({behavior: "instant"});
  }
  measureLayout();
}

function previewStory(card, pause = false) {
  if (pause && previewScene) {
    if (!previewPaused) {
      previewScene.setPlaying(false);
      previewCard.classList.add("paused");
      previewPaused = true;
    }
    return;
  }
  if (previewPaused) {
    previewPaused = false;
    previewCard.classList.remove("paused");
    if (card === previewCard) previewScene.setPlaying(true);
  }
  if (previewCard === card) return;
  clearTimeout(previewTimer);
  previewScene?.remove();
  previewScene = null;
  previewCard = card;
  if (!card) return;
  previewTimer = setTimeout(() => {
    const artwork = card.querySelector(".story-art");
    previewScene = animateScene(card.dataset.story, artwork, artwork.querySelector("img"), true);
    previewScene.setPlaying(true);
  }, card === pointerCard ? previewDelay - hoverDelay : previewDelay);
}

function openStory(card, initial) {
  clearTimeout(hoverTimer);
  pointerCard = null;
  showPhotoStory(card, storyDialog, initial);
  syncStory();
}

storyDialog.addEventListener("click", event => {
  if (event.target === storyDialog || event.target.closest(".story-close")) storyDialog.close();
});
storyDialog.addEventListener("close", syncStory);

function syncStory() {
  const inStories = !document.hidden && !storyDialog.open && root.dataset.section === "stories";
  const settled = inStories && !scrolling;
  const slide = inStories && activeSection?.classList.contains("story-slide") ? activeSection : null;
  const card = slide || (settled ? pointerCard || stories.querySelector(".card:focus-visible") : null);
  const pause = scrolling && storySlides.length > 0 && !motion.matches && !document.hidden && !storyDialog.open;
  previewStory(settled && !motion.matches && !saveData ? slide || pointerCard : null, pause);
  const name = card?.dataset.story;
  if (stories.dataset.story !== name) {
    if (name) stories.dataset.story = name;
    else delete stories.dataset.story;
  }
  if ((!settled && !pause) || motion.matches) {
    effects?.remove();
    fadingEffects?.remove();
    effects = fadingEffects = null;
    return;
  }
  const effectName = settled ? name : undefined;
  if (effects?.dataset.story === effectName) return;
  if (effects) {
    fadingEffects?.remove();
    const outgoing = effects;
    fadingEffects = outgoing;
    const fade = outgoing.animate({opacity: 0}, {duration: pause ? 110 : 320, easing: "ease-out", fill: "forwards"});
    fade.onfinish = () => {
      outgoing.remove();
      if (fadingEffects === outgoing) fadingEffects = null;
    };
    effects = null;
  }
  if (effectName) {
    effects = storyBackdrop(stories, effectName);
    effects.animate([{opacity: 0}, {opacity: 1}], {duration: 360, easing: "ease-out"});
  }
}

for (const card of storyCards) {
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
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      pointerCard = card;
      syncStory();
    }, hoverDelay);
  });
  function resetHover() {
    clearTimeout(hoverTimer);
    if (pointerCard !== card) return;
    pointerCard = null;
    syncStory();
  }
  card.addEventListener("pointerleave", resetHover);
  card.addEventListener("pointercancel", resetHover);
  card.addEventListener("focus", syncStory);
  card.addEventListener("blur", syncStory);
}
document.addEventListener("visibilitychange", syncStory);
motion.addEventListener("change", syncStory);
mobileStories.addEventListener("change", arrangeStories);
arrangeStories();
measureLayout();
