const navigation = document.querySelectorAll("nav a");
const guides = document.querySelectorAll("details");

function followLink() {
  const id = location.hash.slice(1) || new URLSearchParams(location.search).get("mode") || "about";
  const target = document.getElementById(id);
  if (!target) return;
  for (const link of navigation) {
    if (link.hash === "#" + target.closest("section")?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }

  if (target.matches("details")) {
    for (const guide of guides) guide.open = guide === target;
    target.querySelector("summary").focus({ preventScroll: true });
  }
  if (location.hash || id !== "about") target.scrollIntoView();
}

for (const guide of guides) {
  guide.addEventListener("toggle", () => {
    if (!guide.open && location.hash === "#" + guide.id) {
      history.replaceState(null, "", "#guide");
    }
  });
}

window.addEventListener("hashchange", followLink);
followLink();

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
