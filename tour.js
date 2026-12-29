const gallery = [1, 5, 4, 10, 17, 3, 9, 7, 8, 11, 14, 16];
const photo = (number, cls = "") => {
  const source = {
    4: "moa", 5: "gaeul", 8: "family", 18: "dad", 19: "samples/family-look",
    20: "samples/family-smile", 21: "haru", 22: "samples/haru-smile"
  }[number] || "samples/scene_" + number;
  return `<img class="${cls}" src="assets/${source}.webp?v=4" alt="">`;
};
const scenes = {
  organize: [
    "여행 사진이 든 폴더를 고르고 ‘일별’과 ‘다음’을 눌러요.",
    "첫날과 둘째 날의 폴더를 확인하고 ‘정리하기’를 눌러요.",
    "사진 수를 확인하고 ‘정리하기’를 눌러요. 기기에서 승인을 요청하면 허용해요.",
    "정리한 사진 수를 확인하고 ‘완료’를 눌러요.",
  ],
  lock: [
    "휴대폰에 화면 잠금을 설정한 뒤 선물 사진을 열어요.",
    "사진 아래의 자물쇠를 눌러요.",
    "사진 대신 보일 글자를 적고 ‘잠금’을 눌러요.",
    "다시 열 때는 본인 확인이 필요해요. 다른 갤러리에서는 원본이 보일 수 있어요.",
  ],
  search: [
    "갤러리에서 돋보기를 눌러 검색을 열어요.",
    "소풍 간 날짜가 가물가물하다면 ‘5월’만 입력해 보세요.",
    "다른 해의 사진도 뜨면 ‘2026년 5월’처럼 연도를 함께 적어요.",
    "찾던 사진을 열어 보세요. 위치가 기록된 사진은 장소로도 찾을 수 있어요.",
  ],
  similar: [
    "‘유사한 사진 찾기’에서 비슷하게 찍힌 가족 사진을 찾아요.",
    "길게 눌러 ‘사진 크게 보기’를 선택하고 두 사람의 표정을 비교해요.",
    "휴지통에 보낼 사진만 고르고 ‘휴지통 보내기’를 눌러요.",
    "선택한 사진 수를 확인한 뒤 휴지통으로 이동을 허용해요.",
  ],
  compress: [
    "용량이 큰 사진 중에서 아빠와 딸의 기념사진을 골라요.",
    "화질을 고르고 ‘압축 후 용량 확인하기’를 눌러요.",
    "예상 용량을 확인하고 ‘사진 압축하기’를 눌러요.",
    "사본을 만들었어요. 원본도 남기려면 ‘나중에’를 눌러요.",
  ]
};

const noteSteps = {
  organize: [0, 1, 2, 2],
  lock: [0, 1, 1, 2],
  search: [0, 0, 1, 2],
  similar: [0, 1, 1, 1],
  compress: [0, 0, 1, 2]
};

function createPlayer(container, initial) {
  container.classList.add("player");
  container.dataset.device ||= "phone";
  container.innerHTML = `
    <div class="device" aria-hidden="true"><div class="screen"></div></div>
    <div class="caption"></div>
    <div class="timeline"></div>
    <div class="transport">
      <button type="button" aria-label="이전 단계">‹</button>
      <button type="button" class="play"></button>
      <button type="button" aria-label="다음 단계">›</button>
    </div>`;
  const [prev, play, next] = container.querySelectorAll("button");
  const screen = container.querySelector(".screen");
  const caption = container.querySelector(".caption");
  const timeline = container.querySelector(".timeline");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let name, index, visible = false, paused, finished;
  let progress;
  const interval = 5200;
  container.setAttribute("role", "group");
  container.setAttribute("aria-label", "사용법 시연");

  function schedule() {
    const running = !paused && !finished && visible && !document.hidden;
    play.textContent = finished ? "다시 보기" : paused ? "▶ 재생" : "Ⅱ 일시정지";
    container.classList.toggle("running", running);
    if (running) progress.play();
    else progress?.pause();
  }

  function renderScreen() {
    screen.innerHTML = devicePreview(name, index);
  }
  container.addEventListener("devicechange", renderScreen);

  function show(position) {
    index = position;
    const notes = container.parentElement.querySelectorAll("ol li");
    notes.forEach((item, i) => item.classList.toggle("current-step", i === noteSteps[name][index]));
    finished = false;
    const label = scenes[name][index];
    renderScreen();
    caption.setAttribute("aria-live", paused ? "polite" : "off");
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
        glyph.style.animationDelay = i * Math.min(56, 2100 / letters.length) + "ms";
        return glyph;
      }));
    }
    caption.replaceChildren(line);
    container.dataset.topic = name;
    timeline.innerHTML = scenes[name].map((_, i) =>
      `<i class="${i <= index ? "filled" : ""}"></i>`).join("");
    prev.disabled = index === 0;
    next.disabled = index === scenes[name].length - 1;
    progress?.cancel();
    const segment = timeline.children[index];
    if (motion.matches && paused) {
      progress = null;
      schedule();
      return;
    }
    progress = segment.animate(
      motion.matches ? [] : [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: interval, fill: "both" },
    );
    progress.onfinish = () => {
      if (index + 1 < scenes[name].length) show(index + 1);
      else {
        finished = true;
        container.classList.remove("running");
        play.textContent = "다시 보기";
      }
    };
    schedule();
  }

  function load(key) {
    name = key;
    paused = motion.matches;
    show(0);
  }

  function step(delta) {
    paused = true;
    show(index + delta);
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  play.onclick = () => {
    if (finished || !progress) {
      paused = false;
      show(finished ? 0 : index);
    } else {
      paused = !paused;
      schedule();
    }
  };
  load(initial);
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].intersectionRatio >= .5;
    schedule();
  }, { threshold: .5 }).observe(container);
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => {
    paused = motion.matches;
    show(index);
  });
  return load;
}

for (const target of document.querySelectorAll("[data-tour]")) {
  createPlayer(target, target.dataset.tour);
  target.insertAdjacentHTML("beforeend", "<small>가상 사진을 사용한 시연</small>");
}

const instructions = document.querySelector(".instructions");
let selectTour;
if (instructions) {
  const lessons = new Map();
  const choices = document.createElement("div");
  choices.className = "choices";
  const shortTitles = {
    organize: "정리", lock: "잠금", search: "검색",
    similar: "유사", compress: "압축"
  };
  const menu = document.querySelector(".guide-menu");
  const more = document.createElement("div");
  more.className = "more";
  const player = document.createElement("div");
  for (const detail of instructions.querySelectorAll("details")) {
    const summary = detail.querySelector("summary");
    const link = document.createElement("a");
    link.dataset.topic = detail.id;
    link.href = "#" + detail.id;
    link.setAttribute("aria-label", summary.textContent);
    link.title = summary.textContent;
    link.dataset.short = shortTitles[detail.id];
    const title = document.createElement("span");
    title.textContent = summary.textContent;
    link.append(title);
    choices.append(link);
    summary.remove();
    lessons.set(detail.id, detail.querySelector(".permalink"));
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
  setDevice("phone");
  menu.append(choices, devices);
  instructions.after(more);
  instructions.replaceChildren(player);
  let load;
  selectTour = id => {
    if (!lessons.has(id)) return;
    for (const link of choices.children) {
      if (link.dataset.topic === id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    more.replaceChildren(lessons.get(id) || "");
    more.hidden = !lessons.get(id);
    instructions.closest("section").dataset.topic = id;
    const selected = choices.querySelector("[aria-current]");
    choices.scrollLeft = selected.offsetLeft - (choices.clientWidth - selected.offsetWidth) / 2;
    if (load) load(id);
    else load = createPlayer(player, id);
  };
  selectTour("organize");

  player.insertAdjacentHTML("beforeend", "<small>가상 사진으로 재구성한 기기별 시연</small>");
}
