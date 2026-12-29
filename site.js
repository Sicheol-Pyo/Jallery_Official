const header = document.querySelector("header");
const sections = Array.from(document.querySelectorAll("main > section, #contact"));
const navigation = document.querySelectorAll("nav a, .rail a");
const root = document.documentElement;

new ResizeObserver(() => {
  root.style.setProperty("--bar", header.offsetHeight + "px");
}).observe(header);

function markLocation() {
  const middle = (innerHeight + header.offsetHeight) / 2;
  const current = sections.filter(item => item.getBoundingClientRect().top <= middle).pop() || sections[0];
  const contact = current.id === "contact";
  const active = contact ? (location.hash === "#support" ? "support" : "updates") : current.id;
  for (const link of navigation) {
    const selected = link.hash === "#" + active || (contact && link.closest(".rail") && link.hash === "#updates");
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function followLink() {
  const id = location.hash.slice(1) || new URLSearchParams(location.search).get("mode");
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
  destination.scrollIntoView();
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
