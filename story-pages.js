const photoStories = {
  tram: {
    title: "모아의 바다 여행",
    pages: [
      ["tram", "해안 전차에서 사진을 찍는 모아", "“전차는 첫날, 등대는 둘째 날!”", "여행이 끝나고 보니 이틀 동안 찍은 사진이 카메라 폴더에 섞여 있습니다."],
      ["@dates", "카메라 폴더와 일별을 선택한 화면", "“하루씩 나눠 놓으면 찾기 쉽겠다.”", "모아는 Jallery의 ‘콘텐츠 자동 정리’에서 사진이 든 폴더와 ‘일별’을 선택합니다."],
      ["@folders", "첫날과 둘째 날의 폴더 미리보기", "“옮기기 전에 한 번 열어 볼까?”", "두 폴더를 확인한 모아가 ‘정리하기’를 누르고 이동을 승인합니다."],
      ["coast", "노을이 지는 바닷가의 빨간 등대", "“여기 있네. 돌아오는 배에서 본 노을!”", "모아는 새로 생긴 둘째 날 폴더에서 등대 사진을 바로 찾았습니다."]
    ]
  },
  haru: {
    title: "하루와 친구들, 등대 앞에서",
    pages: [
      ["haru", "바닷가에서 나란히 웃는 하루와 두 친구", "“내일은 저 등대 앞에서도 찍자!”", "여행 첫날, 세 사람은 파도 소리에 맞춰 셔터를 눌렀습니다."],
      ["stories/haru-1", "돌아오는 기차에서 사진을 찾는 하루", "“다 같이 눈 감은 사진, 어디 갔지?”", "기차에서 한참을 넘겨 겨우 찾은 사진입니다. 다음엔 바로 꺼내 보고 싶습니다."],
      ["@star", "등대 사진 아래 즐겨찾기 별표", "“이 사진엔 별표를 해 둬야지.”", "하루가 Jallery에서 사진 아래 별표를 누르자 별이 노랗게 채워집니다."],
      ["@saved", "즐겨찾기에 담긴 세 친구의 사진", "“이제 사진첩을 다 뒤질 필요가 없네!”", "하루는 목록으로 돌아가 메뉴에서 ‘즐겨찾기’를 엽니다. 표시해 둔 사진이 보입니다."],
      ["stories/haru-2", "등대 앞에서 눈을 감고 웃는 세 친구", "“우리 셋 다 똑같이 웃었네.”", "또렷하게 나온 사진도 많지만, 친구들이 다시 보고 싶어 한 건 이 한 장이었습니다."]
    ]
  },
  moa: {
    title: "모아의 깜짝 선물",
    pages: [
      ["moa", "빨간 리본을 맨 노란 선물 상자를 든 모아", "“리본 묶는 데만 한 시간! 사진으로 남겨야지.”", "모아는 생일 선물을 찍어 두고 상자를 찬장에 숨겼습니다."],
      ["stories/moa-1", "문 쪽을 돌아보며 깜짝 놀란 모아", "“벌써 왔어? 어제 찍은 사진 보여 달라고?”", "상자는 숨겼지만 사진이 남았습니다. 모아는 휴대폰에 화면 잠금이 설정돼 있는지 확인합니다."],
      ["@lock", "선물 사진 아래 자물쇠와 잠금 표시 문구", "“사진 대신 뭐라고 써 둘까?”", "Jallery에서 선물 사진을 열고 자물쇠를 누릅니다. ‘생일 선물’이라고 적고 ‘잠금’을 선택합니다."],
      ["@cover", "사진 대신 생일 선물이라는 글자가 보이는 목록", "“열려면 내가 인증해야 해.”", "Jallery 목록에는 글자만 표시됩니다. 다른 갤러리에서는 원본이 보일 수 있습니다."],
      ["stories/moa-2", "선물을 보고 기뻐하는 친구와 모아", "“짜잔! 이제 보여 줘도 돼. 생일 축하해!”", "친구는 리본을 풀기 전에 모아와 선물 상자를 한 장 더 찍었습니다."]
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
    title: "엄마와 아들, 웃음이 터진 순간",
    pages: [
      ["samples/family-look", "장난스럽게 엄마를 바라보는 아이", "“엄마, 나 안 웃을 수 있어!”", "꽃밭에 돗자리를 펴고 둘만의 웃음 참기 대회가 시작됐습니다."],
      ["stories/family-1", "아이의 콧등에 내려앉은 노란 나비", "“엄마… 코가 간질간질해.”", "그때 노란 나비 한 마리가 살포시 내려앉았습니다."],
      ["stories/family-2", "나비가 날아오르자 엄마와 아이가 함께 웃는 모습", "“푸하하! 엄마도 웃었잖아!”", "나비가 날아오르자 둘 다 웃음을 터뜨렸습니다. 그사이 사진이 세 장 더 찍혔습니다."],
      ["@group", "유사한 사진 찾기에 모인 세 장", "“세 장 다 웃었네! 어떤 게 제일 좋아?”", "엄마가 Jallery의 ‘유사한 사진 찾기’를 열자 비슷한 구도의 사진이 한 그룹에 모입니다."],
      ["@compare", "크게 보면서 표정을 비교하는 사진", "“이건 네가 나를 보고 웃는 사진이네.”", "사진을 길게 누르고 ‘사진 크게 보기’를 선택합니다. 한 장씩 넘기며 표정을 비교합니다."],
      ["samples/family-smile", "두 눈을 감고 활짝 웃는 엄마와 아들", "“다 좋아! 엄마가 다 웃고 있잖아.”", "엄마는 휴지통에 보낼 사진을 고르지 않고 세 장 모두 간직했습니다."]
    ]
  },
  dad: {
    title: "아빠와 딸의 기념사진",
    pages: [
      ["stories/dad-1", "소파에 앉아 아빠를 올려다보는 딸", "“아빠, 우리 웃는 사진 할머니도 보여 드리자.”", "잠들기 전, 딸은 할머니에게 보낼 사진을 직접 골랐습니다."],
      ["dad", "창가에서 마주 보고 웃는 아빠와 딸", "“이 사진은 크게 뽑아서 우리 집에도 두자.”", "사진을 보내기엔 용량이 큽니다. 아빠는 인화할 원본도 남기고 싶습니다."],
      ["@quality", "기념사진과 균형 화질을 선택한 화면", "“먼저 얼마나 작아지는지 볼까?”", "아빠는 Jallery의 ‘사진 용량 줄이기’에서 화질과 사진을 고르고 ‘압축 후 용량 확인하기’를 누릅니다."],
      ["@copy", "압축한 사본과 원본을 남기는 선택", "“작은 사본만 보내고 원본은 남기자.”", "예상 용량을 확인하고 ‘사진 압축하기’를 누릅니다. 압축 후 ‘나중에’를 선택해 원본도 남깁니다."],
      ["stories/dad-2", "아빠 곁에서 잠든 딸", "“너 웃는 게 아빠 어릴 때랑 똑같구나.”", "아빠가 사본을 보내고 할머니의 답장이 도착했을 때, 딸은 벌써 꿈나라였습니다."]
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
  const group = ["family", "samples/family-look", "samples/family-smile"];
  const friends = "stories/haru-2";
  const example = {
    dates: () => row(shot("tram"), "Camera　 ✓") + '<div>' + focus("✓ 일별") + "　월별</div>" + focus("다음 (1개 폴더)"),
    folders: () => "<b>정리할 폴더 미리보기</b>" + row(shot("tram"), "2026-05-04") + row(shot("coast"), "2026-05-05") + focus("정리하기"),
    star: () => view(friends, "favorite_selected"),
    saved: () => row(icon("favorite_selected"), "즐겨찾기") + gallery([friends]) + "<b>즐겨찾기에 추가했습니다</b>",
    lock: () => row(icon("lock_open"), "잠금 썸네일에 표시할 글자") + row(shot("moa"), "생일 선물") + focus("잠금"),
    cover: () => "<b>모든 콘텐츠</b>" + `<div class="example-grid">${shot("gaeul")}<div class="example-cover">${icon("lock")}생일 선물</div>${shot("stories/gaeul-2")}</div>`,
    month: () => row(icon("search_empty"), "5월") + gallery(["gaeul", "stories/gaeul-2", "samples/scene_11"]),
    year: () => row(icon("search_empty"), "2026년 5월") + gallery(["gaeul", "stories/gaeul-2"]),
    group: () => "<b>높은 유사도</b>" + gallery(group) + focus("사진 크게 보기"),
    compare: () => '<div class="example-view">' + shot("family") + '<div>1 / 3</div></div>',
    quality: () => row(shot("dad"), "IMG_0018.jpg　 8 MB") + "<div>높음　" + focus("균형 · 추천") + "　절약</div>" + focus("압축 후 용량 확인하기"),
    copy: () => row(shot("dad"), "8 MB → 2 MB") + "<b>원본을 휴지통으로 보내 저장공간을 확보하시겠습니까?</b>" + focus("나중에")
  };
  const panel = document.createElement("div");
  panel.className = "story-example";
  panel.innerHTML = `<div class="example-title"><img src="assets/app-icon.png" alt="">Jallery<small>예시</small></div>
    <div class="example-body">${example[action]()}</div>`;
  translateTree(panel);
  return panel;
}

function showPhotoStory(card, dialog) {
  const name = card.querySelector(".story-art").dataset.story;
  const {title, pages} = photoStories[name];
  const viewport = dialog.querySelector(".story-window");
  const prev = dialog.querySelector(".story-prev");
  const next = dialog.querySelector(".story-next");
  let index = 0;
  let start;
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
      scene.setAttribute("aria-label", t(alt));
    }
    scene.append(frames[index]);
    viewport.replaceChildren(scene);
    if (!motion.matches) {
      if (!asset.startsWith("@")) {
        const layer = sceneLayer(scene, "ambience");
        layer.setAttribute("aria-hidden", "true");
        if (asset === "stories/haru-1" || asset === "stories/gaeul-school") {
          if (name === "gaeul") layer.classList.add("from-left");
          windowLight(layer);
        } else addAtmosphere(name === "tram" ? "haru" : name, layer, name !== "moa" || asset === "stories/moa-2");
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
    next.textContent = index === pages.length - 1 ? t("마침") : t("다음 ›");
  }

  prev.onclick = () => display(index - 1);
  next.onclick = () => index === pages.length - 1 ? dialog.close() : display(index + 1);
  dialog.onkeydown = event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    display(index + (event.key === "ArrowRight" ? 1 : -1));
  };
  viewport.ontouchstart = event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  };
  viewport.ontouchend = event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    if (Math.abs(dx) > Math.max(36, Math.abs(start.clientY - end.clientY) * 1.5)) display(index + Math.sign(dx));
    start = null;
  };
  const syncMotion = () => display(index);
  motion.addEventListener("change", syncMotion);
  dialog.onclose = () => {
    motion.removeEventListener("change", syncMotion);
    viewport.replaceChildren();
    card.focus({preventScroll: true});
  };
  display(0);
  dialog.showModal();
  dialog.scrollTop = 0;
}
