function devicePreview(topic, step, device) {
  const icon = (key, aim = false) =>
    `<span class="symbol${aim ? " aim" : ""}"><img loading="lazy" alt="" src="assets/ui/${key}.png"></span>`;
  const header = title => `<div class="bar">${icon("arrow_back")}<b>${title}</b>${topic === "search" ? icon("close") : ""}</div>`;
  const galleryBar = () => `<div class="bar gallery-bar">${device === "tablet" ? "" : icon("menu")}<b>모든 콘텐츠</b>${icon("search_empty", topic === "search")}${icon("viewer_more")}</div>`;
  const destinations = [
    ["menu_all_content", "모든 콘텐츠"], ["menu_photo", "사진"], ["video", "동영상"],
    ["menu_folder", "폴더"], ["favorite_selected", "즐겨찾기"], ["organize", "정리"],
    ["menu_trash", "휴지통"], ["menu_settings", "설정"]
  ];
  const row = (text, on = false) => `<div class="entry${on ? " selected" : ""}">${text}<b>${on ? "☑" : "☐"}</b></div>`;
  const button = (text, aim = true) => `<b class="pill${aim ? " aim" : ""}">${text}</b>`;
  const intro = (image, text, action) => `<div class="narrow demo-intro">
    ${icon(image)}${text}${button(action)}</div>`;
  const modal = (title, body, yes) =>
    `<div class="veil"><div class="sheet"><strong>${title}</strong>${body}<div class="pair">취소 ${button(yes)}</div></div></div>`;
  const tile = (id, aim = false) =>
    `<div class="tile${aim ? " aim" : ""}">${id === "cover" ? icon("lock") + "<b>비밀</b>" : photo(id)}</div>`;
  const tiles = (ids, target) => `<div class="tiles">${ids.map(id => tile(id, id === target)).join("")}</div>`;
  const viewer = (id, tool) => {
    const saved = topic === "favorite" && step === 2;
    const actions = ["viewer_edit_light", saved ? "favorite_selected" : "favorite_unselected", "lock_open", "viewer_share", "viewer_trash"];
    const count = topic === "search" ? 6 : gallery.length;
    const bar = `<div class="bar">${icon("arrow_back")}<b>${topic === "lock" ? 3 : gallery.indexOf(id) + 1} / ${count}<span>2026. 5. 5.</span></b>
      ${icon("screen_cast")}${device === "phone" ? icon("screen_rotate") : ""}${icon("viewer_more")}</div>`;
    return `<div class="viewer">${photo(id, "original")}${bar}${saved ? '<div class="favorite-toast">즐겨찾기에 추가했습니다</div>' : ""}<div class="tools">${actions.map(key => icon(key, key === tool)).join("")}</div></div>`;
  };
  const galleryView = (items, target, favorites = false) => {
    const split = items.indexOf(3) + 1;
    const navigation = device === "tablet" ? destinations.map(([key, label]) => `<div>${icon(key)}${label}</div>`).join("") : "";
    const rail = navigation ? `<div class="gallery-rail">${navigation}</div>` : "";
    if (favorites) return `<div class="gallery-layout favorites">${rail}<div><div class="bar">${navigation ? "" : icon("menu")}<b>즐겨찾기</b>${icon("filter")}</div>${tiles(items)}</div></div>`;
    return `<div class="gallery-layout">${rail}<div>${galleryBar()}
      <div class="day">5월 5일</div>${tiles(items.slice(0, split), target)}
      <div class="day">2025년 5월 4일</div>${tiles(items.slice(split), target)}</div></div>`;
  };
  const organize = () => {
    const title = header("콘텐츠 자동 정리");
    if (step === 0) return title + intro("organize_auto",
      "<b>촬영 날짜와 위치로 폴더를 자동으로 만듭니다.</b><span>콘텐츠의 촬영 날짜와 위치 정보를 기준으로 자동 폴더 생성 후 정리합니다.</span>",
      "정리할 콘텐츠 확인하기");
    if (step === 1) return title + `<div class="narrow">
      <div class="pair tabs"><b>정리 필요 2</b>정리된 폴더 0</div>
      ${row("이 탭의 모든 폴더")}${row("Camera　 사진 6", true)}${row("Pictures　 사진 3")}
      <div class="base"><div class="pair split">${button("✓ 일별", false)}월별</div>
      <div class="pair">정리된 폴더로 이동${button("다음 (1개 폴더)")}</div></div></div>`;
    if (step === 4) return header("정리할 폴더 미리보기") +
      `<div class="narrow result"><div class="done">6개의 콘텐츠 정리가 완료되었습니다.</div>${button("완료")}</div>`;
    return header("정리할 폴더 미리보기") + `<div class="narrow"><div class="day">생성될 폴더를 확인하세요.<br>폴더를 누르면 콘텐츠를 확인할 수 있고,<br>길게 누르면 여러 폴더를 선택할 수 있습니다.</div>
      <div class="entry">2026-05-04　 사진 3</div><div class="entry">2026-05-05　 사진 3</div>
      <div class="base">${button("정리하기", step === 2)}</div></div>` +
      (step === 3 ? modal("정리하기", "6개의 콘텐츠를 2개 폴더로 정리합니다.<br>선택한 콘텐츠는 원래 위치에서 Jallery 폴더로 이동됩니다.", "정리하기") : "");
  };
  const compress = () => {
    const title = header("사진 용량 줄이기");
    if (step === 0) return title + intro("organize_compress",
      "<b>화질을 크게 해치지 않으면서 용량이 큰 사진을 찾아 드립니다</b>", "큰 파일 찾기");
    if (step === 4) return title + `<div class="narrow result"><div class="done">총 1개 파일을 압축했습니다.</div>
      기존 8 MB → 2 MB<br><b>원본 영구 삭제 시 약 6 MB 감소됩니다.</b><br><br>원본을 휴지통으로 이동하시겠습니까?
      <div class="pair"><b class="aim">나중에</b>${button("휴지통으로 보내기", false)}</div></div>`;
    const options = step >= 2 ?
      `<div class="estimate">압축 후 용량　 약 2 MB<br>총 절감 용량　 약 6 MB (약 75%)</div><div class="pair">뒤로가기${button("사진 압축하기 (1개)", step === 3)}</div>` :
      `<b>용량이 큰 사진 4개를 찾았습니다</b><div class="hint">압축 후 사진의 품질을 고르고, 압축할 사진을 선택해 주세요.</div><div class="quality">높음 ${button("균형 · 추천", false)} 절약</div>
       화질과 용량을 적절하게 조절합니다${button("압축 후 용량 확인하기", step === 1)}`;
    const files = [18, 10, 7, 1].map((n, i) =>
      row(`<span class="candidate">${photo(n)}IMG_${String(n).padStart(4, "0")}.jpg　 ${[8,7,5,4][i]} MB${!i && step >= 2 ? " → 2 MB" : ""}</span>`, i === 0)).join("");
    const sample = step === 2 ? `<div class="veil"><div class="sheet quality-check">
      <strong>압축 후 화질을 확인해 주세요</strong>
      <div class="sample-pair">
        <div>${photo(18)}<b>원본</b> 8 MB</div><div>${photo(18)}<b>압축본</b> 2 MB</div>
      </div>
      <div class="pair"><span>다른 화질 선택</span>${button("선택한 화질로 계속")}</div>
    </div></div>` : "";
    return title + `<div class="compression"><div>${options}</div><div class="candidates">⊟　전체 선택　 1개 선택됨 · 8 MB${files}</div></div>` + sample;
  };
  const similar = () => {
    const family = [28, 29];
    const selected = family[1];
    if (step === 1) return `<div class="viewer compare">
      <div class="compare-heading"><b>삭제할 사진 1장</b><span>2장</span></div>
      <div class="compare-photos">${family.map(id =>
        `<div class="${id === selected ? "marked" : ""}">${photo(id)}</div>`).join("")}</div>
      <div class="pair">${button("목록으로")}${button("다음 사진 확인하기", false)}</div></div>`;
    const cluster = ids => `<div>
      <div class="cluster-heading"><b>높은 유사도<br>2장 · 6 MB</b>
        <span class="compare-link${step === 0 && ids === family ? " aim" : ""}">${icon("similar_compare")}비교하기</span></div>
      <div class="cluster">${ids.map((id, i) => `<div class="tile${step >= 2 && id === selected ? " marked" : ""}">
        ${photo(id)}${i === 0 ? '<span class="top-pick">대표</span>' : ""}</div>`).join("")}</div></div>`;
    return header("유사한 사진 찾기") +
      `<div class="summary">
        <div class="hint">짧게 누르면 선택/해제, 길게 누르면 크게 보거나 대표 사진으로 정할 수 있습니다.</div>
        ${button("휴지통 보내기", step === 2)}
        ${step >= 2 ? "⊟　전체 선택　 1장 선택됨 · 3 MB" : "☐　전체 선택"}
      </div>
      <div class="groups">${cluster(family)}${cluster([21, 22])}</div>` +
      (step === 3 ? modal("선택한 사진을 휴지통으로 보내시겠습니까?", "선택한 사진 1장을 휴지통으로 이동합니다.<br>영구 삭제 후 약 3 MB의 저장공간을 확보할 수 있습니다.", "휴지통 보내기") : "");
  };
  const search = () => {
    if (!step) return galleryView(gallery);
    if (step === 3) return viewer(5);
    return header(step === 1 ? "5월" : "2026년 5월") +
      `<div class="filters"><b>✓ 전체</b><b>사진</b><b>동영상</b><b>${icon("search_date")}날짜</b><b>${icon("search_location")}위치</b></div>` +
      tiles(step === 1 ? gallery : gallery.slice(0, 6), step === 2 ? 5 : null);
  };
  const favorite = () => {
    if (step === 0) return galleryView(gallery, 23);
    if (step === 3) return galleryView([23], null, true);
    return viewer(23, step === 1 ? "favorite_unselected" : null);
  };
  const lock = () => {
    const gallery = [23, 25, 27, 26, 17, 3, 9, 7, 8, 11, 14, 16];
    if (!step) return galleryView(gallery, 27);
    if (step === 3) return galleryView(gallery.map(id => id === 27 ? "cover" : id));
    return viewer(27, step === 1 ? "lock_open" : null) +
      (step === 2 ? modal("잠금 썸네일에 표시할 글자", "비밀", "잠금") : "");
  };
  return '<div class="frame demo">' + ({organize, compress, similar, search, favorite, lock})[topic]() + '</div>';
}
