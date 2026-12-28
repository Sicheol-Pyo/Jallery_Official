const views = new Map(
  Array.from(document.querySelectorAll("[data-view]"), (section) => [section.dataset.view, section]),
);
const navigationLinks = document.querySelectorAll(".site-nav [data-route]");
const homeTitle = document.title;

function showView({ focusHeading = false } = {}) {
  const requestedView = new URLSearchParams(window.location.search).get("mode");
  const activeView = views.has(requestedView) ? requestedView : "about";

  for (const [view, section] of views) {
    section.hidden = view !== activeView;
  }

  for (const link of navigationLinks) {
    if (link.dataset.route === activeView) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  const heading = views.get(activeView).querySelector("h1");
  document.title = activeView === "about" ? homeTitle : `Jallery · ${heading.textContent}`;
  if (focusHeading) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-route]");
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  const destination = new URL(link.href);
  destination.hash = "";
  if (destination.href !== window.location.href) {
    window.history.pushState(null, "", destination);
  }
  showView({ focusHeading: true });
});

window.addEventListener("popstate", () => showView());
showView();
