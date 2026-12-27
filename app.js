/**
 * EXAM-WORK · Lógica principal de la aplicación
 * 100% vanilla JS, sin dependencias externas, compatible con file:// y GitHub Pages (PWA).
 * Flujo directo: 1. Curso → 2. Asignatura → 3. Temario → 4. Configurar → Examen.
 */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    HISTORY: "exam_work_history_v1",
    THEME: "exam_work_theme_v1"
  };

  const LETTERS = ["A", "B", "C", "D"];
  const QUESTION_COUNTS = [5, 10, 15, 20, 50, 100, "all"];

  const CURRICULUM = window.EXAM_WORK_CURRICULUM || { courses: [] };
  const ALL_QUESTIONS = Array.isArray(window.EXAM_WORK_QUESTIONS)
    ? window.EXAM_WORK_QUESTIONS
    : [];

  // Índices precalculados para consultas O(1) sobre todo el banco de preguntas
  const QUESTIONS_BY_COURSE = new Map();
  const QUESTIONS_BY_SUBJECT = new Map();
  const QUESTIONS_BY_TOPIC = new Map();

  ALL_QUESTIONS.forEach((q) => {
    const cKey = q.courseId;
    const sKey = `${q.courseId}|${q.subjectId}`;
    const tKey = `${q.courseId}|${q.subjectId}|${q.topicId}`;

    if (!QUESTIONS_BY_COURSE.has(cKey)) QUESTIONS_BY_COURSE.set(cKey, []);
    QUESTIONS_BY_COURSE.get(cKey).push(q);

    if (!QUESTIONS_BY_SUBJECT.has(sKey)) QUESTIONS_BY_SUBJECT.set(sKey, []);
    QUESTIONS_BY_SUBJECT.get(sKey).push(q);

    if (!QUESTIONS_BY_TOPIC.has(tKey)) QUESTIONS_BY_TOPIC.set(tKey, []);
    QUESTIONS_BY_TOPIC.get(tKey).push(q);
  });

  // Iconos SVG inline por asignatura (sin dependencias externas ni emojis)
  const SUBJECT_ICONS = {
    book: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    calculator: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="8" x2="8" y1="10" y2="10"/><line x1="12" x2="12" y1="10" y2="10"/><line x1="16" x2="16" y1="10" y2="10"/><line x1="8" x2="8" y1="14" y2="14"/><line x1="12" x2="12" y1="14" y2="14"/><line x1="16" x2="16" y1="14" y2="18"/><line x1="8" x2="12" y1="18" y2="18"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    landmark: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    languages: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    music: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    activity: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>',
    flask: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    scale: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>'
  };

  // Estado central de la aplicación
  const state = {
    view: "builder", // 'builder' | 'exam' | 'results' | 'history'
    step: 1, // 1: Curso, 2: Asignatura, 3: Temario, 4: Configuración
    selectedCourseId: null,
    selectedSubjectId: null,
    selectedTopicIds: new Set(),
    examType: "mixed", // 'test' | 'short' | 'mixed'
    questionCount: 10, // 5 | 10 | 15 | 20 | 'all'
    activeExam: null,
    lastResult: null,
    breakdownFilter: "all", // 'all' | 'wrong' | 'correct'
    historyFilterCourse: "all",
    historyFilterSubject: "all",
    deferredInstallPrompt: null,
    swReady: false
  };

  // Referencias DOM fijas
  const dom = {
    main: document.getElementById("app-main"),
    brandHomeBtn: document.getElementById("brand-home-btn"),
    navPracticeBtn: document.getElementById("nav-practice-btn"),
    navHistoryBtn: document.getElementById("nav-history-btn"),
    historyCountBadge: document.getElementById("history-count-badge"),
    installPwaBtn: document.getElementById("install-pwa-btn"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    offlineStatusPill: document.getElementById("offline-status-pill"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalTitle: document.getElementById("modal-title"),
    modalMessage: document.getElementById("modal-message"),
    modalActions: document.getElementById("modal-actions"),
    toastRegion: document.getElementById("toast-region")
  };

  // =========================================================================
  // Utilidades generales y normalización de respuestas
  // =========================================================================
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /**
   * Normalización flexible para respuestas cortas:
   * - Ignora espacios al principio y al final (y espacios múltiples internos)
   * - Ignora mayúsculas y minúsculas
   * - Elimina tildes y marcas diacríticas mediante normalización Unicode NFD
   * - Ignora puntos finales sobrantes
   */
  function normalizeAnswer(raw) {
    return String(raw ?? "")
      .trim()
      .replace(/[\u2212\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s*=\s*/g, "=")
      .replace(/\.+$/, "")
      .trim();
  }

  function formatInt(n) {
    const num = Math.round(Number(n));
    if (!Number.isFinite(num)) return String(n);
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function normalizeNumericForm(norm) {
    if (/^[+-]?\d+[.,]\d+$/.test(norm)) {
      return norm.replace(",", ".");
    }
    return norm;
  }

  function isShortAnswerCorrect(userInput, question) {
    const normUser = normalizeAnswer(userInput);
    if (!normUser) {
      return false;
    }
    const normUserNum = normalizeNumericForm(normUser);

    const candidates = [question.answer].concat(
      Array.isArray(question.acceptedAnswers) ? question.acceptedAnswers : []
    );

    return candidates.some((candidate) => {
      const normCand = normalizeAnswer(candidate);
      if (!normCand) return false;
      return normUser === normCand || normUserNum === normalizeNumericForm(normCand);
    });
  }

  function formatScore(score) {
    const num = Number(score);
    if (!Number.isFinite(num)) return "0,0";
    return num.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1").replace(".", ",");
  }

  function getGradeInfo(score) {
    if (score >= 9) return { label: "Sobresaliente", cls: "grade-high" };
    if (score >= 7) return { label: "Notable", cls: "grade-high" };
    if (score >= 6) return { label: "Bien", cls: "grade-mid" };
    if (score >= 5) return { label: "Suficiente", cls: "grade-mid" };
    return { label: "Necesita repaso", cls: "grade-low" };
  }

  function getExamTypeLabel(type) {
    if (type === "test") return "Solo tipo test";
    if (type === "short") return "Solo respuesta corta";
    return "Mixto (test + corta)";
  }

  function formatDateEs(isoDate) {
    try {
      const d = new Date(isoDate);
      return d.toLocaleString("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_err) {
      return String(isoDate || "");
    }
  }

  // =========================================================================
  // Acceso seguro a currículo y banco de preguntas
  // =========================================================================
  function getCourse(courseId) {
    return CURRICULUM.courses.find((c) => c.id === courseId) || null;
  }

  function getSubject(courseId, subjectId) {
    const course = getCourse(courseId);
    if (!course) return null;
    return course.subjects.find((s) => s.id === subjectId) || null;
  }

  function getSubjectTopics(courseId, subjectId) {
    const subject = getSubject(courseId, subjectId);
    return subject && Array.isArray(subject.topics) ? subject.topics : [];
  }

  function getTopicTitleById(courseId, subjectId, topicId) {
    const found = getSubjectTopics(courseId, subjectId).find((t) => t.id === topicId);
    return found ? found.title : "Tema general";
  }

  function countQuestionsForCourse(courseId) {
    const list = QUESTIONS_BY_COURSE.get(courseId);
    return list ? list.length : 0;
  }

  function getQuestionsForSubject(courseId, subjectId) {
    return QUESTIONS_BY_SUBJECT.get(`${courseId}|${subjectId}`) || [];
  }

  function getQuestionsForTopic(courseId, subjectId, topicId) {
    return QUESTIONS_BY_TOPIC.get(`${courseId}|${subjectId}|${topicId}`) || [];
  }

  function getFilteredPool(overrideType) {
    const type = overrideType || state.examType;
    const subjectQs = getQuestionsForSubject(state.selectedCourseId, state.selectedSubjectId);
    return subjectQs.filter((q) => {
      if (!state.selectedTopicIds.has(q.topicId)) return false;
      if (type === "mixed") return true;
      return q.type === type;
    });
  }

  // =========================================================================
  // Almacenamiento local (Historial y Tema)
  // =========================================================================
  function loadHistory() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.HISTORY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveHistory(entries) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(entries));
      updateHistoryBadge(entries.length);
      return true;
    } catch (_err) {
      showToast("No se pudo guardar en localStorage (almacenamiento restringido).");
      return false;
    }
  }

  function appendHistoryEntry(entry) {
    const entries = loadHistory();
    entries.unshift(entry);
    saveHistory(entries);
  }

  function deleteHistoryEntry(entryId) {
    const entries = loadHistory().filter((item) => item.id !== entryId);
    saveHistory(entries);
    render();
    showToast("Registro eliminado del historial.");
  }

  function clearAllHistory() {
    saveHistory([]);
    state.historyFilterCourse = "all";
    state.historyFilterSubject = "all";
    render();
    showToast("Historial borrado correctamente.");
  }

  function updateHistoryBadge(count) {
    const total = typeof count === "number" ? count : loadHistory().length;
    if (total > 0) {
      dom.historyCountBadge.textContent = String(total);
      dom.historyCountBadge.hidden = false;
    } else {
      dom.historyCountBadge.hidden = true;
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.THEME);
    } catch (_err) {
      saved = null;
    }

    // Por defecto modo claro para lucir el fondo difuminado blanco → azul claro
    const theme = saved === "dark" || saved === "light" ? saved : "light";
    applyTheme(theme, false);
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    dom.themeIconSun.hidden = isDark;
    dom.themeIconMoon.hidden = !isDark;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#0b1120" : "#2563eb");
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEYS.THEME, theme);
      } catch (_err) {
        // Ignorar si localStorage no está disponible
      }
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark", true);
  }

  // =========================================================================
  // Modal accesible y notificaciones breves (Toast)
  // =========================================================================
  let activeModalClose = null;

  function openModal({ title, message, actions }) {
    dom.modalTitle.textContent = title;
    dom.modalMessage.textContent = message;
    dom.modalActions.innerHTML = "";

    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn ${act.variant || "btn-secondary"}`;
      btn.textContent = act.label;
      btn.addEventListener("click", () => {
        closeModal();
        if (typeof act.onClick === "function") {
          act.onClick();
        }
      });
      dom.modalActions.appendChild(btn);
    });

    dom.modalBackdrop.hidden = false;
    const firstBtn = dom.modalActions.querySelector("button:last-child");
    if (firstBtn) firstBtn.focus();

    activeModalClose = () => closeModal();
  }

  function closeModal() {
    dom.modalBackdrop.hidden = true;
    activeModalClose = null;
  }

  function showToast(message) {
    dom.toastRegion.innerHTML = "";
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    dom.toastRegion.appendChild(toast);

    window.setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 2800);
  }

  function guardActiveExam(action) {
    if (state.view !== "exam" || !state.activeExam) {
      action();
      return;
    }

    openModal({
      title: "¿Salir del examen en curso?",
      message:
        "Si sales ahora perderás las respuestas actuales de esta prueba y no se guardará en tu historial.",
      actions: [
        { label: "Seguir en el examen", variant: "btn-secondary" },
        {
          label: "Salir del examen",
          variant: "btn-danger",
          onClick: () => {
            state.activeExam = null;
            action();
          }
        }
      ]
    });
  }

  // =========================================================================
  // Navegación del flujo paso a paso (1. Curso → 2. Asignatura → 3. Temario → 4. Configurar)
  // =========================================================================
  function goHome() {
    guardActiveExam(() => {
      state.view = "builder";
      state.step = 1;
      state.selectedCourseId = null;
      state.selectedSubjectId = null;
      state.selectedTopicIds = new Set();
      render();
      scrollToTop();
    });
  }

  function selectCourse(courseId) {
    guardActiveExam(() => {
      state.view = "builder";
      state.selectedCourseId = courseId;
      state.selectedSubjectId = null;
      state.selectedTopicIds = new Set();
      state.step = 2;
      render();
      scrollToTop();
    });
  }

  function selectSubject(subjectId) {
    state.selectedSubjectId = subjectId;
    const topics = getSubjectTopics(state.selectedCourseId, subjectId);
    state.selectedTopicIds = new Set(topics.map((t) => t.id));
    state.step = 3;
    render();
    scrollToTop();
  }

  function goToStep(stepNum) {
    if (stepNum < 1 || stepNum > 4) return;
    if (stepNum === 1) {
      state.selectedCourseId = null;
      state.selectedSubjectId = null;
      state.selectedTopicIds = new Set();
    } else if (stepNum === 2) {
      state.selectedSubjectId = null;
      state.selectedTopicIds = new Set();
    }
    state.view = "builder";
    state.step = stepNum;
    render();
    scrollToTop();
  }

  function openHistoryView() {
    guardActiveExam(() => {
      state.view = "history";
      render();
      scrollToTop();
    });
  }

  function openPracticeView() {
    if (state.view === "exam") return;
    state.view = "builder";
    if (!state.selectedCourseId) {
      state.step = 1;
    }
    render();
    scrollToTop();
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // Motor de examen, corrección y repaso de fallos
  // =========================================================================
  function buildExamQuestions(rawQuestions) {
    return shuffleArray(rawQuestions).map((q) => {
      if (q.type === "test") {
        const taggedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        return {
          ...q,
          shuffledOptions: shuffleArray(taggedOptions)
        };
      }
      return { ...q };
    });
  }

  function startNewExam() {
    const pool = getFilteredPool();
    if (pool.length === 0) {
      showToast("No hay preguntas disponibles con la selección actual.");
      return;
    }

    const limit =
      state.questionCount === "all"
        ? pool.length
        : Math.min(Number(state.questionCount), pool.length);

    const prepared = buildExamQuestions(pool).slice(0, limit);
    const course = getCourse(state.selectedCourseId);
    const subject = getSubject(state.selectedCourseId, state.selectedSubjectId);
    const chosenTopicTitles = getSubjectTopics(course.id, subject.id)
      .filter((t) => state.selectedTopicIds.has(t.id))
      .map((t) => t.title);

    state.activeExam = {
      isReview: false,
      courseId: course.id,
      courseName: course.name,
      subjectId: subject.id,
      subjectName: subject.name,
      topicTitles: chosenTopicTitles,
      examType: state.examType,
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      currentIndex: 0
    };

    state.view = "exam";
    render();
    scrollToTop();
  }

  function startReviewMistakesExam() {
    if (!state.lastResult) return;
    const wrongOriginalQuestions = state.lastResult.items
      .filter((item) => !item.isCorrect)
      .map((item) => item.originalQuestion);

    if (wrongOriginalQuestions.length === 0) {
      showToast("¡No tienes fallos que repasar en este examen!");
      return;
    }

    const prepared = buildExamQuestions(wrongOriginalQuestions);
    state.activeExam = {
      isReview: true,
      courseId: state.lastResult.courseId,
      courseName: state.lastResult.courseName,
      subjectId: state.lastResult.subjectId,
      subjectName: state.lastResult.subjectName,
      topicTitles: state.lastResult.topicTitles,
      examType: state.lastResult.examType,
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      currentIndex: 0
    };

    state.view = "exam";
    render();
    scrollToTop();
  }

  function isQuestionAnswered(exam, index) {
    const ans = exam.answers[index];
    const q = exam.questions[index];
    if (q.type === "test") {
      return typeof ans === "number";
    }
    return typeof ans === "string" && ans.trim().length > 0;
  }

  function requestFinishExam() {
    const exam = state.activeExam;
    if (!exam) return;

    const unanswered = exam.questions.reduce(
      (acc, _q, idx) => acc + (isQuestionAnswered(exam, idx) ? 0 : 1),
      0
    );

    if (unanswered > 0) {
      openModal({
        title: "¿Finalizar con preguntas sin responder?",
        message: `Te ${unanswered === 1 ? "queda 1 pregunta" : `quedan ${unanswered} preguntas`} sin contestar. Las preguntas en blanco contarán como fallos en la nota final.`,
        actions: [
          { label: "Revisar respuestas", variant: "btn-secondary" },
          {
            label: "Corregir ahora",
            variant: "btn-primary",
            onClick: () => finishAndGradeExam()
          }
        ]
      });
    } else {
      finishAndGradeExam();
    }
  }

  function finishAndGradeExam() {
    const exam = state.activeExam;
    if (!exam) return;

    let correctCount = 0;
    let unansweredCount = 0;

    const items = exam.questions.map((q, idx) => {
      const userAns = exam.answers[idx];
      const topicTitle = getTopicTitleById(exam.courseId, exam.subjectId, q.topicId);

      if (q.type === "test") {
        const correctOptIdx = q.shuffledOptions.findIndex((o) => o.isCorrect);
        const correctOpt = q.shuffledOptions[correctOptIdx];
        const correctAnswerDisplay = `${LETTERS[correctOptIdx]}) ${correctOpt.text}`;

        if (typeof userAns !== "number") {
          unansweredCount += 1;
          return {
            index: idx,
            type: "test",
            topicTitle,
            question: q.question,
            isCorrect: false,
            isUnanswered: true,
            userAnswerDisplay: "Sin responder",
            correctAnswerDisplay,
            explanation: q.explanation,
            originalQuestion: q
          };
        }

        const chosenOpt = q.shuffledOptions[userAns];
        const isCorrect = Boolean(chosenOpt && chosenOpt.isCorrect);
        if (isCorrect) correctCount += 1;

        return {
          index: idx,
          type: "test",
          topicTitle,
          question: q.question,
          isCorrect,
          isUnanswered: false,
          userAnswerDisplay: `${LETTERS[userAns]}) ${chosenOpt.text}`,
          correctAnswerDisplay,
          explanation: q.explanation,
          originalQuestion: q
        };
      }

      const textAns = typeof userAns === "string" ? userAns.trim() : "";
      if (!textAns) {
        unansweredCount += 1;
        return {
          index: idx,
          type: "short",
          topicTitle,
          question: q.question,
          isCorrect: false,
          isUnanswered: true,
          userAnswerDisplay: "Sin responder",
          correctAnswerDisplay: q.answer,
          explanation: q.explanation,
          originalQuestion: q
        };
      }

      const isCorrect = isShortAnswerCorrect(textAns, q);
      if (isCorrect) correctCount += 1;

      return {
        index: idx,
        type: "short",
        topicTitle,
        question: q.question,
        isCorrect,
        isUnanswered: false,
        userAnswerDisplay: textAns,
        correctAnswerDisplay: q.answer,
        explanation: q.explanation,
        originalQuestion: q
      };
    });

    const total = items.length;
    const score = total > 0 ? Math.round((correctCount / total) * 1000) / 100 : 0;
    const nowIso = new Date().toISOString();

    const resultRecord = {
      id: `ew_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: nowIso,
      courseId: exam.courseId,
      courseName: exam.courseName,
      subjectId: exam.subjectId,
      subjectName: exam.subjectName,
      topicTitles: exam.topicTitles,
      examType: exam.examType,
      isReview: exam.isReview,
      score,
      correct: correctCount,
      total
    };

    appendHistoryEntry(resultRecord);

    state.lastResult = {
      ...resultRecord,
      wrongCount: total - correctCount,
      unansweredCount,
      items
    };
    state.breakdownFilter = "all";
    state.activeExam = null;
    state.view = "results";

    render();
    scrollToTop();
    showToast("Examen corregido y guardado en tu historial.");
  }

  // =========================================================================
  // Renderizado de barra superior y vistas
  // =========================================================================
  function updateTopbarState() {
    const quickBtns = document.querySelectorAll("[data-quick-course]");
    quickBtns.forEach((btn) => {
      const id = btn.getAttribute("data-quick-course");
      const activeCourseId =
        state.view === "exam" && state.activeExam
          ? state.activeExam.courseId
          : state.view === "results" && state.lastResult
          ? state.lastResult.courseId
          : state.selectedCourseId;
      btn.classList.toggle("active", id === activeCourseId);
    });

    const isHistory = state.view === "history";
    dom.navPracticeBtn.classList.toggle("active", !isHistory);
    dom.navHistoryBtn.classList.toggle("active", isHistory);
    if (isHistory) {
      dom.navHistoryBtn.setAttribute("aria-current", "page");
      dom.navPracticeBtn.removeAttribute("aria-current");
    } else {
      dom.navPracticeBtn.setAttribute("aria-current", "page");
      dom.navHistoryBtn.removeAttribute("aria-current");
    }
  }

  function render() {
    updateTopbarState();
    updateHistoryBadge();

    if (state.view === "builder") {
      renderBuilderView();
    } else if (state.view === "exam") {
      renderExamView();
    } else if (state.view === "results") {
      renderResultsView();
    } else if (state.view === "history") {
      renderHistoryView();
    }
  }

  function renderStepperHtml() {
    const course = getCourse(state.selectedCourseId);
    const subject = getSubject(state.selectedCourseId, state.selectedSubjectId);

    const steps = [
      { num: 1, label: course ? course.shortName : "Curso" },
      { num: 2, label: subject ? subject.shortName : "Asignatura" },
      { num: 3, label: "Temario" },
      { num: 4, label: "Configurar" }
    ];

    const parts = steps.map((s, idx) => {
      const isCurrent = state.step === s.num;
      const isDone = state.step > s.num;
      const disabled = !isDone && !isCurrent;
      const cls = isCurrent ? "current" : isDone ? "done" : "";
      const sep = idx < steps.length - 1 ? '<span class="step-sep" aria-hidden="true">›</span>' : "";
      return `
        <button type="button" class="step-chip ${cls}" data-goto-step="${s.num}" ${disabled ? "disabled" : ""}>
          <span class="step-chip-num">${isDone ? "✓" : s.num}</span>
          <span>${escapeHtml(s.label)}</span>
        </button>
        ${sep}
      `;
    });

    return `<nav class="stepper" aria-label="Progreso de configuración del examen">${parts.join("")}</nav>`;
  }

  function renderBuilderView() {
    let bodyHtml = "";
    if (state.step === 1) bodyHtml = renderStep1Courses();
    else if (state.step === 2) bodyHtml = renderStep2Subjects();
    else if (state.step === 3) bodyHtml = renderStep3Topics();
    else if (state.step === 4) bodyHtml = renderStep4Config();

    dom.main.innerHTML = `
      <section class="view-panel">
        ${state.step > 1 ? renderStepperHtml() : ""}
        ${bodyHtml}
      </section>
    `;

    bindBuilderEvents();
  }

  function renderStep1Courses() {
    const totalQuestions = ALL_QUESTIONS.length;
    const cardsHtml = CURRICULUM.courses
      .map((course) => {
        const qCount = countQuestionsForCourse(course.id);
        const hasQuestions = qCount > 0;
        const badgeHtml = hasQuestions
          ? `<span class="badge badge-success">${formatInt(qCount)} preguntas listas</span>`
          : `<span class="badge badge-warning">En construcción</span>`;

        return `
          <button type="button" class="select-card ${hasQuestions ? "select-card-highlight" : "select-card-muted"}" data-select-course="${escapeHtml(course.id)}">
            <div class="course-card-header">
              <span class="course-level-tag">${escapeHtml(course.name)}</span>
              ${badgeHtml}
            </div>
            <p class="card-desc">${escapeHtml(course.description)}</p>
            <div class="card-footer-meta">
              <span>${course.subjects.length} asignaturas obligatorias</span>
              <span>Elegir →</span>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <div class="hero-header">
        <div class="hero-logo-wrap">
          <svg class="brand-logo" viewBox="0 0 128 128" width="68" height="68" aria-hidden="true">
            <rect x="4" y="4" width="120" height="120" rx="28" class="logo-tile"/>
            <path d="M 31 18 H 87 L 105 36 V 102 C 105 106.4 101.4 110 97 110 H 31 C 26.6 110 23 106.4 23 102 V 26 C 23 21.6 26.6 18 31 18 Z" class="logo-paper"/>
            <path d="M 87 18 V 30 C 87 33.3 89.7 36 93 36 H 105 Z" class="logo-fold"/>
            <g class="logo-lines" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="33" y1="29" x2="71" y2="29" class="logo-header-line" stroke-width="2.6"/>
              <rect x="33" y="38.5" width="7.5" height="7.5" rx="1.8"/>
              <path d="M 34.8 42.3 L 36.4 44 L 39 40.3" class="logo-check" stroke-width="1.9"/>
              <line x1="46" y1="42.3" x2="93" y2="42.3"/>
              <rect x="33" y="53.5" width="7.5" height="7.5" rx="1.8"/>
              <line x1="46" y1="57.3" x2="90" y2="57.3"/>
              <rect x="33" y="68.5" width="7.5" height="7.5" rx="1.8"/>
              <line x1="46" y1="72.3" x2="94" y2="72.3"/>
              <rect x="33" y="87" width="7.5" height="7.5" rx="1.8"/>
              <path d="M 34.8 90.8 L 36.4 92.5 L 39 88.8" class="logo-check" stroke-width="1.9"/>
              <line x1="46" y1="90.8" x2="84" y2="90.8"/>
              <line x1="72" y1="101.5" x2="94" y2="101.5"/>
            </g>
            <g class="logo-ew-halo" fill="none" stroke-width="12.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M 52 53 H 37 V 81 H 52 M 37 67 H 49.5"/>
              <path d="M 61 53 L 67 81 L 76 60.5 L 85 81 L 91 53"/>
            </g>
            <g class="logo-ew" fill="none" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M 52 53 H 37 V 81 H 52 M 37 67 H 49.5"/>
              <path d="M 61 53 L 67 81 L 76 60.5 L 85 81 L 91 53"/>
            </g>
          </svg>
        </div>
        <div>
          <h1 class="hero-title">Prepara tus exámenes de la ESO a tu ritmo</h1>
          <p class="hero-subtitle">
            Elige curso, asignatura y los temas concretos que quieres repasar. Sin temporizador, con corrección automática explicada y 100% sin conexión.
          </p>
          <div class="hero-badges">
            <span class="badge badge-primary">${escapeHtml(CURRICULUM.region)} · ${escapeHtml(CURRICULUM.framework)}</span>
            <span class="badge">${formatInt(totalQuestions)} preguntas cargadas</span>
            <span class="badge">Sin temporizador</span>
          </div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2 class="section-title">1. Selecciona tu curso</h2>
          <p class="section-subtitle">Puedes cambiar de curso en cualquier momento desde la barra superior.</p>
        </div>
      </div>

      <div class="card-grid card-grid-courses">
        ${cardsHtml}
      </div>
    `;
  }

  function renderStep2Subjects() {
    const course = getCourse(state.selectedCourseId);
    if (!course) return renderStep1Courses();

    const cardsHtml = course.subjects
      .map((subject) => {
        const subjectQs = getQuestionsForSubject(course.id, subject.id);
        const qCount = subjectQs.length;
        const totalTopics = Array.isArray(subject.topics) ? subject.topics.length : 0;
        const iconSvg = SUBJECT_ICONS[subject.icon] || SUBJECT_ICONS.book;
        const statusBadge =
          qCount > 0
            ? `<span class="badge badge-success">${formatInt(qCount)} preguntas</span>`
            : `<span class="badge badge-warning">En construcción</span>`;

        return `
          <button type="button" class="select-card subject-card ${qCount === 0 ? "select-card-muted" : ""}" style="--subject-accent:${escapeHtml(subject.accent)}" data-select-subject="${escapeHtml(subject.id)}">
            <span class="subject-accent-bar" aria-hidden="true"></span>
            <div class="subject-card-top">
              <span class="subject-icon-box" aria-hidden="true">${iconSvg}</span>
              ${statusBadge}
            </div>
            <h3 class="subject-name">${escapeHtml(subject.name)}</h3>
            <div class="card-footer-meta">
              <span>${totalTopics} temas disponibles</span>
              <span>Elegir temario →</span>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">2. Elige una asignatura obligatoria de ${escapeHtml(course.name)}</h1>
          <p class="section-subtitle">Currículo oficial de la ${escapeHtml(CURRICULUM.region)} (${escapeHtml(CURRICULUM.framework)}).</p>
        </div>
        <button type="button" class="btn btn-secondary" data-goto-step="1">← Cambiar curso</button>
      </div>

      <div class="card-grid card-grid-subjects">
        ${cardsHtml}
      </div>
    `;
  }

  function renderStep3Topics() {
    const course = getCourse(state.selectedCourseId);
    const subject = getSubject(state.selectedCourseId, state.selectedSubjectId);
    if (!course || !subject) return renderStep2Subjects();

    const topics = getSubjectTopics(course.id, subject.id);
    const allSubjectQuestions = getQuestionsForSubject(course.id, subject.id);
    const selectedQuestionsCount = getFilteredPool("mixed").length;
    const allChecked = topics.length > 0 && topics.every((t) => state.selectedTopicIds.has(t.id));

    const constructionBanner =
      allSubjectQuestions.length === 0
        ? `
          <div class="construction-banner" role="status">
            <div class="construction-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
              </svg>
            </div>
            <div>
              <h3>Banco de preguntas en construcción</h3>
              <p>
                El temario oficial de <strong>${escapeHtml(course.name)} · ${escapeHtml(subject.name)}</strong> ya está listo, pero todavía no hay preguntas cargadas para estos temas.
              </p>
              <p>
                Puedes añadir preguntas fácilmente editando <code>data/</code> (ver instrucciones en <code>README.md</code>) o practicar ahora mismo con las asignaturas con banco completo de <strong>1º ESO</strong>.
              </p>
              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
                <button type="button" class="btn btn-primary btn-sm" data-select-course="1eso">Practicar en 1º ESO</button>
                <button type="button" class="btn btn-secondary btn-sm" data-goto-step="2">Elegir otra asignatura</button>
              </div>
            </div>
          </div>
        `
        : "";

    const itemsHtml = topics
      .map((topic) => {
        const topicQs = getQuestionsForTopic(course.id, subject.id, topic.id);
        const testN = topicQs.filter((q) => q.type === "test").length;
        const shortN = topicQs.filter((q) => q.type === "short").length;
        const isChecked = state.selectedTopicIds.has(topic.id);

        const metaStr =
          topicQs.length > 0
            ? `${topicQs.length} preguntas disponibles (${testN} tipo test · ${shortN} respuesta corta)`
            : "Sin preguntas cargadas todavía";

        return `
          <label class="topic-item ${isChecked ? "checked" : ""}">
            <input type="checkbox" class="topic-checkbox" data-topic-toggle="${escapeHtml(topic.id)}" ${isChecked ? "checked" : ""}>
            <span class="topic-item-body">
              <span class="topic-item-title">${escapeHtml(topic.title)}</span>
              <span class="topic-item-meta">${escapeHtml(metaStr)}</span>
            </span>
            ${
              topicQs.length > 0
                ? `<span class="badge badge-primary">${topicQs.length}</span>`
                : `<span class="badge">0</span>`
            }
          </label>
        `;
      })
      .join("");

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">3. Selecciona el temario a evaluar</h1>
          <p class="section-subtitle">
            ${escapeHtml(course.name)} · <strong>${escapeHtml(subject.name)}</strong>
          </p>
        </div>
        <button type="button" class="btn btn-secondary" data-goto-step="2">← Cambiar asignatura</button>
      </div>

      ${constructionBanner}

      <div class="surface-card">
        <div class="topics-toolbar">
          <div>
            <strong>${state.selectedTopicIds.size} de ${topics.length}</strong> temas marcados
            <span class="badge ${selectedQuestionsCount > 0 ? "badge-success" : "badge-warning"}" style="margin-left:8px;">
              ${formatInt(selectedQuestionsCount)} preguntas seleccionadas
            </span>
          </div>
          <button type="button" id="toggle-all-topics-btn" class="btn btn-secondary btn-sm">
            ${allChecked ? "Deseleccionar todos" : "Seleccionar todos"}
          </button>
        </div>

        <div class="topic-list">${itemsHtml}</div>
      </div>

      <div class="step-actions-bar">
        <button type="button" class="btn btn-secondary" data-goto-step="2">← Volver</button>
        <button type="button" id="to-config-btn" class="btn btn-primary btn-lg" ${selectedQuestionsCount === 0 ? "disabled" : ""}>
          Configurar examen →
        </button>
      </div>
    `;
  }

  function renderStep4Config() {
    const course = getCourse(state.selectedCourseId);
    const subject = getSubject(state.selectedCourseId, state.selectedSubjectId);
    if (!course || !subject) return renderStep1Courses();

    const poolMixed = getFilteredPool("mixed");
    const poolTest = getFilteredPool("test");
    const poolShort = getFilteredPool("short");

    if (state.examType === "test" && poolTest.length === 0 && poolMixed.length > 0) {
      state.examType = "mixed";
    } else if (state.examType === "short" && poolShort.length === 0 && poolMixed.length > 0) {
      state.examType = "mixed";
    }

    const activePool = getFilteredPool();
    const effectiveCount =
      state.questionCount === "all"
        ? activePool.length
        : Math.min(Number(state.questionCount), activePool.length);

    const typeChoices = [
      {
        id: "mixed",
        title: "Mixto (ambas)",
        sub: `${poolMixed.length} disponibles`,
        disabled: poolMixed.length === 0
      },
      {
        id: "test",
        title: "Solo tipo test",
        sub: `${poolTest.length} disponibles`,
        disabled: poolTest.length === 0
      },
      {
        id: "short",
        title: "Solo respuesta corta",
        sub: `${poolShort.length} disponibles`,
        disabled: poolShort.length === 0
      }
    ];

    const typeHtml = typeChoices
      .map(
        (tc) => `
        <button type="button" class="choice-tile ${state.examType === tc.id ? "active" : ""}" data-exam-type="${tc.id}" ${tc.disabled ? "disabled" : ""}>
          <span class="choice-tile-title">${escapeHtml(tc.title)}</span>
          <span class="choice-tile-sub">${escapeHtml(tc.sub)}</span>
        </button>
      `
      )
      .join("");

    const countHtml = QUESTION_COUNTS.map((val) => {
      const label = val === "all" ? `Todas (${formatInt(activePool.length)})` : String(val);
      const isActive = state.questionCount === val;
      return `
        <button type="button" class="count-pill-btn ${isActive ? "active" : ""}" data-question-count="${val}">
          ${escapeHtml(label)}
        </button>
      `;
    }).join("");

    const adjustNotice =
      state.questionCount !== "all" && Number(state.questionCount) > activePool.length
        ? `<div class="info-note info-note-warn">Hay ${activePool.length} preguntas disponibles para esta combinación: el examen incluirá todas ellas en orden aleatorio.</div>`
        : `<div class="info-note">Sin temporizador: tómate el tiempo que necesites. Las preguntas y opciones tipo test se mezclan aleatoriamente en cada intento.</div>`;

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">4. Configura tu examen</h1>
          <p class="section-subtitle">Ajusta el formato y el número de preguntas antes de empezar.</p>
        </div>
        <button type="button" class="btn btn-secondary" data-goto-step="3">← Editar temario</button>
      </div>

      <div class="config-layout">
        <div class="surface-card">
          <div class="config-block">
            <span class="config-label">Tipo de preguntas</span>
            <div class="option-grid">
              ${typeHtml}
            </div>
          </div>

          <div class="config-block">
            <span class="config-label">Número de preguntas</span>
            <div class="count-pills">
              ${countHtml}
            </div>
          </div>

          <div class="config-block">
            <span class="config-label">Ritmo de la prueba</span>
            <div class="badge badge-primary">Sin temporizador · Corrección detallada al finalizar</div>
          </div>
        </div>

        <aside class="summary-card" aria-label="Resumen del examen">
          <h2 class="summary-title">Resumen de la prueba</h2>
          <ul class="summary-list">
            <li><span class="summary-key">Curso</span><span class="summary-val">${escapeHtml(course.name)}</span></li>
            <li><span class="summary-key">Asignatura</span><span class="summary-val">${escapeHtml(subject.shortName)}</span></li>
            <li><span class="summary-key">Temas incluidos</span><span class="summary-val">${state.selectedTopicIds.size}</span></li>
            <li><span class="summary-key">Modalidad</span><span class="summary-val">${escapeHtml(getExamTypeLabel(state.examType))}</span></li>
            <li><span class="summary-key">Preguntas a realizar</span><span class="summary-val">${effectiveCount}</span></li>
          </ul>

          ${adjustNotice}

          <button type="button" id="start-exam-btn" class="btn btn-primary btn-lg" style="width:100%;" ${effectiveCount === 0 ? "disabled" : ""}>
            Empezar examen
          </button>
        </aside>
      </div>
    `;
  }

  function bindBuilderEvents() {
    dom.main.querySelectorAll("[data-goto-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = Number(btn.getAttribute("data-goto-step"));
        goToStep(step);
      });
    });

    dom.main.querySelectorAll("[data-select-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCourse(btn.getAttribute("data-select-course"));
      });
    });

    dom.main.querySelectorAll("[data-select-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectSubject(btn.getAttribute("data-select-subject"));
      });
    });

    dom.main.querySelectorAll("[data-topic-toggle]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const id = checkbox.getAttribute("data-topic-toggle");
        if (checkbox.checked) {
          state.selectedTopicIds.add(id);
        } else {
          state.selectedTopicIds.delete(id);
        }
        renderBuilderView();
      });
    });

    const toggleAllBtn = document.getElementById("toggle-all-topics-btn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const topics = getSubjectTopics(state.selectedCourseId, state.selectedSubjectId);
        const allSelected = topics.every((t) => state.selectedTopicIds.has(t.id));
        if (allSelected) {
          state.selectedTopicIds = new Set();
        } else {
          state.selectedTopicIds = new Set(topics.map((t) => t.id));
        }
        renderBuilderView();
      });
    }

    const toConfigBtn = document.getElementById("to-config-btn");
    if (toConfigBtn) {
      toConfigBtn.addEventListener("click", () => {
        state.step = 4;
        renderBuilderView();
        scrollToTop();
      });
    }

    dom.main.querySelectorAll("[data-exam-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examType = btn.getAttribute("data-exam-type");
        renderBuilderView();
      });
    });

    dom.main.querySelectorAll("[data-question-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = btn.getAttribute("data-question-count");
        state.questionCount = raw === "all" ? "all" : Number(raw);
        renderBuilderView();
      });
    });

    const startBtn = document.getElementById("start-exam-btn");
    if (startBtn) {
      startBtn.addEventListener("click", () => startNewExam());
    }
  }

  // =========================================================================
  // Vista de Examen Activo
  // =========================================================================
  function renderExamView() {
    const exam = state.activeExam;
    if (!exam) {
      goHome();
      return;
    }

    const idx = exam.currentIndex;
    const total = exam.questions.length;
    const q = exam.questions[idx];
    const topicTitle = getTopicTitleById(exam.courseId, exam.subjectId, q.topicId);
    const answeredCount = exam.questions.reduce(
      (acc, _item, i) => acc + (isQuestionAnswered(exam, i) ? 1 : 0),
      0
    );
    const progressPct = Math.round(((idx + 1) / total) * 100);

    const dotsHtml = exam.questions
      .map((_item, i) => {
        const isCurrent = i === idx;
        const answered = isQuestionAnswered(exam, i);
        const cls = isCurrent ? "current" : answered ? "answered" : "";
        return `<button type="button" class="q-dot ${cls}" data-jump-q="${i}" aria-label="Ir a la pregunta ${i + 1}${answered ? " (respondida)" : ""}">${i + 1}</button>`;
      })
      .join("");

    let inputAreaHtml = "";
    if (q.type === "test") {
      const currentAns = exam.answers[idx];
      inputAreaHtml = `
        <div class="test-options" role="radiogroup" aria-label="Opciones de respuesta">
          ${q.shuffledOptions
            .map((opt, optIdx) => {
              const selected = currentAns === optIdx;
              return `
                <button type="button" class="test-option-btn ${selected ? "selected" : ""}" role="radio" aria-checked="${selected}" data-select-option="${optIdx}">
                  <span class="option-letter">${LETTERS[optIdx]}</span>
                  <span class="option-label">${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      const currentVal = typeof exam.answers[idx] === "string" ? exam.answers[idx] : "";
      inputAreaHtml = `
        <div class="short-answer-wrap">
          <label for="short-answer-field" class="config-label" style="margin-bottom:4px;">Tu respuesta</label>
          <input
            type="text"
            id="short-answer-field"
            class="short-answer-input"
            value="${escapeHtml(currentVal)}"
            placeholder="${escapeHtml(q.placeholder || "Escribe tu respuesta aquí...")}"
            autocomplete="off"
          >
          <p class="short-answer-hint">
            Corrección flexible: no importa si usas mayúsculas, espacios sobrantes o tildes. Pulsa Enter para avanzar.
          </p>
        </div>
      `;
    }

    const isFirst = idx === 0;
    const isLast = idx === total - 1;

    dom.main.innerHTML = `
      <section class="view-panel exam-container">
        <div class="exam-header-bar">
          <div class="exam-meta-left">
            <span class="badge badge-primary">${escapeHtml(exam.courseName)}</span>
            <span class="badge">${escapeHtml(exam.subjectName)}</span>
            ${exam.isReview ? '<span class="badge badge-warning">Repaso de fallos</span>' : ""}
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge">Sin temporizador</span>
            <button type="button" id="exit-exam-btn" class="btn btn-ghost btn-sm">Salir</button>
          </div>
        </div>

        <div class="exam-progress-wrap">
          <div class="exam-progress-top">
            <span>Pregunta ${idx + 1} de ${total}</span>
            <span>${answeredCount} de ${total} respondidas</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:${progressPct}%;"></div>
          </div>
          <div class="q-nav-dots" aria-label="Navegador de preguntas">
            ${dotsHtml}
          </div>
        </div>

        <article class="question-card">
          <div class="question-card-meta">
            <span class="badge">${escapeHtml(topicTitle)}</span>
            <span class="badge badge-primary">${q.type === "test" ? "Tipo test (A–D)" : "Respuesta corta"}</span>
          </div>
          <h1 class="question-text">${escapeHtml(q.question)}</h1>
          ${inputAreaHtml}
        </article>

        <div class="exam-footer-nav">
          <button type="button" id="prev-q-btn" class="btn btn-secondary" ${isFirst ? "disabled" : ""}>
            ← Anterior
          </button>

          <div class="exam-footer-right">
            ${
              !isLast
                ? `<button type="button" id="finish-early-btn" class="btn btn-ghost">Finalizar examen</button>
                   <button type="button" id="next-q-btn" class="btn btn-primary">Siguiente →</button>`
                : `<button type="button" id="finish-exam-btn" class="btn btn-primary btn-lg">Finalizar y corregir examen</button>`
            }
          </div>
        </div>
      </section>
    `;

    bindExamEvents();
  }

  function bindExamEvents() {
    const exam = state.activeExam;
    if (!exam) return;

    const exitBtn = document.getElementById("exit-exam-btn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        guardActiveExam(() => {
          state.view = "builder";
          state.step = 4;
          render();
        });
      });
    }

    dom.main.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        exam.currentIndex = Number(btn.getAttribute("data-jump-q"));
        renderExamView();
      });
    });

    dom.main.querySelectorAll("[data-select-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const optIdx = Number(btn.getAttribute("data-select-option"));
        exam.answers[exam.currentIndex] = optIdx;
        renderExamView();
      });
    });

    const shortField = document.getElementById("short-answer-field");
    if (shortField) {
      shortField.focus();
      const len = shortField.value.length;
      shortField.setSelectionRange(len, len);

      shortField.addEventListener("input", () => {
        exam.answers[exam.currentIndex] = shortField.value;
        const answeredCount = exam.questions.reduce(
          (acc, _item, i) => acc + (isQuestionAnswered(exam, i) ? 1 : 0),
          0
        );
        const topSpan = dom.main.querySelector(".exam-progress-top span:last-child");
        if (topSpan) {
          topSpan.textContent = `${answeredCount} de ${exam.questions.length} respondidas`;
        }
      });

      shortField.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (exam.currentIndex < exam.questions.length - 1) {
            exam.currentIndex += 1;
            renderExamView();
          } else {
            requestFinishExam();
          }
        }
      });
    }

    const prevBtn = document.getElementById("prev-q-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (exam.currentIndex > 0) {
          exam.currentIndex -= 1;
          renderExamView();
        }
      });
    }

    const nextBtn = document.getElementById("next-q-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (exam.currentIndex < exam.questions.length - 1) {
          exam.currentIndex += 1;
          renderExamView();
        }
      });
    }

    const finishBtn = document.getElementById("finish-exam-btn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => requestFinishExam());
    }

    const finishEarlyBtn = document.getElementById("finish-early-btn");
    if (finishEarlyBtn) {
      finishEarlyBtn.addEventListener("click", () => requestFinishExam());
    }
  }

  // =========================================================================
  // Vista de Resultados y Desglose
  // =========================================================================
  function renderResultsView() {
    const res = state.lastResult;
    if (!res) {
      goHome();
      return;
    }

    const grade = getGradeInfo(res.score);
    const filteredItems = res.items.filter((item) => {
      if (state.breakdownFilter === "wrong") return !item.isCorrect;
      if (state.breakdownFilter === "correct") return item.isCorrect;
      return true;
    });

    const breakdownHtml =
      filteredItems.length > 0
        ? filteredItems
            .map((item) => {
              const statusBadge = item.isCorrect
                ? '<span class="badge badge-success">Correcta</span>'
                : item.isUnanswered
                ? '<span class="badge badge-warning">Sin responder</span>'
                : '<span class="badge badge-danger">Incorrecta</span>';

              return `
                <article class="breakdown-card ${item.isCorrect ? "is-correct" : "is-wrong"}">
                  <div class="breakdown-header">
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                      <strong>Pregunta ${item.index + 1}</strong>
                      <span class="badge">${escapeHtml(item.topicTitle)}</span>
                      <span class="badge">${item.type === "test" ? "Tipo test" : "Respuesta corta"}</span>
                    </div>
                    ${statusBadge}
                  </div>

                  <p class="breakdown-question">${escapeHtml(item.question)}</p>

                  <div class="answer-compare">
                    <div class="answer-box ${item.isCorrect ? "correct-box" : "wrong-box"}">
                      <span class="answer-box-label">Tu respuesta</span>
                      <span class="answer-box-value">${escapeHtml(item.userAnswerDisplay)}</span>
                    </div>
                    <div class="answer-box correct-box">
                      <span class="answer-box-label">Respuesta correcta</span>
                      <span class="answer-box-value">${escapeHtml(item.correctAnswerDisplay)}</span>
                    </div>
                  </div>

                  <div class="explanation-box">
                    <strong>Explicación:</strong> ${escapeHtml(item.explanation)}
                  </div>
                </article>
              `;
            })
            .join("")
        : `<div class="empty-state"><p style="margin:0;">No hay preguntas en este filtro.</p></div>`;

    const reviewBtnHtml =
      res.wrongCount > 0
        ? `<button type="button" id="review-mistakes-btn" class="btn btn-primary">Repasar solo los fallos (${res.wrongCount})</button>`
        : `<span class="badge badge-success" style="padding:10px 14px; font-size:0.86rem;">¡Pleno! 0 fallos que repasar</span>`;

    dom.main.innerHTML = `
      <section class="view-panel">
        <div class="results-hero">
          <div class="score-showcase">
            <div class="score-circle ${grade.cls}" aria-label="Nota final ${formatScore(res.score)} sobre 10">
              <span class="score-number">${formatScore(res.score)}</span>
              <span class="score-denom">/ 10</span>
            </div>
            <div class="results-summary-text">
              <h1>${escapeHtml(grade.label)}${res.isReview ? " · Repaso completado" : ""}</h1>
              <p>
                ${escapeHtml(res.courseName)} · <strong>${escapeHtml(res.subjectName)}</strong>
              </p>
              <div class="results-stats-row">
                <span class="badge badge-success">${res.correct} aciertos</span>
                <span class="badge badge-danger">${res.wrongCount} fallos</span>
                <span class="badge">${res.total} preguntas totales</span>
              </div>
            </div>
          </div>

          <div class="results-actions">
            ${reviewBtnHtml}
            <button type="button" id="new-exam-btn" class="btn btn-secondary">Nuevo examen</button>
            <button type="button" id="results-history-btn" class="btn btn-ghost">Ver historial</button>
          </div>
        </div>

        <div class="section-header" style="margin-bottom:14px;">
          <div>
            <h2 class="section-title">Desglose pregunta por pregunta</h2>
            <p class="section-subtitle">Revisa cada respuesta y su explicación para afianzar el temario.</p>
          </div>
          <div class="filter-tabs" role="tablist" aria-label="Filtrar preguntas del desglose">
            <button type="button" class="filter-tab ${state.breakdownFilter === "all" ? "active" : ""}" data-breakdown-filter="all">Todas (${res.total})</button>
            <button type="button" class="filter-tab ${state.breakdownFilter === "wrong" ? "active" : ""}" data-breakdown-filter="wrong">Fallos (${res.wrongCount})</button>
            <button type="button" class="filter-tab ${state.breakdownFilter === "correct" ? "active" : ""}" data-breakdown-filter="correct">Aciertos (${res.correct})</button>
          </div>
        </div>

        <div class="breakdown-list">
          ${breakdownHtml}
        </div>

        <div class="step-actions-bar" style="margin-top:28px;">
          <button type="button" id="new-exam-bottom-btn" class="btn btn-secondary">← Configurar nuevo examen</button>
          ${
            res.wrongCount > 0
              ? `<button type="button" id="review-mistakes-bottom-btn" class="btn btn-primary">Repasar solo los fallos (${res.wrongCount})</button>`
              : ""
          }
        </div>
      </section>
    `;

    bindResultsEvents();
  }

  function bindResultsEvents() {
    const reviewIds = ["review-mistakes-btn", "review-mistakes-bottom-btn"];
    reviewIds.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", () => startReviewMistakesExam());
    });

    const newExamIds = ["new-exam-btn", "new-exam-bottom-btn"];
    newExamIds.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          state.view = "builder";
          state.step = state.selectedCourseId ? 2 : 1;
          render();
          scrollToTop();
        });
      }
    });

    const histBtn = document.getElementById("results-history-btn");
    if (histBtn) {
      histBtn.addEventListener("click", () => openHistoryView());
    }

    dom.main.querySelectorAll("[data-breakdown-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.breakdownFilter = btn.getAttribute("data-breakdown-filter");
        renderResultsView();
      });
    });
  }

  // =========================================================================
  // Vista de Historial / Progreso (localStorage)
  // =========================================================================
  function renderHistoryView() {
    const allEntries = loadHistory();

    const filteredEntries = allEntries.filter((entry) => {
      if (state.historyFilterCourse !== "all" && entry.courseId !== state.historyFilterCourse) {
        return false;
      }
      if (state.historyFilterSubject !== "all" && entry.subjectId !== state.historyFilterSubject) {
        return false;
      }
      return true;
    });

    const totalExams = filteredEntries.length;
    const avgScore =
      totalExams > 0
        ? filteredEntries.reduce((acc, e) => acc + Number(e.score || 0), 0) / totalExams
        : 0;
    const bestScore =
      totalExams > 0
        ? Math.max(...filteredEntries.map((e) => Number(e.score || 0)))
        : 0;
    const totalCorrect = filteredEntries.reduce((acc, e) => acc + Number(e.correct || 0), 0);
    const totalQuestions = filteredEntries.reduce((acc, e) => acc + Number(e.total || 0), 0);
    const accuracyPct =
      totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const uniqueCourses = Array.from(
      new Map(allEntries.map((e) => [e.courseId, e.courseName])).entries()
    );
    const uniqueSubjects = Array.from(
      new Map(allEntries.map((e) => [e.subjectId, e.subjectName])).entries()
    );

    const historyContentHtml =
      allEntries.length === 0
        ? `
          <div class="empty-state">
            <h2>Todavía no hay exámenes en tu historial</h2>
            <p>
              Cada vez que completes un examen, EXAM-WORK guardará automáticamente aquí tu nota, fecha, asignatura y aciertos en este dispositivo.
            </p>
            <button type="button" id="history-start-first-btn" class="btn btn-primary btn-lg">Empezar mi primer examen</button>
          </div>
        `
        : filteredEntries.length === 0
        ? `
          <div class="empty-state">
            <h2>No hay exámenes con ese filtro</h2>
            <p>Prueba a seleccionar «Todos los cursos» o «Todas las asignaturas».</p>
          </div>
        `
        : `
          <div class="history-list">
            ${filteredEntries
              .map((entry) => {
                const grade = getGradeInfo(entry.score);
                const topicsText =
                  Array.isArray(entry.topicTitles) && entry.topicTitles.length > 0
                    ? entry.topicTitles.join(" · ")
                    : "Temario general";

                return `
                  <article class="history-card">
                    <div class="history-main">
                      <div class="history-top-row">
                        <span class="history-subject">${escapeHtml(entry.subjectName)}</span>
                        <span class="badge badge-primary">${escapeHtml(entry.courseName)}</span>
                        <span class="badge">${escapeHtml(getExamTypeLabel(entry.examType))}</span>
                        ${entry.isReview ? '<span class="badge badge-warning">Repaso de fallos</span>' : ""}
                      </div>
                      <div class="history-date">${escapeHtml(formatDateEs(entry.date))}</div>
                      <p class="history-topics"><strong>Temas:</strong> ${escapeHtml(topicsText)}</p>
                    </div>

                    <div class="history-score-col">
                      <div class="history-score-pill ${grade.cls}">
                        <span class="history-score-val">${formatScore(entry.score)}/10</span>
                        <span class="history-score-hits">${entry.correct}/${entry.total} aciertos</span>
                      </div>
                      <button type="button" class="icon-btn" data-delete-history="${escapeHtml(entry.id)}" aria-label="Eliminar este examen del historial" title="Eliminar registro">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M3 6h18"/>
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;

    dom.main.innerHTML = `
      <section class="view-panel">
        <div class="section-header">
          <div>
            <h1 class="section-title">Mi Historial y Progreso</h1>
            <p class="section-subtitle">Todos tus resultados se guardan localmente en este navegador (sin cuentas ni servidores).</p>
          </div>
          <button type="button" id="history-back-practice-btn" class="btn btn-primary">Nuevo examen</button>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <span class="kpi-label">Exámenes realizados</span>
            <span class="kpi-value">${totalExams}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Nota media</span>
            <span class="kpi-value">${totalExams > 0 ? `${formatScore(avgScore)} / 10` : "—"}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Mejor nota</span>
            <span class="kpi-value">${totalExams > 0 ? `${formatScore(bestScore)} / 10` : "—"}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Aciertos globales</span>
            <span class="kpi-value">${totalQuestions > 0 ? `${accuracyPct}%` : "—"}</span>
          </div>
        </div>

        ${
          allEntries.length > 0
            ? `
          <div class="history-controls">
            <div class="history-filters">
              <select id="history-filter-course" class="filter-select" aria-label="Filtrar por curso">
                <option value="all">Todos los cursos</option>
                ${uniqueCourses
                  .map(
                    ([id, name]) =>
                      `<option value="${escapeHtml(id)}" ${state.historyFilterCourse === id ? "selected" : ""}>${escapeHtml(name)}</option>`
                  )
                  .join("")}
              </select>

              <select id="history-filter-subject" class="filter-select" aria-label="Filtrar por asignatura">
                <option value="all">Todas las asignaturas</option>
                ${uniqueSubjects
                  .map(
                    ([id, name]) =>
                      `<option value="${escapeHtml(id)}" ${state.historyFilterSubject === id ? "selected" : ""}>${escapeHtml(name)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <button type="button" id="clear-history-btn" class="btn btn-danger btn-sm">Borrar historial</button>
          </div>
        `
            : ""
        }

        ${historyContentHtml}
      </section>
    `;

    bindHistoryEvents();
  }

  function bindHistoryEvents() {
    const startFirst = document.getElementById("history-start-first-btn");
    if (startFirst) startFirst.addEventListener("click", () => goHome());

    const backPractice = document.getElementById("history-back-practice-btn");
    if (backPractice) backPractice.addEventListener("click", () => openPracticeView());

    const courseSel = document.getElementById("history-filter-course");
    if (courseSel) {
      courseSel.addEventListener("change", () => {
        state.historyFilterCourse = courseSel.value;
        renderHistoryView();
      });
    }

    const subjSel = document.getElementById("history-filter-subject");
    if (subjSel) {
      subjSel.addEventListener("change", () => {
        state.historyFilterSubject = subjSel.value;
        renderHistoryView();
      });
    }

    const clearBtn = document.getElementById("clear-history-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        openModal({
          title: "¿Borrar todo el historial?",
          message:
            "Esta acción eliminará permanentemente todos los exámenes guardados en este dispositivo y no se puede deshacer.",
          actions: [
            { label: "Cancelar", variant: "btn-secondary" },
            {
              label: "Sí, borrar todo",
              variant: "btn-danger",
              onClick: () => clearAllHistory()
            }
          ]
        });
      });
    }

    dom.main.querySelectorAll("[data-delete-history]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-history");
        deleteHistoryEntry(id);
      });
    });
  }

  // =========================================================================
  // PWA: Service Worker (solo http:/https:) e Instalación
  // =========================================================================
  function updateOfflineStatusPill() {
    const isHttp =
      window.location.protocol === "http:" || window.location.protocol === "https:";

    if (!isHttp) {
      dom.offlineStatusPill.textContent = "Modo local (file://) · 100% offline";
      return;
    }

    if (!navigator.onLine) {
      dom.offlineStatusPill.textContent = "Sin conexión · Funcionando en modo offline";
      return;
    }

    dom.offlineStatusPill.textContent = state.swReady
      ? "PWA lista · Disponible sin conexión"
      : "Conectado · Preparando caché offline…";
  }

  function initPWA() {
    const isHttp =
      window.location.protocol === "http:" || window.location.protocol === "https:";

    updateOfflineStatusPill();

    window.addEventListener("online", updateOfflineStatusPill);
    window.addEventListener("offline", updateOfflineStatusPill);

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      state.deferredInstallPrompt = event;
      dom.installPwaBtn.hidden = false;
    });

    window.addEventListener("appinstalled", () => {
      state.deferredInstallPrompt = null;
      dom.installPwaBtn.hidden = true;
      showToast("EXAM-WORK instalada correctamente.");
    });

    dom.installPwaBtn.addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      try {
        await state.deferredInstallPrompt.userChoice;
      } catch (_err) {
        // Ignorar si el usuario cancela
      }
      state.deferredInstallPrompt = null;
      dom.installPwaBtn.hidden = true;
    });

    // Registrar Service Worker ÚNICAMENTE bajo http: o https: (evita errores al abrir file://)
    if (isHttp && "serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js", { scope: "./" })
          .then((registration) => {
            if (registration.active) {
              state.swReady = true;
              updateOfflineStatusPill();
            }
            registration.addEventListener("updatefound", () => {
              const newWorker = registration.installing;
              if (!newWorker) return;
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "activated") {
                  state.swReady = true;
                  updateOfflineStatusPill();
                }
              });
            });
          })
          .catch(() => {
            dom.offlineStatusPill.textContent = "Modo web estándar";
          });

        navigator.serviceWorker.ready
          .then(() => {
            state.swReady = true;
            updateOfflineStatusPill();
          })
          .catch(() => {});
      });
    }
  }

  // =========================================================================
  // Eventos globales y atajos de teclado
  // =========================================================================
  function bindGlobalEvents() {
    dom.brandHomeBtn.addEventListener("click", () => goHome());
    dom.navPracticeBtn.addEventListener("click", () => openPracticeView());
    dom.navHistoryBtn.addEventListener("click", () => openHistoryView());
    dom.themeToggleBtn.addEventListener("click", () => toggleTheme());

    document.querySelectorAll("[data-quick-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCourse(btn.getAttribute("data-quick-course"));
      });
    });

    dom.modalBackdrop.addEventListener("click", (ev) => {
      if (ev.target === dom.modalBackdrop && activeModalClose) {
        activeModalClose();
      }
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && !dom.modalBackdrop.hidden && activeModalClose) {
        activeModalClose();
        return;
      }

      if (state.view !== "exam" || !state.activeExam || !dom.modalBackdrop.hidden) {
        return;
      }

      const tag = document.activeElement ? document.activeElement.tagName : "";
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (isTyping) return;

      const exam = state.activeExam;
      const q = exam.questions[exam.currentIndex];

      if (q.type === "test") {
        const keyMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
        const chosen = keyMap[ev.key.toLowerCase()];
        if (typeof chosen === "number" && chosen < q.shuffledOptions.length) {
          exam.answers[exam.currentIndex] = chosen;
          renderExamView();
          return;
        }
      }

      if (ev.key === "ArrowRight" && exam.currentIndex < exam.questions.length - 1) {
        exam.currentIndex += 1;
        renderExamView();
      } else if (ev.key === "ArrowLeft" && exam.currentIndex > 0) {
        exam.currentIndex -= 1;
        renderExamView();
      }
    });
  }

  window.EXAM_WORK_UTILS = {
    normalizeAnswer,
    isShortAnswerCorrect
  };

  // Arranque
  initTheme();
  bindGlobalEvents();
  initPWA();
  render();
})();
