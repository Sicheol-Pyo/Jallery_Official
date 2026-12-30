const siteLocale = (() => {
  const languages = ["ko", "en", "zh", "ja"];
  let choice = new URLSearchParams(location.search).get("lang");
  try {
    choice ||= localStorage.getItem("jallery-site-language");
  } catch {}
  return Math.max(0, languages.indexOf(choice));
})();

function t(value) {
  return siteTranslations[value]?.[siteLocale - 1] ?? value;
}

function translateTree(element) {
  if (!siteLocale) return;
  for (const key of ["aria-label", "aria-roledescription", "title", "alt"]) {
    if (element.hasAttribute(key)) element.setAttribute(key, t(element.getAttribute(key)));
  }
  if (element.matches("script, style, option, textarea")) return;
  if (element.matches("#slogan, .copy h2, .copy p, .card strong")) {
    element.innerHTML = t(element.innerHTML);
    return;
  }
  for (const child of element.childNodes) {
    if (child.nodeType === Node.ELEMENT_NODE) translateTree(child);
    else if (child.nodeType === Node.TEXT_NODE && child.data.trim()) {
      const value = child.data.trim();
      child.data = child.data.replace(value, () => t(value));
    }
  }
}

(() => {
  const control = document.querySelector(".language");
  const select = control.querySelector("select");
  select.selectedIndex = siteLocale;
  document.documentElement.lang = select.selectedOptions[0].lang;
  const names = [
    ["한국어", "영어", "중국어(간체)", "일본어"],
    ["Korean", "English", "Chinese (Simplified)", "Japanese"],
    ["韩语", "英语", "简体中文", "日语"],
    ["韓国語", "英語", "中国語（簡体字）", "日本語"]
  ];
  for (const option of select.options) {
    option.lang = document.documentElement.lang;
    option.textContent = names[siteLocale][option.index];
  }
  control.querySelector("span").textContent = select.value.toUpperCase();
  control.hidden = false;
  translateTree(document.body);
  document.title = t(document.title);
  for (const tag of document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')) {
    tag.content = t(tag.content);
  }
  const positionKey = "jallery-language-position";
  function sectionOffset(section) {
    if (section.id === "about") return scrollY;
    const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    return top - section.getBoundingClientRect().top;
  }

  window.addEventListener("pageshow", () => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(positionKey));
      sessionStorage.removeItem(positionKey);
    } catch {}
    if (!saved || saved.lang !== select.value || saved.hash !== location.hash) return;
    const section = document.getElementById(saved.section);
    if (!section || !Number.isFinite(saved.offset)) return;
    window.scrollBy({top: saved.offset - sectionOffset(section), behavior: "instant"});
  }, {once: true});

  select.onchange = () => {
    try {
      localStorage.setItem("jallery-site-language", select.value);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", select.value);
    const section = document.documentElement.dataset.section;
    if (section) {
      const current = document.getElementById(section);
      url.hash = section === "guide" ? current.dataset.topic : section;
      const offset = sectionOffset(current);
      if (Math.abs(offset) > 1) {
        try {
          sessionStorage.setItem(positionKey, JSON.stringify({lang: select.value, hash: url.hash, section, offset}));
        } catch {}
      }
    }
    location.replace(url.href);
  };
})();

(() => {
  const editable = "input, textarea, [contenteditable=true], .destination b";
  function protect(event) {
    if (event.target.closest?.(editable)) return;
    const selection = getSelection();
    if (event.type === "copy" && selection.rangeCount &&
        selection.getRangeAt(0).commonAncestorContainer.parentElement?.closest(".destination b")) return;
    event.preventDefault();
  }
  for (const type of ["contextmenu", "dragstart", "copy"]) document.addEventListener(type, protect);
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey &&
        event.key.toLowerCase() === "a" && !event.target.closest("select")) protect(event);
  });
})();
