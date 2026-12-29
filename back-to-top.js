(() => {
  const link = document.querySelector(".to-top");
  function syncTopLink() {
    link.hidden = window.scrollY <= 0;
  }
  window.addEventListener("scroll", syncTopLink, {passive: true});
  window.addEventListener("pageshow", syncTopLink);
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    document.querySelector("header a").focus({preventScroll: true});
  });
  syncTopLink();
})();
