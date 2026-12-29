const gallery = [1, 5, 4, 10, 17, 3, 9, 7, 8, 11, 14, 16];
const photo = (number, cls = "") =>
  `<img class="${cls}" src="assets/samples/scene_${number}.webp" alt="">`;
const grid = (items, cls = "") =>
  `<div class="photos ${cls}">${items.map(n => photo(n)).join("")}</div>`;
const touch = text => `<b class="tap">${text}</b>`;
const action = text => `<div class="action">${touch(text)}</div>`;
const preview = (n, label) => `<div class="file">${photo(n)}<b>${label}</b></div>`;
const dialog = text => `<div class="confirm">${text}</div>`;
const scenes = {
  organize: [
    ["먼저 여행 사진이 있는 폴더를 고르고 ‘일별’을 눌러요.", "콘텐츠 자동 정리", preview(1,"카메라") + grid(gallery.slice(0,6)) + action("일별")],
    ["폴더를 열어 날짜별로 어떤 사진이 담길지 확인해요.", "정리할 폴더 미리보기", preview(1,"2026-05-04") + grid([1,5,4]) + preview(10,"2026-05-05") + grid([10,17,3]) + action("정리하기")],
    ["‘정리하기’를 누르고 이동할 사진 수를 확인한 뒤 승인해요.", "콘텐츠 자동 정리", grid(gallery.slice(0,6)) + dialog("사진 6장을 이동할까요?" + touch("확인"))],
    ["사진이 날짜별 폴더로 옮겨졌어요. 위치 정보가 있으면 도시 이름도 붙일 수 있어요.", "폴더", preview(1,"2026-05-04") + grid([1,5,4]) + preview(10,"2026-05-05") + grid([10,17,3]) + "<b>✓ 사진 6장 이동 완료</b>"]
  ],
  lock: [
    ["휴대폰에 화면 잠금을 설정한 뒤 잠글 사진을 열어요.","모든 콘텐츠", grid(gallery,"pick")],
    ["사진 아래의 자물쇠를 눌러요.","사진", photo(4,"large") + action("잠금")],
    ["사진 대신 보일 글자를 적고 ‘잠금’을 눌러요.","잠금", photo(4,"large") + dialog("잠금 상태에 표시할 글자<br><strong>생일 선물</strong>" + touch("잠금"))],
    ["다시 열 때는 본인 확인이 필요해요. 다른 갤러리에서는 원본이 보일 수 있어요.","모든 콘텐츠", '<div class="photos">' + photo(1) + photo(5) + '<b class="covered">생일 선물</b></div>' + grid([10,17,3,9,7,8]) + "<b>열려면 본인 확인이 필요해요</b>"]
  ],
  search: [
    ["갤러리에서 돋보기를 눌러 검색을 열어요.","모든 콘텐츠", grid(gallery) + action("검색")],
    ["소풍 간 날짜가 가물가물하다면 ‘5월’만 입력해 보세요.","콘텐츠 검색", '<div class="query">5월</div>' + grid([1,5,4,10,17,3,9,7,8])],
    ["다른 해의 사진도 뜨면 ‘2026년 5월’처럼 연도를 함께 적어요.","콘텐츠 검색", '<div class="query">2026년 5월</div>' + grid([1,5,4,10,17,3])],
    ["찾던 사진을 열어 보세요. 위치가 기록된 사진은 장소로도 찾을 수 있어요.","2026년 5월", photo(5,"large") + "<b>5월 4일</b>" + grid([1,5,4])]
  ],
  similar: [
    ["‘유사한 사진 찾기’를 열면 구도가 비슷한 사진이 모여요.","유사한 사진 찾기", grid([8,8,8],"compare") + "<b>높은 유사도</b>"],
    ["표정과 구도를 비교해 보세요. 마음에 들면 모두 남겨도 돼요.","유사한 사진 찾기", photo(8,"large") + "<b>대표</b>" + grid([8,8,8],"compare")],
    ["휴지통에 보낼 사진만 고르고 ‘휴지통 보내기’를 눌러요.","유사한 사진 찾기", grid([8,8,8],"compare chosen") + "<b>1장 선택</b>" + action("휴지통 보내기")],
    ["선택한 사진 수를 확인한 뒤 휴지통으로 이동을 허용해요.","유사한 사진 찾기", photo(8,"large") + dialog("사진 1장을 휴지통으로 이동할까요?" + touch("허용"))]
  ],
  compress: [
    ["용량을 줄일 사진을 골라요.","사진 용량 줄이기", grid(gallery,"pick")],
    ["원하는 화질을 골라요. 기본값은 ‘균형’이에요.","사진 용량 줄이기", photo(4,"large") + touch("균형 · 추천")],
    ["예상 용량을 확인하고 ‘사진 압축하기’를 눌러요.","사진 용량 줄이기", preview(4,"원본  8 MB") + preview(4,"예상  2 MB") + action("사진 압축하기")],
    ["작은 사본이 생겼어요. 원본도 남기려면 휴지통으로 보내지 마세요.","사진 용량 줄이기", preview(4,"원본") + preview(4,"사본") + dialog("원본을 휴지통으로 보낼까요?" + touch("취소"))]
  ],
  trash: [
    ["갤러리 메뉴에서 휴지통을 열어요.","갤러리", grid(gallery.slice(0,9)) + action("휴지통")],
    ["되살릴 사진을 열어 확인해요.","휴지통", grid([14,7,9]) + photo(14,"large")],
    ["화면 아래 ‘복원’을 눌러요.","휴지통", photo(14,"large") + action("복원")],
    ["원래 위치에서 사진을 확인해요. 영구 삭제한 사진은 복원할 수 없어요.","모든 콘텐츠", grid([14,1,5,4,10,17,3,9,7]) + "<b>✓ 복원 완료</b>"]
  ]
};

const noteSteps = {
  organize: [0, 1, 2, 2],
  lock: [0, 1, 1, 2],
  search: [0, 0, 1, 2],
  similar: [0, 1, 1, 1],
  compress: [0, 0, 1, 2],
  trash: [0, 0, 1, 2]
};

function createPlayer(container, initial) {
  container.classList.add("player");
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

  function show(position) {
    index = position;
    const notes = container.parentElement.querySelectorAll("ol li");
    notes.forEach((item, i) => item.classList.toggle("current-step", i === noteSteps[name][index]));
    finished = false;
    const [label, title, content] = scenes[name][index];
    screen.innerHTML = `<div class="frame"><div class="app-title">‹　${title}</div>${content}</div>`;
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
    paused = true;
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
    similar: "유사", compress: "압축", trash: "복원"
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
    player.dataset.device = kind;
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

  player.insertAdjacentHTML("beforeend", "<small>가상 사진을 사용한 시연</small>");
}
