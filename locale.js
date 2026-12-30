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
  if (element.matches(".copy h2, .copy p, .card strong")) {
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
  const slogan = document.querySelector("#slogan");
  if (slogan) {
    const lettering = new Image();
    lettering.alt = slogan.textContent;
    lettering.fetchPriority = "high";
    lettering.onload = () => slogan.replaceChildren(lettering);
    const wordBounds = {
      ko: {coral: [0, 0, .204, .55], teal: [.429, 0, 1, .55], sky: [0, .55, .224, 1], orange: [.54, .55, 1, 1]},
      en: {teal: [0, 0, .206, 1], sky: [.206, 0, .527, 1], orange: [.773, 0, 1, 1]},
      ja: {sky: [0, 0, .234, .5], teal: [.707, 0, 1, .5], orange: [.338, .5, 1, 1]},
      zh: {teal: [.5245, 0, 1, .5], sky: [.315, .5, .664, 1], orange: [.664, .5, 1, 1]}
    };
    for (const region of document.querySelectorAll('#lettering-depth feFlood:not([result="ink"])')) {
      const [left, top, right, bottom] = wordBounds[select.value][region.getAttribute("result")] || [0, 0, 0, 0];
      region.setAttribute("x", left);
      region.setAttribute("y", top);
      region.setAttribute("width", right - left);
      region.setAttribute("height", bottom - top);
    }
    lettering.src = "assets/brand/" + select.value + ".webp";
  }
  document.title = t(document.title);
  for (const tag of document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')) {
    tag.content = t(tag.content);
  }
  for (const link of document.querySelectorAll('a[href*=".html"]')) {
    if (!link.getAttribute("href").startsWith(link.pathname.split("/").pop())) continue;
    const url = new URL(link.href);
    url.searchParams.set("lang", select.value);
    link.href = url.href;
  }
  select.onchange = () => {
    try {
      localStorage.setItem("jallery-site-language", select.value);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", select.value);
    const section = document.documentElement.dataset.section;
    if (section) url.hash = section === "guide" ? document.querySelector("#guide").dataset.topic : section;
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
