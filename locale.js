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
  if (element.matches(".copy h1, .copy p, .card strong")) {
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
  control.querySelector("span").textContent = select.value.toUpperCase();
  control.hidden = false;
  translateTree(document.body);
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
