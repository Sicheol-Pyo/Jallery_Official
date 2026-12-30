const photoStories = {
  haru: {
    title: "다시 보고 싶은 그날",
    pages: [
      ["stories/train0", "", "“그때 참 재밌었는데…”", "기차 창밖의 푸른 바다를 보니 지난여름 친구들과 떠난 여행이 떠올랐어요."],
      ["stories/train1", "", "“어? 그 사진이 어디에 있지?”", "푸른 바다 앞에서 셋이 웃던 사진을 한참 찾았어요."],
      ["@star", "", "“찾았다! 별표를 해 둬야지.”", "사진 아래 별표를 눌러 즐겨찾기에 추가했어요."],
      ["@saved", "", "다시 보고 싶을 땐, 즐겨찾기에서", "별표를 표시한 사진과 동영상을 한곳에서 볼 수 있어요."],
      ["stories/train3", "", "“다음 여름에도 같이 가자.”", "소중한 추억이 담긴 사진, Jallery의 즐겨찾기로 언제든 다시 만나보세요."]
    ]
  },
  moa: {
    title: "그 사진은 비밀이야!",
    pages: [
      ["stories/jeweler", "주얼리 숍에서 꽃 목걸이를 고르는 모아", "“이거라면 분명 좋아하겠지?”", "모아는 단짝의 생일 선물로 꽃 목걸이를 샀어요. 보석함을 열고 목걸이만 사진으로 남겼죠."],
      ["stories/gift1", "", "“어? 여기 ‘비밀’은 뭐야?”", "며칠 뒤 카페에서 도쿄 여행 사진을 보던 친구가 손을 멈췄어요."],
      ["stories/gift2", "", "“쉿! 비밀이야.” “더 궁금하잖아!”", "둘은 평소에도 사진을 자주 봐서 모아가 미리 선물 사진을 잠가 뒀어요."],
      ["@lock", "", "모아가 비밀을 지킨 방법", "화면 잠금 설정 후 자물쇠를 누르고 ‘비밀’을 입력해 잠갔어요. Jallery에서 열 때는 인증이 필요해요. 다른 앱에서는 원본이 보일 수 있어요."],
      ["stories/birthday", "친구에게 꽃 목걸이를 선물하는 모아", "“생일 축하해!” “이게 그 비밀이었어?!”", "아직은 보여주고 싶지 않은 사진, Jallery의 사진 잠금으로 나만의 비밀을 간직하세요."]
    ]
  },
  gaeul: {
    title: "가을이의 봄 소풍",
    pages: [
      ["stories/gaeul-school", "학교에서 돌아와 교복 차림으로 사진을 떠올리는 가을이", "“우리 소풍 간 날, 5월 며칠이었지?”", "학교에서 돌아온 가을이는 친구가 호숫가에서 찍어 준 사진을 찾고 있습니다."],
      ["stories/gaeul-2", "소풍 날 분홍 후드를 입고 호수 건너를 바라보는 가을이", "“분홍 꽃이 한창이었는데… 맞아, 5월!”", "그날 입었던 분홍 후드와 호숫가 풍경은 생생한데 정확한 날짜는 기억나지 않습니다."],
      ["@month", "돋보기에서 5월로 검색한 결과", "“날짜를 다 쓰지 않아도 되네?”", "가을이는 Jallery의 돋보기를 누르고 ‘5월’을 입력합니다. 작년 5월 사진도 함께 나옵니다."],
      ["@year", "2026년 5월로 좁힌 검색 결과", "“올해 찍은 것만 보자.”", "‘2026년 5월’로 검색하자 호수 옆에서 찍은 사진이 보입니다."],
      ["gaeul", "분홍 꽃 옆에서 카메라를 보고 웃는 가을이", "“네가 내 이름을 불러서 돌아본 순간이야.”", "가을이는 검색 결과에서 그날의 웃음을 다시 꺼내 봅니다."]
    ]
  },
  family: {
    title: "내가 제일 좋아하는 사진",
    pages: [
      ["samples/family-look", "장난스럽게 엄마를 바라보는 아이", "“엄마, 나 안 웃을 수 있어!”", "꽃밭에 돗자리를 펴고 둘만의 웃음 참기 대회가 시작됐습니다."],
      ["stories/family-1", "아이의 콧등에 내려앉은 노란 나비", "“엄마… 코가 간질간질해.”", "그때 노란 나비 한 마리가 살포시 내려앉았습니다."],
      ["stories/family-2", "나비가 날아오르자 엄마와 아이가 함께 웃는 모습", "“푸하하! 엄마도 웃었잖아!”", "나비가 날아오르자 둘 다 웃음을 터뜨렸어요. 연속 사진에 그 순간이 담겼어요."],
      ["@group", "", "“여섯 장이나 찍혔네! 어떤 게 제일 좋아?”", "‘유사한 사진 찾기’로 비슷한 사진을 한곳에 모아 봤어요."],
      ["stories/picnic1", "", "“엄마는 네가 활짝 웃는 이 사진이 제일 맘에 드는데?”", "엄마가 고른 건 눈이 반달이 되도록 웃는 아들 사진이었어요."],
      ["stories/picnic2", "", "“나는 엄마가 이쁘게 웃는 이 사진이 좋아!”", "아이가 고른 사진 속에서는 엄마가 환하게 웃고 있었어요."],
      ["stories/picnic3", "", "두 장 다 간직하기로 했어요.", "비슷해 보여도 저마다 다른 소중한 순간. Jallery의 유사한 사진 찾기로 마음에 드는 사진을 골라보세요."]
    ]
  },
  dad: {
    title: "아빠의 휴대폰이 가득 찬 이유",
    pages: [
      ["stories/dance0", "", "“아빠! 나 사진 찍어줘!”", "거실에서 춤추던 딸이 두 팔을 활짝 펼쳤어요."],
      ["stories/dance1", "", "“벌써 용량이 다 찼다고?”", "딸이 포즈를 잡은 순간, 저장 공간 부족 알림이 떴어요."],
      ["@growth", "", "“첫돌, 첫걸음… 어떻게 하나를 지우지?”", "처음 품에 안은 겨울부터 지난가을까지, 온통 딸의 사진이에요."],
      ["@quality", "", "“사진 용량을 줄여 볼까?”", "사진과 화질을 고르고 예상 용량을 확인한 뒤 ‘사진 압축하기’를 눌러요."],
      ["@copy", "", "“작게 만든 사진도 확인해 봐야지.”", "압축본을 확인하고 원본 보관 여부를 직접 정해요. 휴지통의 원본이 완전히 삭제돼야 공간이 확보될 수 있어요."],
      ["stories/dance2", "", "“아빠! 예쁘게 찍어줘야 해!”", "나중에 공간을 확보한 아빠는 오늘의 미소도 사진으로 남겼어요."],
      ["stories/dance3", "", "“아빠, 이게 나야?” “그럼!”", "소중한 추억은 간직하고 새로운 추억을 위한 공간을 만들어 보세요. Jallery 사진 용량 줄이기."]
    ]
  }
};

function storyExample(action) {
  const icon = id => `<img alt="" class="example-icon" src="assets/ui/${id}.png">`;
  const shot = id => `<img alt="" src="assets/${id}.webp?v=4">`;
  const focus = label => `<b class="example-choice">${label}</b>`;
  const row = (picture, text) => `<div class="example-row">${picture}<b>${text}</b></div>`;
  const gallery = pictures => `<div class="example-grid">${pictures.map(shot).join("")}</div>`;
  const view = (image, action) => `<div class="example-view">${shot(image)}
    <div>${["viewer_edit_light", "favorite_selected", "lock_open", "viewer_share", "viewer_trash"].map(id =>
      id === action ? focus(icon(id)) : icon(id)).join("")}</div></div>`;
  const group = ["samples/family-look", "family", "stories/picnic0", "stories/picnic1", "stories/picnic2", "stories/family-2"];
  const friends = "haru-hd";
  const example = {
    growth: () => '<div class="example-grid growth">' + Array.from({length: 7}, (_, i) => shot("stories/album" + i)).join("") + '</div>',
    star: () => view(friends, "favorite_selected"),
    saved: () => row(icon("favorite_selected"), "즐겨찾기") + gallery([friends]) + "<b>즐겨찾기에 추가했습니다</b>",
    lock: () => row(icon("lock_open"), "잠금 썸네일에 표시할 글자") + row(shot("stories/necklace"), "비밀") + focus("잠금"),
    cover: () => "<b>모든 콘텐츠</b>" + `<div class="example-grid">${shot("stories/album7")}<div class="example-cover">${icon("lock")}비밀</div>${shot("stories/album8")}</div>`,
    month: () => row(icon("search_empty"), "5월") + gallery(["gaeul", "stories/gaeul-2", "samples/scene_11"]),
    year: () => row(icon("search_empty"), "2026년 5월") + gallery(["gaeul", "stories/gaeul-2"]),
    group: () => "<b>높은 유사도</b>" + gallery(group) + focus("사진 크게 보기"),
    quality: () => row(shot("stories/album3"), "IMG_0018.jpg　 8 MB") + "<div>높음　" + focus("균형 · 추천") + "　절약</div>" + focus("압축 후 용량 확인하기"),
    copy: () => row(shot("stories/album3"), "8 MB → 2 MB") + "<b>원본을 휴지통으로 보내 저장공간을 확보하시겠습니까?</b>" + '<div>' + focus("나중에") + " " + focus("휴지통으로 보내기") + "</div>"
  };
  const panel = document.createElement("div");
  panel.className = "story-example";
  panel.innerHTML = `<div class="example-title"><img src="assets/app-icon.png" alt="">Jallery<small>예시</small></div>
    <div class="example-body">${example[action]()}</div>`;
  translateTree(panel);
  return panel;
}

function showPhotoStory(card, dialog, initial = 0) {
  const name = card.querySelector(".story-art").dataset.story;
  const {title, pages} = photoStories[name];
  const viewport = dialog.querySelector(".story-window");
  const prev = dialog.querySelector(".story-prev");
  const next = dialog.querySelector(".story-next");
  let index = 0;
  let start;
  let touchIndex;
  dialog.dataset.story = name;
  dialog.dataset.topic = card.hash.slice(1);
  const feature = document.querySelector('.choices [data-topic="' + dialog.dataset.topic + '"]').title;
  dialog.querySelector(".story-feature").textContent = feature;
  dialog.querySelector("#story-title").textContent = t(title);
  const frames = pages.map(([asset, alt]) => {
    if (asset.startsWith("@")) return storyExample(asset.slice(1));
    const image = new Image();
    image.src = "assets/" + asset + ".webp?v=4";
    image.alt = t(alt);
    image.draggable = false;
    return image;
  });

  function display(position) {
    if (position < 0 || position >= pages.length) return;
    const direction = Math.sign(position - index);
    index = position;
    const [asset, alt, quote, text] = pages[index];
    const scene = document.createElement("div");
    scene.className = "story-page";
    if (asset.startsWith("@")) {
      scene.setAttribute("role", "group");
      scene.setAttribute("aria-label", t(alt || quote));
    }
    scene.append(frames[index]);
    if (["stories/train0", "stories/train3", "stories/gift1"].includes(asset)) {
      const inset = sceneLayer(scene, "story-inset");
      if (name === "moa") inset.append(storyExample("cover").querySelector(".example-grid"));
      else {
        const memory = new Image();
        memory.src = "assets/haru-hd.webp";
        memory.alt = t("바닷가에서 여행 사진을 찍은 하루와 친구들");
        inset.append(memory);
      }
    }
    if (asset === "stories/jeweler") {
      const inset = sceneLayer(scene, "story-inset necklace-photo");
      inset.innerHTML = '<img src="assets/stories/necklace.webp" alt="">';
    }
    if (asset === "@star") {
      const inset = sceneLayer(scene, "story-inset");
      inset.classList.add("reaction");
      inset.innerHTML = '<img src="assets/stories/train2.webp" alt="">';
    }
    viewport.replaceChildren(scene);
    if (!motion.matches) {
      if (!asset.startsWith("@")) {
        const layer = sceneLayer(scene, "ambience");
        layer.setAttribute("aria-hidden", "true");
        if (asset.startsWith("stories/train") || asset === "stories/gaeul-school") {
          if (name === "gaeul") layer.classList.add("from-left");
          windowLight(layer);
        } else addAtmosphere(name, layer, name !== "moa" || asset === "stories/birthday");
      }
      if (direction) scene.animate([
        {transform: "translateX(" + (direction * 9) + "%)", opacity: .12},
        {transform: "translateX(0)", opacity: 1}
      ], {duration: 320, easing: "ease-out"});
    }
    dialog.querySelector(".story-lines strong").textContent = t(quote);
    const narrative = dialog.querySelector(".story-lines p");
    narrative.textContent = t(text);
    if (!siteLocale) {
      narrative.replaceChildren(...text.split(/(‘[^’]+’[가-힣]*)/g).map(part => {
        if (!part.startsWith("‘")) return part;
        const phrase = document.createElement("span");
        phrase.textContent = part;
        return phrase;
      }));
    }
    dialog.querySelector(".story-count").textContent = (index + 1) + " / " + pages.length;
    prev.disabled = index === 0;
    next.textContent = index === pages.length - 1 ? t("사용법 보기") : t("다음 ›");
  }

  prev.onclick = () => display(index - 1);
  const share = dialog.querySelector(".share-story");
  share.textContent = t("링크 복사");
  share.onclick = async () => {
    const url = location.protocol === "file:"
      ? new URL("../", document.querySelector('meta[property="og:image"]').content)
      : new URL(location.pathname, location.origin);
    url.searchParams.set("lang", document.querySelector(".language select").value);
    url.hash = "story-" + name;
    try {
      await navigator.clipboard.writeText(url.href);
      if (dialog.dataset.story === name) share.textContent = t("복사됨");
    } catch {
      window.prompt(t("링크 복사"), url.href);
    }
  };
  next.onclick = () => {
    if (index < pages.length - 1) return display(index + 1);
    dialog.close();
    const resume = document.querySelector(".story-return");
    resume.hidden = false;
    resume.onclick = () => {
      resume.hidden = true;
      document.querySelector("#stories").scrollIntoView();
      openStory(card, index);
    };
    history.pushState(null, "", card.hash);
    followLink();
  };
  dialog.onkeydown = event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    display(index + (event.key === "ArrowRight" ? 1 : -1));
  };
  viewport.ontouchstart = event => {
    touchIndex = index;
    start = event.touches.length === 1 ? event.touches[0] : null;
  };
  viewport.ontouchend = event => {
    if (!start || touchIndex !== index) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    if (Math.abs(dx) > Math.max(36, Math.abs(start.clientY - end.clientY) * 1.5)) display(index + Math.sign(dx));
    start = null;
  };
  const syncMotion = () => display(index);
  motion.addEventListener("change", syncMotion);
  dialog.addEventListener("close", () => {
    motion.removeEventListener("change", syncMotion);
    if (dialog.open) return;
    viewport.replaceChildren();
    if (location.hash === "#story-" + name) history.replaceState(null, "", "#stories");
    if (!document.querySelector(".choices a:focus")) card.focus({preventScroll: true});
  }, {once: true});
  display(initial);
  dialog.showModal();
  dialog.scrollTop = 0;
}
