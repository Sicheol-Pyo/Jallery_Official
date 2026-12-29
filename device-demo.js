function devicePreview(topic, step) {
  const icon = (key, aim = false) =>
    `<span class="symbol${aim ? " aim" : ""}"><img alt="" src="assets/ui/${key}.png"></span>`;
  const header = (title, menu = false, find = false) =>
    `<div class="bar">${icon(menu ? "menu" : "arrow_back")}<b>${title}</b>${menu && topic !== "trash" ? icon("search", find) : ""}${icon(topic === "search" && step && step < 3 ? "close" : "more_vert")}</div>`;
  const row = (text, on = false) => `<div class="entry${on ? " selected" : ""}">${text}<b>${on ? "☑" : "☐"}</b></div>`;
  const button = (text, aim = true) => `<b class="pill${aim ? " aim" : ""}">${text}</b>`;
  const modal = (title, body, yes) =>
    `<div class="veil"><div class="sheet"><strong>${title}</strong>${body}<div class="pair">취소 ${button(yes)}</div></div></div>`;
  const tile = (id, aim = false) =>
    `<div class="tile${aim ? " aim" : ""}">${id === "cover" ? icon("lock") + "생일 선물" : photo(id)}</div>`;
  const tiles = (ids, target) => `<div class="tiles">${ids.map(id => tile(id, id === target)).join("")}</div>`;
  const viewer = (id, tool) => {
    const actions = tool === "restore" ? ["restore", "viewer_trash"] :
      ["viewer_edit", "favorite_unselected", "lock", "viewer_share", "viewer_trash"];
    return `<div class="viewer">${photo(id, "original")}${header([5, 4, 14].includes(id) ? "2026. 5. 5." : "2026. 5. 4.")}<div class="tools">${actions.map(key => icon(key, key === tool)).join("")}</div></div>`;
  };
  const galleryView = (items, target) => header("모든 콘텐츠", true, topic === "search") +
    `<div class="day">5월 5일</div>${tiles(items.slice(0, items.indexOf(3) + 1), target)}<div class="day">5월 4일</div>${tiles(items.slice(items.indexOf(3) + 1), target)}`;
  const organize = () => {
    const title = header("콘텐츠 자동 정리");
    if (step === 0) return title + `<div class="narrow">
      <div class="pair tabs"><b>정리 필요 2</b>정리된 폴더 0</div>
      ${row("이 탭의 모든 폴더")}${row("Camera　 사진 6", true)}${row("Pictures　 사진 3")}
      <div class="base"><div class="pair split">${button("✓ 일별", false)}월별</div>
      <div class="pair">정리된 폴더로 이동${button("다음 (1개 폴더)")}</div></div></div>`;
    if (step === 3) return title + `<div class="narrow"><div class="done">✓　6개의 콘텐츠 정리가 완료되었습니다.</div>
      ${row("2026-05-04　 사진 3")}${row("2026-05-05　 사진 3")}</div>`;
    return header("정리할 폴더 미리보기") + `<div class="narrow"><div class="day">생성될 폴더를 확인하세요.</div>
      ${row("2026-05-04　 사진 3")}${row("2026-05-05　 사진 3")}
      <div class="base">${button("정리하기", step === 1)}</div></div>` +
      (step === 2 ? modal("정리하기", "6개의 콘텐츠를 2개 폴더로 정리합니다.<br>선택한 콘텐츠는 원래 위치에서 Jallery 폴더로 이동됩니다.", "정리하기") : "");
  };
  const compress = () => {
    const title = header("사진 용량 줄이기");
    if (step === 3) return title + `<div class="narrow"><div class="done">총 1개 파일을 압축했습니다.</div>
      원본을 휴지통으로 보내 저장공간을 확보하시겠습니까?
      <div class="pair">${button("나중에")}휴지통으로 보내기</div></div>`;
    const options = step === 2 ?
      `<div class="estimate">선택한 사진　 1장<br>현재 용량　 8 MB<br>압축 후 용량　 2 MB<br>총 절감 용량　 약 6 MB</div>${button("사진 압축하기 (1개)")}` :
      `<b>용량이 큰 사진 4개를 찾았습니다</b><div class="quality">높음 ${button("균형", false)} 절약</div>
       화질과 용량을 적절하게 조절합니다${button("압축 후 용량 확인하기", step === 1)}`;
    const files = [4, 10, 7, 1].map((n, i) =>
      row(`<span class="candidate${!step && !i ? " aim" : ""}">${photo(n)}IMG_0${n}.jpg　 ${[8,7,5,4][i]} MB</span>`, i === 0)).join("");
    return title + `<div class="compression"><div>${options}</div><div class="candidates">☐　전체 선택　 1개 선택됨${files}</div></div>`;
  };
  const similar = () => {
    if (step === 1) return `<div class="viewer">${photo(8,"original")}<div class="bar">${icon("close")}<b class="counter">1 / 3</b></div><b class="tools">★　대표 사진</b></div>`;
    const cluster = (id, count) => `<div><b>높은 유사도　 ${count}장</b><div class="cluster">${Array.from({length: count}, (_, i) => tile(id, step === 0 && id === 8 && !i)).join("")}</div></div>`;
    return header("유사한 사진 찾기") +
      `<div class="summary">${step >= 2 ? "1장" : "0장"} 선택됨　${button("휴지통 보내기", step === 2)}</div>
      <div class="groups${step >= 2 ? " picked" : ""}">${cluster(8, 3)}${cluster(1, 2)}</div>` +
      (step === 3 ? modal("휴지통", "사진 1장을 휴지통으로 이동할까요?", "허용") : "");
  };
  const search = () => {
    if (!step) return galleryView(gallery);
    if (step === 3) return viewer(5);
    return header(step === 1 ? "5월" : "2026년 5월") +
      `<div class="filters"><b>✓ 전체</b><b>사진</b><b>동영상</b><b>날짜</b><b>위치</b></div>` +
      tiles(step === 1 ? gallery : gallery.slice(0, 6), step === 2 ? 5 : null);
  };
  const lock = () => {
    if (!step) return galleryView(gallery, 4);
    if (step === 3) return galleryView(gallery.map(id => id === 4 ? "cover" : id));
    return viewer(4, step === 1 ? "lock" : null) +
      (step === 2 ? modal("잠금 썸네일에 표시할 글자", "생일 선물", "잠금") : "");
  };
  const trash = () => {
    if (!step) return galleryView([1,5,4,10,17,3,8,11,16]) + `<div class="veil drawer"><div>${icon("menu")} 모든 콘텐츠<br>폴더<br>즐겨찾기<br>${icon("menu_trash", true)} 휴지통</div></div>`;
    if (step === 1) return header("휴지통", true) + '<div class="day">휴지통에 보관 중인 사진 3개 · 동영상 0개</div>' + tiles([14,7,9], 14);
    if (step === 2) return viewer(14, "restore");
    return galleryView([14,1,5,4,10,17,3,8,11,16]);
  };
  return '<div class="frame demo">' + ({organize, compress, similar, search, lock, trash})[topic]() + '</div>';
}
