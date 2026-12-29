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
    ["폴더와 정리 기준 선택", "콘텐츠 자동 정리", preview(1,"카메라") + grid(gallery.slice(0,6)) + action("일별")],
    ["폴더 미리보기", "정리할 폴더 미리보기", preview(1,"2026-05-04") + grid([1,5,4]) + preview(10,"2026-05-05") + grid([10,17,3]) + action("정리하기")],
    ["확인 후 이동", "콘텐츠 자동 정리", grid(gallery.slice(0,6)) + dialog("사진 6장을 이동할까요?" + touch("확인"))],
    ["정리된 사진 확인", "폴더", preview(1,"2026-05-04") + grid([1,5,4]) + preview(10,"2026-05-05") + grid([10,17,3]) + "<b>✓ 사진 6장 이동 완료</b>"]
  ],
  lock: [
    ["사진 열기","모든 콘텐츠", grid(gallery,"pick")],
    ["잠금 누르기","사진", photo(4,"large") + action("잠금")],
    ["표시할 글자 입력","잠금", photo(4,"large") + dialog("잠금 상태에 표시할 글자<br><strong>생일 선물</strong>" + touch("잠금"))],
    ["잠금 확인","모든 콘텐츠", '<div class="photos">' + photo(1) + photo(5) + '<b class="covered">생일 선물</b></div>' + grid([10,17,3,9,7,8]) + "<b>열려면 본인 확인이 필요해요</b>"]
  ],
  search: [
    ["돋보기 누르기","모든 콘텐츠", grid(gallery) + action("검색")],
    ["기억나는 달 입력","콘텐츠 검색", '<div class="query">5월</div>' + grid([1,5,4,10,17,3,9,7,8])],
    ["연도로 좁히기","콘텐츠 검색", '<div class="query">2026년 5월</div>' + grid([1,5,4,10,17,3])],
    ["사진 확인","2026년 5월", photo(5,"large") + "<b>5월 4일</b>" + grid([1,5,4])]
  ],
  similar: [
    ["비슷한 구도 비교","유사한 사진 찾기", grid([8,8,8],"compare") + "<b>높은 유사도</b>"],
    ["남길 사진 확인","유사한 사진 찾기", photo(8,"large") + "<b>대표</b>" + grid([8,8,8],"compare")],
    ["보낼 사진 선택","유사한 사진 찾기", grid([8,8,8],"compare chosen") + "<b>1장 선택</b>" + action("휴지통 보내기")],
    ["선택한 수 확인","유사한 사진 찾기", photo(8,"large") + dialog("사진 1장을 휴지통으로 이동할까요?" + touch("허용"))]
  ],
  compress: [
    ["사진 선택","사진 용량 줄이기", grid(gallery,"pick")],
    ["화질 고르기","사진 용량 줄이기", photo(4,"large") + touch("균형 · 추천")],
    ["예상 용량 확인","사진 용량 줄이기", preview(4,"원본  8 MB") + preview(4,"예상  2 MB") + action("사진 압축하기")],
    ["사본 확인","사진 용량 줄이기", preview(4,"원본") + preview(4,"사본") + dialog("원본을 휴지통으로 보낼까요?" + touch("취소"))]
  ],
  trash: [
    ["휴지통 열기","갤러리", grid(gallery.slice(0,9)) + action("휴지통")],
    ["사진 확인","휴지통", grid([14,7,9]) + photo(14,"large")],
    ["복원 누르기","휴지통", photo(14,"large") + action("복원")],
    ["원래 위치 확인","모든 콘텐츠", grid([14,1,5,4,10,17,3,9,7]) + "<b>✓ 복원 완료</b>"]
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
  const interval = 4000;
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
    caption.textContent = `${index + 1} / ${scenes[name].length}　${label}`;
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
  const notes = document.createElement("div");
  notes.className = "notes";
  const player = document.createElement("div");
  for (const detail of instructions.querySelectorAll("details")) {
    const summary = detail.querySelector("summary");
    const link = document.createElement("a");
    link.dataset.topic = detail.id;
    link.href = "#" + detail.id;
    link.textContent = summary.textContent;
    choices.append(link);
    summary.remove();
    lessons.set(detail.id, detail.innerHTML);
  }
  instructions.replaceChildren(choices, notes, player);
  let load;
  selectTour = id => {
    if (!lessons.has(id)) return;
    for (const link of choices.children) {
      if (link.dataset.topic === id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    notes.innerHTML = lessons.get(id);
    if (load) load(id);
    else load = createPlayer(player, id);
  };
  selectTour("organize");

  player.insertAdjacentHTML("beforeend", "<small>가상 사진을 사용한 시연</small>");
}
