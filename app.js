(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "triet_hoc_quiz_state_v1";

  // Đọc / lưu lịch sử ôn tập trên trình duyệt
  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { wrongIds: [], lessonStats: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    } catch (_) {}
  }

  let savedState = loadSavedState();

  // Trạng thái phiên làm bài hiện tại
  let session = {
    mode: "practice", // "practice" | "exam"
    title: "",
    lessonKey: null,
    items: [], // [{ id, origQuestion, options: [{text, isCorrect}], userChoice: null|idx, locked: bool }]
    submitted: false,
    durationSec: 0,
    remainingSec: 0,
    elapsedSec: 0,
    timerId: null,
    lastConfig: null,
    filter: "all"
  };

  // DOM Elements
  const homeView = document.getElementById("home-view");
  const quizView = document.getElementById("quiz-view");
  const chaptersListEl = document.getElementById("chapters-list");
  const wrongBankBox = document.getElementById("wrong-bank-box");
  const wrongCountEl = document.getElementById("wrong-count");
  const practiceWrongBtn = document.getElementById("practice-wrong-btn");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  const optShuffleQ = document.getElementById("opt-shuffle-q");
  const optShuffleA = document.getElementById("opt-shuffle-a");

  const mixChaptersOptions = document.getElementById("mix-chapters-options");
  const mixCountSelect = document.getElementById("mix-count");
  const mixTimeSelect = document.getElementById("mix-time");
  const mixAvailableInfo = document.getElementById("mix-available-info");
  const startMixPracticeBtn = document.getElementById("start-mix-practice");
  const startMixExamBtn = document.getElementById("start-mix-exam");

  const backHomeBtn = document.getElementById("back-home-btn");
  const quizModeBadge = document.getElementById("quiz-mode-badge");
  const quizTitleEl = document.getElementById("quiz-title");
  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizTimerEl = document.getElementById("quiz-timer");
  const toggleMapBtn = document.getElementById("toggle-map-btn");
  const restartQuizBtn = document.getElementById("restart-quiz-btn");
  const submitExamBtn = document.getElementById("submit-exam-btn");

  const mapPanel = document.getElementById("question-map-panel");
  const legendSelected = document.getElementById("legend-selected");
  const mapGrid = document.getElementById("question-map-grid");

  const resultSummary = document.getElementById("result-summary");
  const filterBar = document.getElementById("filter-bar");
  const questionsListEl = document.getElementById("questions-list");

  // Tiện ích trộn mảng Fisher-Yates
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Kiểm tra câu hỏi có đáp án phụ thuộc vị trí (vd: "Cả A, B, C", "Tất cả...", "Không có đáp án...")
  function hasPositionalOption(options) {
    const pattern = /(cả\s*a,\s*b|tất cả các|không có đáp án|không có phương án)/i;
    return options.some((opt) => pattern.test(opt));
  }

  function suggestExamMinutes(questionCount) {
    return Math.max(10, Math.ceil((questionCount * 45) / 60));
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function recordWrongResult(qId, isCorrect) {
    const set = new Set(savedState.wrongIds || []);
    if (isCorrect) {
      set.delete(qId);
    } else {
      set.add(qId);
    }
    savedState.wrongIds = Array.from(set);
    saveState();
  }

  function updateLessonStat(lessonKey, correctCount, totalCount) {
    if (!lessonKey) return;
    savedState.lessonStats = savedState.lessonStats || {};
    savedState.lessonStats[lessonKey] = {
      correct: correctCount,
      total: totalCount
    };
    saveState();
  }

  // ==================== TRANG CHỦ ====================
  function renderHome() {
    // Hiển thị nút ôn câu từng sai
    const wrongIds = savedState.wrongIds || [];
    if (wrongIds.length > 0) {
      wrongBankBox.hidden = false;
      wrongCountEl.textContent = wrongIds.length;
    } else {
      wrongBankBox.hidden = true;
    }

    // Render danh sách chương và các bài nhỏ
    chaptersListEl.innerHTML = "";
    QUIZ_DATA.chapters.forEach((ch) => {
      const chQuestions = QUIZ_DATA.questions.filter((q) => q.chapter === ch.id);
      const card = document.createElement("div");
      card.className = "chapter-card";

      const header = document.createElement("div");
      header.className = "chapter-header";
      header.innerHTML = `
        <div class="chapter-info">
          <h2>${ch.code}: ${ch.title}</h2>
          <div class="chapter-range">${ch.range}</div>
        </div>
        <div class="chapter-actions">
          <button class="btn btn-outline btn-sm" data-action="ch-practice" data-ch="${ch.id}" type="button">Ôn cả chương</button>
          <button class="btn btn-outline btn-sm" data-action="ch-exam" data-ch="${ch.id}" type="button">Thi cả chương</button>
        </div>
      `;
      card.appendChild(header);

      const lessonsWrap = document.createElement("div");
      lessonsWrap.className = "lessons-list";

      ch.lessons.forEach((les) => {
        const lesQuestions = QUIZ_DATA.questions.filter((q) => q.lesson === les.id);
        const stat = (savedState.lessonStats || {})[les.id];
        let statHtml = "";
        if (stat) {
          const isFull = stat.correct === stat.total;
          statHtml = `<span class="progress-tag ${isFull ? "done" : ""}">Gần nhất: ${stat.correct}/${stat.total}</span>`;
        }

        const row = document.createElement("div");
        row.className = "lesson-row";
        row.innerHTML = `
          <div class="lesson-meta">
            <span class="lesson-title">${les.title}</span>
            <span class="lesson-sub">${les.subtitle} (${lesQuestions.length} câu)</span>
            ${statHtml}
          </div>
          <div class="lesson-buttons">
            <button class="btn btn-primary btn-sm" data-action="les-practice" data-les="${les.id}" type="button">Ôn tập</button>
            <button class="btn btn-accent btn-sm" data-action="les-exam" data-les="${les.id}" type="button">Làm bài thi</button>
          </div>
        `;
        lessonsWrap.appendChild(row);
      });

      card.appendChild(lessonsWrap);
      chaptersListEl.appendChild(card);
    });

    // Render checkbox chọn chương ở tab Trộn câu hỏi (chỉ tạo lần đầu)
    if (!mixChaptersOptions.children.length) {
      QUIZ_DATA.chapters.forEach((ch) => {
        const count = QUIZ_DATA.questions.filter((q) => q.chapter === ch.id).length;
        const label = document.createElement("label");
        label.className = "check-card";
        label.innerHTML = `
          <input type="checkbox" class="mix-ch-cb" value="${ch.id}" checked>
          <span><strong>${ch.code}:</strong> ${ch.title} (${count} câu)</span>
        `;
        label.querySelector("input").addEventListener("change", updateMixInfo);
        mixChaptersOptions.appendChild(label);
      });
      updateMixInfo();
    }
  }

  function getSelectedMixQuestions() {
    const checkedIds = Array.from(document.querySelectorAll(".mix-ch-cb:checked")).map((cb) => cb.value);
    return QUIZ_DATA.questions.filter((q) => checkedIds.includes(q.chapter));
  }

  function updateMixInfo() {
    const pool = getSelectedMixQuestions();
    mixAvailableInfo.textContent = `Kho câu hỏi từ các chương đang chọn: ${pool.length} câu.`;
  }

  // ==================== BẮT ĐẦU PHIÊN LÀM BÀI ====================
  function startQuizSession(config) {
    stopTimer();
    session.lastConfig = config;
    session.mode = config.mode;
    session.title = config.title;
    session.lessonKey = config.lessonKey || null;
    session.submitted = false;
    session.filter = "all";
    session.elapsedSec = 0;

    let list = [...config.questions];
    if (config.shuffleQuestions) {
      list = shuffleArray(list);
    }
    if (config.limit && config.limit < list.length) {
      list = list.slice(0, config.limit);
    }

    session.items = list.map((q) => {
      let opts = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correct
      }));
      if (config.shuffleAnswers && !hasPositionalOption(q.options)) {
        opts = shuffleArray(opts);
      }
      return {
        id: q.id,
        chapter: q.chapter,
        question: q.question,
        note: q.note || "",
        options: opts,
        userChoice: null,
        locked: false
      };
    });

    // Thiết lập đồng hồ cho chế độ Thi
    const minutes = config.examMinutes != null ? config.examMinutes : suggestExamMinutes(session.items.length);
    session.durationSec = session.mode === "exam" ? minutes * 60 : 0;
    session.remainingSec = session.durationSec;

    // Cập nhật giao diện sang màn hình làm bài
    homeView.hidden = true;
    quizView.hidden = false;
    mapPanel.hidden = true;
    resultSummary.hidden = true;

    quizTitleEl.textContent = session.title;
    if (session.mode === "exam") {
      quizModeBadge.textContent = "Làm bài thi";
      quizModeBadge.classList.add("exam");
      submitExamBtn.hidden = false;
      restartQuizBtn.hidden = true;
      legendSelected.hidden = false;
      filterBar.hidden = true;

      if (session.durationSec > 0) {
        quizTimerEl.hidden = false;
        quizTimerEl.classList.remove("urgent");
        quizTimerEl.textContent = `⏱ ${formatTime(session.remainingSec)}`;
        startTimer();
      } else {
        quizTimerEl.hidden = true;
      }
    } else {
      quizModeBadge.textContent = "Ôn tập";
      quizModeBadge.classList.remove("exam");
      submitExamBtn.hidden = true;
      restartQuizBtn.hidden = false;
      quizTimerEl.hidden = true;
      legendSelected.hidden = true;
      filterBar.hidden = false;
    }

    resetFilterButtons();
    renderMapGrid();
    renderQuestionsList();
    updateProgressHeader();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function startTimer() {
    stopTimer();
    session.timerId = setInterval(() => {
      session.elapsedSec++;
      if (session.durationSec > 0) {
        session.remainingSec--;
        quizTimerEl.textContent = `⏱ ${formatTime(Math.max(0, session.remainingSec))}`;
        if (session.remainingSec <= 120) {
          quizTimerEl.classList.add("urgent");
        }
        if (session.remainingSec <= 0) {
          stopTimer();
          alert("Đã hết thời gian làm bài! Hệ thống sẽ tự động nộp bài và chấm điểm.");
          finalizeExam();
        }
      }
    }, 1000);
  }

  function stopTimer() {
    if (session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  // ==================== HIỂN THỊ CÂU HỎI & BẢNG SỐ ====================
  function renderMapGrid() {
    mapGrid.innerHTML = "";
    session.items.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "map-cell";
      btn.id = `map-cell-${idx}`;
      btn.textContent = idx + 1;
      btn.addEventListener("click", () => {
        const card = document.getElementById(`q-card-${idx}`);
        if (card && card.hidden) {
          setFilter("all");
        }
        document.getElementById(`q-card-${idx}`)?.scrollIntoView({ behavior: "smooth" });
      });
      mapGrid.appendChild(btn);
    });
  }

  function updateMapCell(idx) {
    const cell = document.getElementById(`map-cell-${idx}`);
    if (!cell) return;
    cell.className = "map-cell";
    const item = session.items[idx];

    if (session.mode === "practice" || session.submitted) {
      if (item.userChoice === null) {
        if (session.submitted) cell.classList.add("wrong");
      } else if (item.options[item.userChoice].isCorrect) {
        cell.classList.add("correct");
      } else {
        cell.classList.add("wrong");
      }
    } else if (item.userChoice !== null) {
      cell.classList.add("selected");
    }
  }

  function renderQuestionsList() {
    questionsListEl.innerHTML = "";
    session.items.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "q-card";
      card.id = `q-card-${idx}`;

      const head = document.createElement("div");
      head.className = "q-head";
      head.innerHTML = `
        <span class="q-num">Câu ${idx + 1}</span>
        <span class="q-orig">Đề gốc: Câu ${item.id}</span>
      `;
      card.appendChild(head);

      const qText = document.createElement("div");
      qText.className = "q-text";
      qText.textContent = item.question;
      card.appendChild(qText);

      const optsGroup = document.createElement("div");
      optsGroup.className = "options-group";

      item.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "opt-btn";
        btn.innerHTML = `
          <span class="opt-letter">${LETTERS[optIdx]}.</span>
          <span>${opt.text}</span>
        `;
        btn.addEventListener("click", () => handleSelectOption(idx, optIdx));
        optsGroup.appendChild(btn);
      });

      card.appendChild(optsGroup);

      const statusTag = document.createElement("div");
      statusTag.className = "q-status-tag";
      statusTag.id = `q-status-${idx}`;
      statusTag.hidden = true;
      card.appendChild(statusTag);

      if (item.note) {
        const noteEl = document.createElement("div");
        noteEl.className = "q-note";
        noteEl.id = `q-note-${idx}`;
        noteEl.textContent = item.note;
        noteEl.hidden = true;
        card.appendChild(noteEl);
      }

      questionsListEl.appendChild(card);
    });
  }

  function handleSelectOption(qIdx, optIdx) {
    const item = session.items[qIdx];
    if (session.submitted || item.locked) return;

    const card = document.getElementById(`q-card-${qIdx}`);
    const btns = card.querySelectorAll(".opt-btn");

    if (session.mode === "practice") {
      item.userChoice = optIdx;
      item.locked = true;

      const isCorrect = item.options[optIdx].isCorrect;
      recordWrongResult(item.id, isCorrect);

      btns.forEach((b, i) => {
        b.disabled = true;
        if (item.options[i].isCorrect) {
          b.classList.add("correct");
        } else if (i === optIdx) {
          b.classList.add("wrong");
        }
      });

      const noteEl = document.getElementById(`q-note-${qIdx}`);
      if (noteEl) noteEl.hidden = false;

      updateMapCell(qIdx);
      updateProgressHeader();
      applyCardFilter(qIdx);
      checkPracticeFinished();
    } else {
      // Chế độ làm bài thi: cho phép chọn lại trước khi nộp
      item.userChoice = optIdx;
      btns.forEach((b, i) => {
        b.classList.toggle("selected", i === optIdx);
      });
      updateMapCell(qIdx);
      updateProgressHeader();
    }
  }

  function updateProgressHeader() {
    const total = session.items.length;
    if (session.mode === "practice") {
      const answered = session.items.filter((it) => it.locked).length;
      const correct = session.items.filter((it) => it.locked && it.options[it.userChoice]?.isCorrect).length;
      quizProgressText.textContent = `Đúng: ${correct} / ${answered} (Tổng ${total})`;
      if (answered === total && session.lessonKey) {
        updateLessonStat(session.lessonKey, correct, total);
      }
    } else if (!session.submitted) {
      const chosen = session.items.filter((it) => it.userChoice !== null).length;
      quizProgressText.textContent = `Đã chọn: ${chosen} / ${total}`;
    }
  }

  function checkPracticeFinished() {
    const total = session.items.length;
    const answered = session.items.filter((it) => it.locked).length;
    if (answered < total) return;

    const correct = session.items.filter((it) => it.options[it.userChoice]?.isCorrect).length;
    const wrongItems = session.items.filter((it) => !it.options[it.userChoice]?.isCorrect);

    resultSummary.hidden = false;
    resultSummary.innerHTML = `
      <strong>Hoàn thành bài ôn tập!</strong>
      <div class="result-grid">
        <div class="result-stat"><div class="label">Số câu đúng</div><div class="val">${correct} / ${total}</div></div>
        <div class="result-stat"><div class="label">Tỷ lệ đúng</div><div class="val">${Math.round((correct / total) * 100)}%</div></div>
        <div class="result-stat"><div class="label">Số câu sai</div><div class="val">${wrongItems.length}</div></div>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary btn-sm" id="summary-retry-all" type="button">Làm lại bài này</button>
        ${wrongItems.length > 0 ? `<button class="btn btn-danger-outline btn-sm" id="summary-retry-wrong" type="button">Ôn riêng ${wrongItems.length} câu sai</button>` : ""}
      </div>
    `;

    document.getElementById("summary-retry-all")?.addEventListener("click", () => {
      startQuizSession(session.lastConfig);
    });
    document.getElementById("summary-retry-wrong")?.addEventListener("click", () => {
      retryWrongFromCurrentSession();
    });
  }

  // ==================== NỘP BÀI THI & CHẤM ĐIỂM ====================
  function finalizeExam() {
    if (session.submitted) return;
    stopTimer();
    session.submitted = true;
    submitExamBtn.hidden = true;
    restartQuizBtn.hidden = false;
    filterBar.hidden = false;

    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    session.items.forEach((item, idx) => {
      const card = document.getElementById(`q-card-${idx}`);
      const btns = card.querySelectorAll(".opt-btn");
      const statusTag = document.getElementById(`q-status-${idx}`);
      const noteEl = document.getElementById(`q-note-${idx}`);

      const isBlank = item.userChoice === null;
      const isCorrect = !isBlank && item.options[item.userChoice].isCorrect;

      if (isBlank) {
        blankCount++;
        recordWrongResult(item.id, false);
        statusTag.textContent = "Chưa chọn đáp án";
        statusTag.className = "q-status-tag unanswered";
        statusTag.hidden = false;
      } else if (isCorrect) {
        correctCount++;
        recordWrongResult(item.id, true);
      } else {
        wrongCount++;
        recordWrongResult(item.id, false);
      }

      btns.forEach((b, i) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (item.options[i].isCorrect) {
          b.classList.add("correct");
        } else if (i === item.userChoice) {
          b.classList.add("wrong");
        }
      });

      if (noteEl) noteEl.hidden = false;
      updateMapCell(idx);
    });

    const total = session.items.length;
    const score10 = ((correctCount / total) * 10).toFixed(2);
    quizProgressText.textContent = `Điểm: ${score10} / 10 (${correctCount}/${total})`;

    if (session.lessonKey) {
      updateLessonStat(session.lessonKey, correctCount, total);
    }

    const needReviewCount = wrongCount + blankCount;
    resultSummary.hidden = false;
    resultSummary.innerHTML = `
      <strong>Kết quả bài thi: ${session.title}</strong>
      <div class="result-grid">
        <div class="result-stat"><div class="label">Điểm thang 10</div><div class="val">${score10}</div></div>
        <div class="result-stat"><div class="label">Số câu đúng</div><div class="val">${correctCount} / ${total}</div></div>
        <div class="result-stat"><div class="label">Câu sai / Bỏ trống</div><div class="val">${wrongCount} / ${blankCount}</div></div>
        <div class="result-stat"><div class="label">Thời gian làm</div><div class="val">${formatTime(session.elapsedSec)}</div></div>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary btn-sm" id="exam-retry-btn" type="button">Thi lại đề này</button>
        ${needReviewCount > 0 ? `<button class="btn btn-danger-outline btn-sm" id="exam-practice-wrong-btn" type="button">Ôn lại ${needReviewCount} câu sai / bỏ trống</button>` : ""}
      </div>
    `;

    document.getElementById("exam-retry-btn")?.addEventListener("click", () => {
      startQuizSession(session.lastConfig);
    });
    document.getElementById("exam-practice-wrong-btn")?.addEventListener("click", () => {
      retryWrongFromCurrentSession();
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retryWrongFromCurrentSession() {
    const wrongIds = session.items
      .filter((it) => it.userChoice === null || !it.options[it.userChoice].isCorrect)
      .map((it) => it.id);
    const pool = QUIZ_DATA.questions.filter((q) => wrongIds.includes(q.id));
    if (!pool.length) return;

    startQuizSession({
      mode: "practice",
      title: `Ôn lại câu sai (${pool.length} câu)`,
      questions: pool,
      shuffleQuestions: optShuffleQ.checked,
      shuffleAnswers: optShuffleA.checked
    });
  }

  // ==================== BỘ LỌC HIỂN THỊ ====================
  function resetFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === "all");
    });
  }

  function setFilter(filterType) {
    session.filter = filterType;
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filterType);
    });
    session.items.forEach((_, idx) => applyCardFilter(idx));
  }

  function applyCardFilter(idx) {
    const card = document.getElementById(`q-card-${idx}`);
    if (!card) return;
    const item = session.items[idx];

    if (session.filter === "all") {
      card.hidden = false;
      return;
    }

    const isEvaluated = session.mode === "practice" ? item.locked : session.submitted;
    const isCorrect = isEvaluated && item.userChoice !== null && item.options[item.userChoice].isCorrect;

    if (session.filter === "correct") {
      card.hidden = !isCorrect;
    } else if (session.filter === "wrong") {
      card.hidden = isCorrect;
    }
  }

  // ==================== SỰ KIỆN GIAO DIỆN ====================
  // Chuyển tab trên trang chủ
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Bấm vào các bài / chương ở Tab 1
  chaptersListEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "les-practice" || action === "les-exam") {
      const lesId = btn.dataset.les;
      let foundCh = null;
      let foundLes = null;
      for (const ch of QUIZ_DATA.chapters) {
        const l = ch.lessons.find((x) => x.id === lesId);
        if (l) {
          foundCh = ch;
          foundLes = l;
          break;
        }
      }
      if (!foundLes) return;
      const qs = QUIZ_DATA.questions.filter((q) => q.lesson === lesId);
      startQuizSession({
        mode: action === "les-exam" ? "exam" : "practice",
        title: `${foundCh.code} · ${foundLes.title} (${foundLes.subtitle})`,
        lessonKey: lesId,
        questions: qs,
        shuffleQuestions: optShuffleQ.checked,
        shuffleAnswers: optShuffleA.checked
      });
    } else if (action === "ch-practice" || action === "ch-exam") {
      const chId = btn.dataset.ch;
      const ch = QUIZ_DATA.chapters.find((c) => c.id === chId);
      if (!ch) return;
      const qs = QUIZ_DATA.questions.filter((q) => q.chapter === chId);
      startQuizSession({
        mode: action === "ch-exam" ? "exam" : "practice",
        title: `Toàn bộ ${ch.code} (${qs.length} câu)`,
        questions: qs,
        shuffleQuestions: action === "ch-exam" ? true : optShuffleQ.checked,
        shuffleAnswers: optShuffleA.checked
      });
    }
  });

  // Tự động gợi ý thời gian khi đổi số câu trộn
  mixCountSelect.addEventListener("change", () => {
    const val = mixCountSelect.value;
    const mapTime = { "20": "15", "40": "30", "50": "45", "60": "45", "100": "60", "all": "90" };
    if (mapTime[val]) mixTimeSelect.value = mapTime[val];
  });

  // Bắt đầu trộn câu hỏi (Ôn tập hoặc Thi)
  function handleStartMix(mode) {
    const pool = getSelectedMixQuestions();
    if (!pool.length) {
      alert("Vui lòng chọn ít nhất 1 chương để trộn câu hỏi!");
      return;
    }
    const rawCount = mixCountSelect.value;
    const limit = rawCount === "all" ? pool.length : Math.min(parseInt(rawCount, 10), pool.length);
    const examMinutes = parseInt(mixTimeSelect.value, 10);

    const checkedCodes = QUIZ_DATA.chapters
      .filter((ch) => document.querySelector(`.mix-ch-cb[value="${ch.id}"]`)?.checked)
      .map((ch) => ch.code.replace("Chương ", ""))
      .join(", ");

    startQuizSession({
      mode,
      title: `Đề trộn Chương ${checkedCodes} (${limit} câu)`,
      questions: pool,
      limit,
      examMinutes,
      shuffleQuestions: true,
      shuffleAnswers: optShuffleA.checked
    });
  }

  startMixPracticeBtn.addEventListener("click", () => handleStartMix("practice"));
  startMixExamBtn.addEventListener("click", () => handleStartMix("exam"));

  // Ôn lại kho câu từng sai trên trang chủ
  practiceWrongBtn.addEventListener("click", () => {
    const wrongIds = savedState.wrongIds || [];
    const pool = QUIZ_DATA.questions.filter((q) => wrongIds.includes(q.id));
    if (!pool.length) return;
    startQuizSession({
      mode: "practice",
      title: `Ôn lại câu từng sai (${pool.length} câu)`,
      questions: pool,
      shuffleQuestions: optShuffleQ.checked,
      shuffleAnswers: optShuffleA.checked
    });
  });

  clearHistoryBtn.addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ lịch sử tiến độ và danh sách câu từng sai?")) return;
    savedState = { wrongIds: [], lessonStats: {} };
    saveState();
    renderHome();
  });

  // Điều hướng trên màn hình làm bài
  backHomeBtn.addEventListener("click", () => {
    if (session.mode === "exam" && !session.submitted) {
      if (!confirm("Bạn đang làm bài thi chưa nộp. Bạn có chắc muốn thoát về Trang chủ?")) return;
    }
    stopTimer();
    quizView.hidden = true;
    homeView.hidden = false;
    renderHome();
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  toggleMapBtn.addEventListener("click", () => {
    mapPanel.hidden = !mapPanel.hidden;
  });

  restartQuizBtn.addEventListener("click", () => {
    if (session.lastConfig) {
      startQuizSession(session.lastConfig);
    }
  });

  submitExamBtn.addEventListener("click", () => {
    const unanswered = session.items.filter((it) => it.userChoice === null).length;
    if (unanswered > 0) {
      if (!confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay?`)) {
        return;
      }
    }
    finalizeExam();
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  // Khởi chạy lần đầu
  renderHome();
})();
