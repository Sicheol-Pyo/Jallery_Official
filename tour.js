const gallery = [23, 5, 4, 24, 17, 3, 9, 7, 8, 11, 14, 16];
const photo = (number, cls = "") => {
  const source = {
    4: "stories/necklace", 5: "gaeul", 8: "family", 18: "stories/album3", 19: "samples/family-look",
    20: "samples/family-smile", 21: "haru", 22: "samples/haru-smile",
    23: "haru-hd", 24: "stories/gaeul-2", 25: "stories/album7", 26: "stories/album8",
    27: "stories/necklace", 28: "stories/picnic1", 29: "stories/picnic2", 30: "stories/picnic0",
    31: "family", 32: "stories/family-2"
  }[number] || "samples/scene_" + number;
  return `<img class="${cls}" src="assets/${source}.webp?v=4" alt="">`;
};
const scenes = {
  organize: [
    "‘콘텐츠 자동 정리’에서 ‘정리할 콘텐츠 확인하기’를 누릅니다.",
    "사진이 든 폴더를 고르고 ‘일별’을 선택한 뒤 ‘다음’을 누릅니다.",
    "새로 만들 폴더를 미리 보고 ‘정리하기’를 누릅니다.",
    "이동할 사진 수를 확인하고 ‘정리하기’를 누릅니다. 기기에서 요청하면 이동을 허용합니다.",
    "옮긴 사진 수를 확인하고 ‘완료’를 누릅니다."
  ],
  favorite: [
    "즐겨찾기에 추가할 사진을 엽니다.",
    "사진 아래에 있는 별표 버튼을 누릅니다.",
    "노란 별과 즐겨찾기 추가 안내를 확인합니다.",
    "메뉴의 ‘즐겨찾기’에서 별표를 붙인 사진과 동영상을 확인합니다."
  ],
  lock: [
    "기기에 화면 잠금을 설정한 뒤 잠글 사진을 엽니다.",
    "사진 아래의 자물쇠 버튼을 누릅니다.",
    "썸네일에 표시할 글자를 입력하거나 비워 두고 ‘잠금’을 누릅니다.",
    "Jallery에서 다시 열 때는 본인 확인이 필요합니다. 다른 갤러리 앱에서는 원본이 보일 수 있습니다."
  ],
  search: [
    "갤러리 오른쪽 위의 돋보기 버튼을 눌러 검색으로 이동합니다.",
    "‘5월’을 입력하면 여러 해의 5월 사진과 동영상을 볼 수 있습니다.",
    "‘2026년 5월’처럼 연도까지 입력하면 검색 결과가 좁혀집니다.",
    "검색 결과에서 사진을 누르면 크게 볼 수 있습니다."
  ],
  similar: [
    "‘유사한 사진 찾기’에서 비교할 그룹의 ‘비교하기’를 누릅니다.",
    "그룹마다 한 장은 남겨 두세요. 휴지통에 보낼 사진만 고른 뒤 ‘목록으로’를 누릅니다.",
    "목록에서 선택한 사진을 확인하고 ‘휴지통 보내기’를 누릅니다.",
    "선택한 사진 수를 확인하고 휴지통으로 이동을 승인합니다."
  ],
  compress: [
    "‘사진 용량 줄이기’에서 ‘큰 파일 찾기’를 누릅니다.",
    "화질과 사진을 고른 뒤 ‘압축 후 용량 확인하기’를 누릅니다.",
    "원본과 압축본을 비교하고 화질이 마음에 들면 ‘선택한 화질로 계속’을 누릅니다.",
    "예상 용량을 확인하고 ‘사진 압축하기’를 누릅니다.",
    "압축본은 ‘Jallery Compressed’ 폴더에 저장됩니다. 원본도 남기려면 ‘나중에’를 누릅니다."
  ]
};

for (const key of Object.keys(scenes)) scenes[key] = scenes[key].map(t);

function createPlayer(container, initial) {
  container.classList.add("player");
  container.dataset.device ||= "phone";
  container.innerHTML = `
    <div class="device" aria-hidden="true"><div class="screen"></div></div>
    <div class="caption"></div>
    <div class="transport">
      <button type="button" class="step-arrow previous" aria-label="이전 단계"></button>
      <div class="timeline" role="group" aria-label="시연 재생 위치"></div>
      <button type="button" class="step-arrow" aria-label="다음 단계"></button>
    </div>`;
  const [prev, next] = container.querySelectorAll("button");
  const screen = container.querySelector(".screen");
  const caption = container.querySelector(".caption");
  const timeline = container.querySelector(".timeline");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let name, index, visible = false;
  let progress;
  const interval = 5200;
  container.setAttribute("role", "group");
  container.setAttribute("aria-label", "사용법 시연");
  translateTree(container);

  function schedule() {
    const running = visible && !document.hidden && !motion.matches;
    container.classList.toggle("running", running);
    if (running) progress?.play();
    else progress?.pause();
  }

  function renderScreen(transition = false) {
    screen.innerHTML = devicePreview(name, index, container.dataset.device);
    translateTree(screen);
    if (transition && !motion.matches) screen.firstElementChild.classList.add("enter");
  }
  container.addEventListener("devicechange", () => renderScreen(true));

  function show(position, fraction = 0) {
    index = (position + scenes[name].length) % scenes[name].length;
    const elapsed = interval * fraction;
    const label = scenes[name][index];
    renderScreen(container.dataset.topic !== name);
    caption.setAttribute("aria-live", motion.matches ? "polite" : "off");
    const line = document.createElement("span");
    line.textContent = label;
    if (!motion.matches) {
      const letters = Array.from(label);
      line.setAttribute("aria-label", label);
      line.setAttribute("role", "group");
      line.replaceChildren(...letters.map((letter, i) => {
        const glyph = document.createElement("span");
        glyph.textContent = letter;
        glyph.setAttribute("aria-hidden", "true");
        glyph.style.animationDelay = (i * Math.min(56, 2100 / letters.length) - elapsed) + "ms";
        return glyph;
      }));
    }
    caption.replaceChildren(line);
    container.dataset.topic = name;
    if (progress) {
      progress.onfinish = null;
      progress.cancel();
      progress = null;
    }
    Array.from(timeline.children).forEach((button, i) => {
      button.classList.toggle("filled", i <= index);
      button.setAttribute("aria-current", i === index ? "step" : "false");
    });
    if (!motion.matches) {
      progress = timeline.children[index].firstElementChild.animate(
        [{transform: "scaleX(0)"}, {transform: "scaleX(1)"}],
        {duration: interval, fill: "both"}
      );
      progress.currentTime = elapsed;
      progress.onfinish = () => show(index + 1);
      for (const animation of screen.querySelector(".aim")?.getAnimations({subtree:true}) || []) {
        animation.currentTime = elapsed;
      }
    }
    schedule();
  }

  function load(key) {
    name = key;
    timeline.replaceChildren(...scenes[name].map((label, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", (i + 1) + (siteLocale ? " · " : "단계 · ") + label);
      button.append(document.createElement("i"));
      button.onclick = event => {
        const rect = button.getBoundingClientRect();
        const fraction = event.detail ? (event.clientX - rect.left) / rect.width : 0;
        show(i, Math.max(0, Math.min(.999, fraction)));
      };
      return button;
    }));
    show(0);
  }
  prev.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  load(initial);
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].intersectionRatio >= .5;
    schedule();
  }, { threshold: .5 }).observe(matchMedia("(pointer: coarse)").matches ? screen : container);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => show(index));
  return load;
}

function addDemoNote(player) {
  const note = document.createElement("small");
  note.textContent = t("앱 화면과 사진 용량은 예시입니다.");
  player.append(note);
}

const instructions = document.querySelector(".instructions");
let selectTour;
if (instructions) {
  const choices = document.createElement("div");
  choices.className = "choices";
  const shortTitles = {
    organize: siteLocale === 1 ? "Sort" : "정리", favorite: "별표", lock: "잠금", search: "검색",
    similar: "유사", compress: "압축"
  };
  const menu = document.querySelector(".guide-menu");
  const player = document.createElement("div");
  let hoveredChoice;
  function syncGuideColor() {
    const choice = hoveredChoice || choices.querySelector("a:focus-visible") || choices.querySelector("[aria-current]");
    document.documentElement.dataset.guideColor = choice.dataset.topic;
  }
  for (const detail of instructions.querySelectorAll("details")) {
    const summary = detail.querySelector("summary");
    const link = document.createElement("a");
    link.dataset.topic = detail.id;
    link.href = "#" + detail.id;
    link.setAttribute("aria-label", summary.textContent);
    link.title = summary.textContent;
    link.dataset.short = t(shortTitles[detail.id]);
    const title = document.createElement("span");
    title.textContent = summary.textContent;
    link.append(title);
    link.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch") return;
      hoveredChoice = link;
      syncGuideColor();
    });
    function resetChoice() {
      if (hoveredChoice === link) hoveredChoice = null;
      syncGuideColor();
    }
    link.addEventListener("pointerleave", resetChoice);
    link.addEventListener("pointercancel", resetChoice);
    link.addEventListener("focus", syncGuideColor);
    link.addEventListener("blur", syncGuideColor);
    choices.append(link);
  }
  const devices = document.createElement("div");
  devices.className = "devices";
  devices.setAttribute("role", "group");
  devices.setAttribute("aria-label", "시연 기기 선택");
  function setDevice(kind) {
    if (player.dataset.device === kind) return;
    player.dataset.device = kind;
    player.dispatchEvent(new Event("devicechange"));
    for (const button of devices.children) {
      button.setAttribute("aria-pressed", String(button.value === kind));
    }
  }
  for (const [kind, title] of [["phone", "스마트폰"], ["fold", "폴드형"], ["tablet", "태블릿형"]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = kind;
    button.textContent = title;
    button.onclick = () => setDevice(kind);
    devices.append(button);
  }
  translateTree(devices);
  setDevice("phone");
  menu.append(choices, devices);
  instructions.replaceChildren(player);
  let load;
  selectTour = id => {
    if (!Object.hasOwn(scenes, id)) return;
    for (const link of choices.children) {
      if (link.dataset.topic === id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    instructions.closest("section").dataset.topic = id;
    syncGuideColor();
    const selected = choices.querySelector("[aria-current]");
    choices.scrollLeft = selected.offsetLeft - (choices.clientWidth - selected.offsetWidth) / 2;
    if (load) load(id);
    else load = createPlayer(player, id);
  };
  selectTour("organize");

  addDemoNote(player);
}
