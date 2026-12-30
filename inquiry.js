(() => {
  const trigger = document.querySelector("[data-inquiry]");
  if (!trigger || !window.HTMLDialogElement?.prototype.showModal) return;

  const address = trigger.getAttribute("href").slice(7).split("?")[0];
  const categories = [
    {
      title: "오류 신고",
      question: "오류가 발생한 기능을 선택합니다",
      options: ["앱 실행·설치", "갤러리·사진 보기", "콘텐츠 자동 정리", "사진 잠금", "사진 검색", "유사한 사진 찾기", "사진 용량 줄이기", "즐겨찾기", "그 밖의 기능"],
      fields: ["발생한 문제", "문제가 생기기 전까지의 순서", "기대했던 동작", "기기 모델", "Android 버전", "Jallery 버전"]
    },
    {
      title: "기능 제안",
      question: "제안 유형을 선택합니다",
      options: ["새 기능", "기존 기능 개선", "화면·디자인", "접근성"],
      fields: ["제안 내용", "사용하면서 불편했던 점", "원하는 개선 방향"]
    },
    {
      title: "기타 문의",
      question: "문의할 항목을 선택합니다",
      options: ["개인정보 관련 문의", "홈페이지", "제휴·협업", "그 밖의 문의"],
      fields: ["문의 내용", "확인하고 싶은 사항"]
    }
  ];
  for (const item of categories) {
    item.title = t(item.title);
    item.question = t(item.question);
    item.fields = item.fields.map(t);
    item.options = item.options.map(t);
  }
  const dialog = document.createElement("dialog");
  dialog.className = "inquiry";
  dialog.setAttribute("aria-labelledby", "inquiry-heading");
  dialog.innerHTML = `
    <div class="inquiry-head">
      <button type="button" class="return">이전으로</button>
      <span class="step"></span>
      <button type="button" class="dismiss" aria-label="문의 닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
    </div>
    <h2 id="inquiry-heading" tabindex="-1"></h2>
    <div class="options"></div>
    <div class="draft" hidden>
      <div class="destination">받는 사람 <b></b></div>
      <p class="subject"></p>
      <div class="questions"></div>
      <p class="help">필요한 항목만 작성합니다. 비밀번호와 인증번호는 입력하지 않습니다.</p>
      <div class="mail-actions">
        <button type="button" class="copy-mail">양식 복사</button>
        <a class="compose">메일 앱 열기 ↗</a>
      </div>
      <p class="help">메일 앱에서 내용을 확인하고 직접 발송합니다. 앱이 열리지 않으면 양식을 복사해 위 주소로 보낼 수 있습니다.</p>
      <p class="feedback" role="status"></p>
      <textarea class="manual" aria-label="직접 복사할 메일 양식" readonly hidden></textarea>
    </div>`;
  translateTree(dialog);
  document.body.append(dialog);
  const exitPrompt = document.createElement("dialog");
  exitPrompt.className = "inquiry inquiry-exit";
  exitPrompt.setAttribute("aria-labelledby", "inquiry-exit-title");
  exitPrompt.innerHTML = `
    <h2 id="inquiry-exit-title">창을 닫으면 작성한 내용이 사라집니다. 종료하시겠습니까?</h2>
    <div class="exit-actions">
      <button type="button" class="resume" autofocus>계속 작성</button>
      <button type="button" class="discard">종료</button>
    </div>`;
  translateTree(exitPrompt);
  document.body.append(exitPrompt);
  const get = selector => dialog.querySelector(selector);
  const back = get(".return");
  const heading = get("h2");
  const options = get(".options");
  const draft = get(".draft");
  const questions = get(".questions");
  const compose = get(".compose");
  const feedback = get(".feedback");
  const manual = get(".manual");
  const drafts = new Map();
  let category, subject, step, mailBody;

  function updateLink() {
    const values = Array.from(questions.querySelectorAll("textarea, input"), field => field.value);
    drafts.set(subject, values);
    const lines = category.fields.map((label, i) => "【" + label + "】\n" + values[i].trim());
    mailBody = [subject, ...lines].join("\n\n");
    compose.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(mailBody.replace(/\n/g, "\r\n"));
    manual.hidden = true;
    manual.value = "";
    feedback.textContent = compose.href.length > 1900
      ? t("긴 메일은 앱에서 잘릴 수 있습니다. 양식 복사를 권장합니다.") : "";
  }

  function show(page, detail) {
    step = page;
    back.hidden = page === 1;
    get(".step").textContent = t("문의하기") + "　" + page + " / 3";
    heading.textContent = page === 1 ? t("문의 유형을 선택합니다") : page === 2 ? category.question : t("문의 내용을 작성합니다");
    options.hidden = page === 3;
    draft.hidden = page !== 3;
    options.replaceChildren();
    if (page === 3) {
      subject = "[Jallery] " + category.title + " · " + detail;
      get(".subject").textContent = subject;
      get(".destination b").textContent = address;
      const saved = drafts.get(subject);
      questions.replaceChildren();
      category.fields.forEach((label, i) => {
        const group = document.createElement("label");
        group.textContent = label;
        if ([t("Android 버전"), t("Jallery 버전")].includes(label)) group.className = "version";
        const field = document.createElement(i === 0 || label === t("문의 내용") ? "textarea" : "input");
        field.autocomplete = "off";
        field.value = saved?.[i] || "";
        group.append(field);
        questions.append(group);
      });
      updateLink();
    } else {
      const labels = page === 1 ? categories.map(item => item.title) : category.options;
      labels.forEach((label, i) => {
        const choice = document.createElement("button");
        choice.type = "button";
        choice.textContent = label;
        choice.onclick = () => {
          if (page === 1) category = categories[i];
          show(page + 1, label);
        };
        options.append(choice);
      });
    }
    dialog.scrollTop = 0;
    heading.focus({preventScroll: true});
  }

  questions.oninput = updateLink;
  get(".copy-mail").onclick = async () => {
    const text = t("받는 사람") + "  " + address + "\n" + t("제목") + "  " + subject + "\n\n" + mailBody;
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = t("받는 사람과 제목, 내용을 복사했습니다.");
    } catch {
      manual.value = text;
      manual.hidden = false;
      manual.select();
      feedback.textContent = t("아래에서 선택된 내용을 직접 복사할 수 있습니다.");
    }
  };
  back.onclick = () => show(step - 1);
  function requestClose() {
    for (const values of drafts.values()) {
      if (values.some(value => value.trim())) {
        exitPrompt.showModal();
        return;
      }
    }
    dialog.close();
  }
  get(".dismiss").onclick = requestClose;
  dialog.oncancel = event => {
    event.preventDefault();
    requestClose();
  };
  exitPrompt.querySelector(".resume").onclick = () => exitPrompt.close();
  exitPrompt.querySelector(".discard").onclick = () => {
    exitPrompt.close();
    dialog.close();
  };
  dialog.onclose = () => {
    drafts.clear();
    questions.replaceChildren();
    mailBody = manual.value = "";
    compose.removeAttribute("href");
    trigger.focus({preventScroll: true});
  };
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.onclick = event => {
    event.preventDefault();
    dialog.showModal();
    show(1);
  };
})();
