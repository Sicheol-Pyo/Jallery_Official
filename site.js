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
