const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const guideCanvas = document.getElementById("guideCanvas");
const guideCtx = guideCanvas.getContext("2d");

const colorButtons = Array.from(document.querySelectorAll(".color-btn"));
const sizeButtons = Array.from(document.querySelectorAll(".size-btn"));
const penBtn = document.getElementById("penBtn");
const eraserBtn = document.getElementById("eraserBtn");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");

const templatesBtn = document.getElementById("templatesBtn");
const templatesBtnLabel = document.getElementById("templatesBtnLabel");
const saveBtnLabel = document.getElementById("saveBtnLabel");
const penBtnLabel = document.getElementById("penBtnLabel");
const eraserBtnLabel = document.getElementById("eraserBtnLabel");
const langBtn = document.getElementById("langBtn");
const langBtnLabel = document.getElementById("langBtnLabel");
const langModal = document.getElementById("langModal");
const langModalTitle = document.getElementById("langModalTitle");
const closeLangModalBtn = document.getElementById("closeLangModalBtn");
const langOptionButtons = Array.from(document.querySelectorAll(".lang-option-btn"));

const videoBtn = document.getElementById("videoBtn");
const videoBtnLabel = document.getElementById("videoBtnLabel");
const videoModal = document.getElementById("videoModal");
const videoModalTitle = document.getElementById("videoModalTitle");
const closeVideoModalBtn = document.getElementById("closeVideoModalBtn");
const promoVideo = document.getElementById("promoVideo");

const templateModal = document.getElementById("templateModal");
const modalTitle = document.getElementById("modalTitle");
const closeModalBtn = document.getElementById("closeModalBtn");
const categoryTabs = document.getElementById("categoryTabs");
const levelTabButtons = Array.from(document.querySelectorAll(".level-tab"));
const templateGrid = document.getElementById("templateGrid");
const hoverPreview = document.getElementById("hoverPreview");
const hoverPreviewCanvas = document.getElementById("hoverPreviewCanvas");
const hoverPreviewCtx = hoverPreviewCanvas.getContext("2d");
const hoverPreviewName = document.getElementById("hoverPreviewName");
const hoverPreviewSub = document.getElementById("hoverPreviewSub");

const stepGuideBar = document.getElementById("stepGuideBar");
const stepBadge = document.getElementById("stepBadge");
const stepText = document.getElementById("stepText");
const replayStepBtn = document.getElementById("replayStepBtn");
const prevStepBtn = document.getElementById("prevStepBtn");
const nextStepBtn = document.getElementById("nextStepBtn");
const closeGuideBtn = document.getElementById("closeGuideBtn");

const state = {
  color: "#1e1e24",
  size: 10,
  tool: "pen", // "pen" | "eraser"
  isDrawing: false,
  activePointerId: null,
  lastPoint: null,
  history: [],
  maxHistory: 25,
};

const guideState = {
  template: null,
  stepIndex: 0,
  animFrameId: null,
};

// --- Meertaligheid (Nederlands, English, العربية) ---
const TRANSLATIONS = {
  nl: {
    dir: "ltr",
    pageTitle: "Teken App",
    changeLang: "Taal wijzigen",
    chooseLangTitle: "Kies een taal",
    video: "Video",
    videoTitle: "Bekijk de uitlegvideo",
    videoModalTitle: "Teken App Video",
    close: "Sluiten",
    examples: "Voorbeelden",
    examplesTitle: "Kies een voorbeeld om na te tekenen",
    undo: "Stap terug",
    clear: "Alles wissen",
    save: "Opslaan",
    saveTitle: "Tekening opslaan als afbeelding",
    saveFilenamePrefix: "tekening",
    pen: "Pen",
    eraser: "Gum",
    sizes: { "4": "Dun", "10": "Normaal", "22": "Dik" },
    colors: {
      "#1e1e24": "Zwart",
      "#ef4444": "Rood",
      "#f97316": "Oranje",
      "#eab308": "Geel",
      "#22c55e": "Groen",
      "#3b82f6": "Blauw",
      "#a855f7": "Paars",
      "#ec4899": "Roze",
      "#92400e": "Bruin",
      "#ffffff": "Wit",
    },
    galleryTitle: "Kies wat je wilt natekenen!",
    levelEasyTab: "⭐ Makkelijk (4–5 stappen)",
    levelHardTab: "🔥 Moeilijk (meer detail)",
    levelEasy: "Makkelijk",
    levelHard: "Moeilijk",
    stepsWord: (n) => `${n} stappen`,
    stepBadge: (cur, total) => `Stap ${cur}/${total}`,
    replayStep: "Stap opnieuw laten zien",
    prevStep: "Vorige stap",
    nextStep: "Volgende ▶",
    prevArrow: "◀",
    doneStep: "Klaar ✓",
    closeGuide: "Sluit voorbeeld",
    categories: {
      Alles: "Alles",
      "Zelfbedachte dingen": "Zelfbedachte dingen",
      Mensen: "Mensen",
      Sport: "Sport",
      Filmkarakters: "Filmkarakters",
      Minecraft: "Minecraft",
      "Pokémon": "Pokémon",
      Kunst: "Kunst",
      Landmarks: "Landmarks",
      Plekken: "Plekken",
      "Spullen & Tech": "Spullen & Tech",
      Gebouwen: "Gebouwen",
      Dieren: "Dieren",
      Voertuigen: "Voertuigen",
      "Eten & Natuur": "Eten & Natuur",
    },
  },
  en: {
    dir: "ltr",
    pageTitle: "Teken App — Drawing Studio",
    changeLang: "Change Language",
    chooseLangTitle: "Choose a language",
    video: "Video",
    videoTitle: "Watch the intro video",
    videoModalTitle: "Teken App Video",
    close: "Close",
    examples: "Examples",
    examplesTitle: "Pick a drawing to trace step by step",
    undo: "Undo",
    clear: "Clear all",
    save: "Save",
    saveTitle: "Save drawing as image",
    saveFilenamePrefix: "drawing",
    pen: "Pen",
    eraser: "Eraser",
    sizes: { "4": "Thin", "10": "Medium", "22": "Thick" },
    colors: {
      "#1e1e24": "Black",
      "#ef4444": "Red",
      "#f97316": "Orange",
      "#eab308": "Yellow",
      "#22c55e": "Green",
      "#3b82f6": "Blue",
      "#a855f7": "Purple",
      "#ec4899": "Pink",
      "#92400e": "Brown",
      "#ffffff": "White",
    },
    galleryTitle: "Pick what you want to draw!",
    levelEasyTab: "⭐ Easy (4–5 steps)",
    levelHardTab: "🔥 Hard (more detail)",
    levelEasy: "Easy",
    levelHard: "Hard",
    stepsWord: (n) => `${n} steps`,
    stepBadge: (cur, total) => `Step ${cur}/${total}`,
    replayStep: "Replay step animation",
    prevStep: "Previous step",
    nextStep: "Next ▶",
    prevArrow: "◀",
    doneStep: "Done ✓",
    closeGuide: "Close guide",
    categories: {
      Alles: "All",
      "Zelfbedachte dingen": "Custom Ideas",
      Mensen: "People",
      Sport: "Sports",
      Filmkarakters: "Movie Characters",
      Minecraft: "Minecraft",
      "Pokémon": "Pokémon",
      Kunst: "Art",
      Landmarks: "Landmarks",
      Plekken: "Places",
      "Spullen & Tech": "Objects & Tech",
      Gebouwen: "Buildings",
      Dieren: "Animals",
      Voertuigen: "Vehicles",
      "Eten & Natuur": "Food & Nature",
    },
  },
  ar: {
    dir: "rtl",
    pageTitle: "تطبيق الرسم — Teken App",
    changeLang: "تغيير اللغة",
    chooseLangTitle: "اختر اللغة",
    video: "فيديو",
    videoTitle: "شاهد فيديو الشرح",
    videoModalTitle: "فيديو تطبيق الرسم",
    close: "إغلاق",
    examples: "أمثلة",
    examplesTitle: "اختر رسمة لتتعلم رسمها خطوة بخطوة",
    undo: "تراجع",
    clear: "مسح الكل",
    save: "حفظ",
    saveTitle: "حفظ الرسمة كصورة",
    saveFilenamePrefix: "drawing",
    pen: "قلم",
    eraser: "ممحاة",
    sizes: { "4": "رفيع", "10": "متوسط", "22": "عريض" },
    colors: {
      "#1e1e24": "أسود",
      "#ef4444": "أحمر",
      "#f97316": "برتقالي",
      "#eab308": "أصفر",
      "#22c55e": "أخضر",
      "#3b82f6": "أزرق",
      "#a855f7": "بنفسجي",
      "#ec4899": "وردي",
      "#92400e": "بني",
      "#ffffff": "أبيض",
    },
    galleryTitle: "اختر ما تريد رسمه!",
    levelEasyTab: "⭐ سهل (4–5 خطوات)",
    levelHardTab: "🔥 صعب (تفاصيل أكثر)",
    levelEasy: "سهل",
    levelHard: "صعب",
    stepsWord: (n) => `${n} خطوات`,
    stepBadge: (cur, total) => `خطوة ${cur}/${total}`,
    replayStep: "إعادة عرض الخطوة",
    prevStep: "الخطوة السابقة",
    nextStep: "التالي ◀",
    prevArrow: "▶",
    doneStep: "تم ✓",
    closeGuide: "إغلاق الدليل",
    categories: {
      Alles: "الكل",
      "Zelfbedachte dingen": "ابتكاراتنا",
      Mensen: "شخصيات",
      Sport: "رياضة",
      Filmkarakters: "شخصيات الأفلام",
      Minecraft: "ماينكرافت",
      "Pokémon": "بوكيمون",
      Kunst: "فن",
      Landmarks: "معالم عالمية",
      Plekken: "أماكن",
      "Spullen & Tech": "أشياء وتقنية",
      Gebouwen: "مبانٍ",
      Dieren: "حيوانات",
      Voertuigen: "مركبات",
      "Eten & Natuur": "طعام وطبيعة",
    },
  },
};

function getSavedLang() {
  try {
    const saved = localStorage.getItem("tekenAppLang");
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // Ignore storage access errors
  }
  return "nl";
}

let currentLang = getSavedLang();

function tr() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.nl;
}

function translateCategory(cat) {
  const map = tr().categories || {};
  return map[cat] || cat;
}

function applyLanguage(lang, persist = true) {
  if (!TRANSLATIONS[lang]) lang = "nl";
  currentLang = lang;
  if (persist) {
    try {
      localStorage.setItem("tekenAppLang", lang);
    } catch {
      // Ignore storage errors
    }
  }
  const t = tr();
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.title = t.pageTitle;

  langBtnLabel.textContent = t.changeLang;
  langBtn.title = t.changeLang;
  langBtn.setAttribute("aria-label", t.changeLang);
  langModalTitle.textContent = t.chooseLangTitle;
  closeLangModalBtn.setAttribute("aria-label", t.close);

  videoBtnLabel.textContent = t.video;
  videoBtn.title = t.videoTitle;
  videoBtn.setAttribute("aria-label", t.video);
  videoModalTitle.textContent = t.videoModalTitle;
  closeVideoModalBtn.setAttribute("aria-label", t.close);

  templatesBtnLabel.textContent = t.examples;
  templatesBtn.title = t.examplesTitle;
  templatesBtn.setAttribute("aria-label", t.examples);

  undoBtn.title = t.undo;
  undoBtn.setAttribute("aria-label", t.undo);

  clearBtn.title = t.clear;
  clearBtn.setAttribute("aria-label", t.clear);

  saveBtnLabel.textContent = t.save;
  saveBtn.title = t.saveTitle;
  saveBtn.setAttribute("aria-label", t.save);

  penBtnLabel.textContent = t.pen;
  penBtn.title = t.pen;
  penBtn.setAttribute("aria-label", t.pen);

  eraserBtnLabel.textContent = t.eraser;
  eraserBtn.title = t.eraser;
  eraserBtn.setAttribute("aria-label", t.eraser);

  sizeButtons.forEach((btn) => {
    const label = t.sizes[btn.dataset.size] || btn.title;
    btn.title = label;
    btn.setAttribute("aria-label", label);
  });

  colorButtons.forEach((btn) => {
    const label = t.colors[btn.dataset.color] || btn.title;
    btn.title = label;
    btn.setAttribute("aria-label", label);
  });

  modalTitle.textContent = t.galleryTitle;
  closeModalBtn.setAttribute("aria-label", t.close);

  levelTabButtons.forEach((btn) => {
    btn.textContent = btn.dataset.level === "moeilijk" ? t.levelHardTab : t.levelEasyTab;
  });

  replayStepBtn.title = t.replayStep;
  replayStepBtn.setAttribute("aria-label", t.replayStep);
  prevStepBtn.title = t.prevStep;
  prevStepBtn.setAttribute("aria-label", t.prevStep);
  prevStepBtn.textContent = t.prevArrow;
  closeGuideBtn.title = t.closeGuide;
  closeGuideBtn.setAttribute("aria-label", t.closeGuide);

  langOptionButtons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  if (typeof buildCategoryTabs === "function") {
    buildCategoryTabs(currentCategory);
    buildTemplateGallery(currentCategory);
  }
  if (typeof updateGuideUI === "function") {
    updateGuideUI();
  }
}

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

function saveHistory() {
  if (canvas.width === 0 || canvas.height === 0) return;
  const snapshot = canvas.toDataURL("image/png");
  state.history.push(snapshot);
  if (state.history.length > state.maxHistory) {
    state.history.shift();
  }
  undoBtn.disabled = state.history.length <= 1;
}

function restoreSnapshot(dataUrl) {
  const img = new Image();
  img.onload = () => {
    const dpr = window.devicePixelRatio || 1;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  img.src = dataUrl;
}

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));

  let previousDrawing = null;
  if (canvas.width > 0 && canvas.height > 0) {
    previousDrawing = canvas.toDataURL("image/png");
  }

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  guideCanvas.width = Math.floor(width * dpr);
  guideCanvas.height = Math.floor(height * dpr);
  guideCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  if (previousDrawing) {
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
    };
    img.src = previousDrawing;
  } else {
    saveHistory();
  }

  if (typeof renderGuideStatic === "function" && guideState.template) {
    renderGuideStatic();
  }
}

function getActiveStrokeColor() {
  return state.tool === "eraser" ? "#ffffff" : state.color;
}

function getActiveStrokeSize() {
  return state.tool === "eraser" ? Math.max(state.size * 2.2, 20) : state.size;
}

function drawDot(point) {
  ctx.save();
  ctx.fillStyle = getActiveStrokeColor();
  ctx.beginPath();
  ctx.arc(point.x, point.y, getActiveStrokeSize() / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSegment(from, to) {
  ctx.save();
  ctx.strokeStyle = getActiveStrokeColor();
  ctx.lineWidth = getActiveStrokeSize();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.restore();
}

function setTool(tool) {
  state.tool = tool;
  penBtn.classList.toggle("active", tool === "pen");
  eraserBtn.classList.toggle("active", tool === "eraser");
}

function setColor(color, activeButton) {
  state.color = color;
  colorButtons.forEach((btn) => btn.classList.toggle("active", btn === activeButton));
  // Zodra je een kleur aanraakt, ga meteen terug naar de pen zodat je direct kan tekenen
  setTool("pen");
}

// Pointer Events (werkt voor vingers, stylus én muis)
canvas.addEventListener("pointerdown", (event) => {
  if (state.isDrawing) return;
  event.preventDefault();
  canvas.setPointerCapture(event.pointerId);

  state.isDrawing = true;
  state.activePointerId = event.pointerId;
  const point = getCanvasPoint(event);
  state.lastPoint = point;
  drawDot(point);
});

canvas.addEventListener("pointermove", (event) => {
  if (!state.isDrawing || event.pointerId !== state.activePointerId) return;
  event.preventDefault();

  const point = getCanvasPoint(event);
  if (state.lastPoint) {
    drawSegment(state.lastPoint, point);
  }
  state.lastPoint = point;
});

function finishStroke(event) {
  if (!state.isDrawing || event.pointerId !== state.activePointerId) return;
  state.isDrawing = false;
  state.activePointerId = null;
  state.lastPoint = null;
  saveHistory();
}

canvas.addEventListener("pointerup", finishStroke);
canvas.addEventListener("pointercancel", finishStroke);

// Kleuren kiezen
colorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setColor(btn.dataset.color, btn);
  });
});

// Pen en Gum knoppen
penBtn.addEventListener("click", () => setTool("pen"));
eraserBtn.addEventListener("click", () => setTool("eraser"));

// Lijndikte kiezen
sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.size = Number(btn.dataset.size);
    sizeButtons.forEach((b) => b.classList.toggle("active", b === btn));
  });
});

// Stap terug (Undo)
undoBtn.addEventListener("click", () => {
  if (state.history.length <= 1) return;
  state.history.pop();
  const previous = state.history[state.history.length - 1];
  restoreSnapshot(previous);
  undoBtn.disabled = state.history.length <= 1;
});

// Alles wissen
clearBtn.addEventListener("click", () => {
  const rect = canvas.parentElement.getBoundingClientRect();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, rect.width, rect.height);
  saveHistory();
});

// Opslaan als PNG
saveBtn.addEventListener("click", () => {
  const filename = `${tr().saveFilenamePrefix}-${new Date().toISOString().slice(0, 10)}.png`;

  const triggerDownload = (url, revokeAfter) => {
    const link = document.createElement("a");
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (revokeAfter) {
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  if (canvas.toBlob) {
    canvas.toBlob((blob) => {
      if (!blob) {
        triggerDownload(canvas.toDataURL("image/png"), false);
        return;
      }
      const url = URL.createObjectURL(blob);
      triggerDownload(url, true);
    }, "image/png");
  } else {
    triggerDownload(canvas.toDataURL("image/png"), false);
  }
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --- Voorbeelden & Stap-voor-stap natekenen ---

function getGuideTransform(width, height) {
  const padding = 48;
  const size = Math.max(120, Math.min(width - padding * 2, height - 130));
  const offsetX = (width - size) / 2;
  const offsetY = Math.max(40, (height - size - 56) / 2);
  return { size, offsetX, offsetY };
}

function drawNormalizedStroke(targetCtx, stroke, transform, progress = 1) {
  if (!stroke || stroke.length < 2 || progress <= 0) return;
  const { size, offsetX, offsetY } = transform;
  const maxIdx = Math.max(1, Math.floor((stroke.length - 1) * progress));

  targetCtx.beginPath();
  targetCtx.moveTo(offsetX + (stroke[0][0] / 100) * size, offsetY + (stroke[0][1] / 100) * size);
  for (let i = 1; i <= maxIdx; i++) {
    targetCtx.lineTo(offsetX + (stroke[i][0] / 100) * size, offsetY + (stroke[i][1] / 100) * size);
  }
  targetCtx.stroke();
}

function clearGuideCanvas() {
  const rect = guideCanvas.parentElement.getBoundingClientRect();
  guideCtx.clearRect(0, 0, rect.width, rect.height);
}

function renderGuidePreviousSteps(transform) {
  const steps = guideState.template.steps;
  guideCtx.save();
  guideCtx.strokeStyle = "rgba(37, 99, 235, 0.28)";
  guideCtx.lineWidth = 4;
  guideCtx.lineCap = "round";
  guideCtx.lineJoin = "round";
  guideCtx.setLineDash([8, 6]);

  for (let s = 0; s < guideState.stepIndex; s++) {
    for (const stroke of steps[s].strokes) {
      drawNormalizedStroke(guideCtx, stroke, transform, 1);
    }
  }
  guideCtx.restore();
}

function renderGuideStatic() {
  if (!guideState.template) return;
  const rect = guideCanvas.parentElement.getBoundingClientRect();
  const transform = getGuideTransform(rect.width, rect.height);
  clearGuideCanvas();
  renderGuidePreviousSteps(transform);

  const currentStep = guideState.template.steps[guideState.stepIndex];
  guideCtx.save();
  guideCtx.strokeStyle = "rgba(37, 99, 235, 0.85)";
  guideCtx.lineWidth = 5;
  guideCtx.lineCap = "round";
  guideCtx.lineJoin = "round";
  for (const stroke of currentStep.strokes) {
    drawNormalizedStroke(guideCtx, stroke, transform, 1);
  }
  guideCtx.restore();
}

function animateCurrentStep() {
  if (guideState.animFrameId) {
    cancelAnimationFrame(guideState.animFrameId);
    guideState.animFrameId = null;
  }
  if (!guideState.template) return;

  const currentStep = guideState.template.steps[guideState.stepIndex];
  const totalStrokes = currentStep.strokes.length;
  const durationPerStroke = 550;
  const startTime = performance.now();

  function frame(now) {
    if (!guideState.template) return;
    const rect = guideCanvas.parentElement.getBoundingClientRect();
    const transform = getGuideTransform(rect.width, rect.height);

    clearGuideCanvas();
    renderGuidePreviousSteps(transform);

    const elapsed = now - startTime;
    const completedStrokes = Math.floor(elapsed / durationPerStroke);
    const activeProgress = Math.min(1, (elapsed % durationPerStroke) / durationPerStroke);

    guideCtx.save();
    guideCtx.strokeStyle = "rgba(37, 99, 235, 0.9)";
    guideCtx.lineWidth = 5;
    guideCtx.lineCap = "round";
    guideCtx.lineJoin = "round";

    for (let i = 0; i < totalStrokes; i++) {
      if (i < completedStrokes) {
        drawNormalizedStroke(guideCtx, currentStep.strokes[i], transform, 1);
      } else if (i === completedStrokes) {
        drawNormalizedStroke(guideCtx, currentStep.strokes[i], transform, activeProgress);
      }
    }
    guideCtx.restore();

    if (completedStrokes < totalStrokes) {
      guideState.animFrameId = requestAnimationFrame(frame);
    } else {
      guideState.animFrameId = null;
    }
  }

  guideState.animFrameId = requestAnimationFrame(frame);
}

function updateGuideUI() {
  if (!guideState.template) {
    stepGuideBar.classList.add("hidden");
    return;
  }
  const steps = guideState.template.steps;
  const idx = guideState.stepIndex;
  const t = tr();

  stepGuideBar.classList.remove("hidden");
  stepBadge.textContent = t.stepBadge(idx + 1, steps.length);
  stepText.textContent = steps[idx].text;
  prevStepBtn.disabled = idx === 0;
  prevStepBtn.textContent = t.prevArrow;
  nextStepBtn.textContent = idx === steps.length - 1 ? t.doneStep : t.nextStep;
}

function startTemplate(template) {
  guideState.template = template;
  guideState.stepIndex = 0;
  templateModal.classList.add("hidden");
  updateGuideUI();
  animateCurrentStep();
}

function closeGuide() {
  if (guideState.animFrameId) {
    cancelAnimationFrame(guideState.animFrameId);
    guideState.animFrameId = null;
  }
  guideState.template = null;
  guideState.stepIndex = 0;
  clearGuideCanvas();
  updateGuideUI();
}

const REMOTE_TEMPLATES_URL = "https://agawady.github.io/teken-app/templates.json";
let loadedTemplates = typeof DRAWING_TEMPLATES !== "undefined" ? DRAWING_TEMPLATES : [];
let currentCategory = "Alles";
let currentLevel = "makkelijk";

function getTemplateSteps(tpl, level = currentLevel) {
  if (tpl.levels && tpl.levels[level] && tpl.levels[level].length > 0) {
    return tpl.levels[level];
  }
  if (tpl.levels && tpl.levels.makkelijk) {
    return tpl.levels.makkelijk;
  }
  return tpl.steps || [];
}

function buildCategoryTabs(activeCategory = "Alles") {
  currentCategory = activeCategory;
  const categories = ["Alles", ...new Set(loadedTemplates.map((t) => t.category))];
  categoryTabs.innerHTML = "";

  for (const cat of categories) {
    const count =
      cat === "Alles"
        ? loadedTemplates.length
        : loadedTemplates.filter((t) => t.category === cat).length;
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "category-tab" + (cat === activeCategory ? " active" : "");
    tab.textContent = `${translateCategory(cat)} (${count})`;
    tab.addEventListener("click", () => {
      buildCategoryTabs(cat);
      buildTemplateGallery(cat);
    });
    categoryTabs.appendChild(tab);
  }
}

function positionHoverPreview(clientX, clientY) {
  const margin = 16;
  const offset = 20;
  const boxW = hoverPreview.offsetWidth || 288;
  const boxH = hoverPreview.offsetHeight || 330;

  let left = clientX + offset;
  if (left + boxW + margin > window.innerWidth) {
    left = clientX - boxW - offset;
  }
  left = Math.max(margin, Math.min(left, window.innerWidth - boxW - margin));

  let top = clientY - boxH / 2;
  top = Math.max(margin, Math.min(top, window.innerHeight - boxH - margin));

  hoverPreview.style.left = `${left}px`;
  hoverPreview.style.top = `${top}px`;
}

let lastTouchTime = 0;
window.addEventListener("touchstart", () => {
  lastTouchTime = Date.now();
}, { passive: true });

function showHoverPreview(tpl, steps, event) {
  if (Date.now() - lastTouchTime < 800) return;
  hoverPreviewCtx.clearRect(0, 0, hoverPreviewCanvas.width, hoverPreviewCanvas.height);
  hoverPreviewCtx.strokeStyle = "#0f172a";
  hoverPreviewCtx.lineWidth = 6;
  hoverPreviewCtx.lineCap = "round";
  hoverPreviewCtx.lineJoin = "round";
  const t = { size: 448, offsetX: 36, offsetY: 36 };
  for (const step of steps) {
    for (const stroke of step.strokes) {
      drawNormalizedStroke(hoverPreviewCtx, stroke, t, 1);
    }
  }
  const dict = tr();
  const levelLabel = currentLevel === "moeilijk" ? dict.levelHard : dict.levelEasy;
  hoverPreviewName.textContent = tpl.name;
  hoverPreviewSub.textContent = `${translateCategory(tpl.category)} • ${levelLabel} • ${dict.stepsWord(steps.length)}`;
  hoverPreview.classList.remove("hidden");
  positionHoverPreview(event.clientX, event.clientY);
}

function hideHoverPreview() {
  hoverPreview.classList.add("hidden");
}

let galleryObserver = null;

function drawTemplateThumbnail(preview, steps) {
  if (preview.dataset.drawn) return;
  preview.dataset.drawn = "1";
  const pCtx = preview.getContext("2d");
  pCtx.strokeStyle = "#1e293b";
  pCtx.lineWidth = 2.6;
  pCtx.lineCap = "round";
  pCtx.lineJoin = "round";
  const t = { size: 84, offsetX: 8, offsetY: 8 };
  for (const step of steps) {
    for (const stroke of step.strokes) {
      drawNormalizedStroke(pCtx, stroke, t, 1);
    }
  }
}

function buildTemplateGallery(filterCategory = "Alles") {
  hideHoverPreview();
  if (galleryObserver) {
    galleryObserver.disconnect();
    galleryObserver = null;
  }
  templateGrid.innerHTML = "";

  const list =
    filterCategory === "Alles"
      ? loadedTemplates
      : loadedTemplates.filter((t) => t.category === filterCategory);

  const canvasStepsMap = new WeakMap();
  if ("IntersectionObserver" in window) {
    galleryObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const c = entry.target;
            const steps = canvasStepsMap.get(c);
            if (steps) drawTemplateThumbnail(c, steps);
            obs.unobserve(c);
          }
        }
      },
      { root: templateGrid, rootMargin: "240px 0px" }
    );
  }

  const frag = document.createDocumentFragment();
  for (const tpl of list) {
    const steps = getTemplateSteps(tpl, currentLevel);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "template-card";

    const preview = document.createElement("canvas");
    preview.width = 100;
    preview.height = 100;
    preview.className = "template-preview";

    if (galleryObserver) {
      canvasStepsMap.set(preview, steps);
      galleryObserver.observe(preview);
    } else {
      drawTemplateThumbnail(preview, steps);
    }

    const nameEl = document.createElement("span");
    nameEl.className = "template-name";
    nameEl.textContent = tpl.name;

    const catEl = document.createElement("span");
    catEl.className = "template-cat";
    const t = tr();
    const levelLabel = currentLevel === "moeilijk" ? t.levelHard : t.levelEasy;
    catEl.textContent = `${levelLabel} • ${t.stepsWord(steps.length)}`;

    card.appendChild(preview);
    card.appendChild(nameEl);
    card.appendChild(catEl);
    card.addEventListener("mouseenter", (e) => showHoverPreview(tpl, steps, e));
    card.addEventListener("mousemove", (e) => {
      if (!hoverPreview.classList.contains("hidden") && Date.now() - lastTouchTime >= 800) {
        positionHoverPreview(e.clientX, e.clientY);
      }
    });
    card.addEventListener("mouseleave", hideHoverPreview);
    card.addEventListener("click", () => {
      hideHoverPreview();
      startTemplate({ ...tpl, steps });
    });
    frag.appendChild(card);
  }
  templateGrid.appendChild(frag);
}

levelTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLevel = btn.dataset.level;
    levelTabButtons.forEach((b) => b.classList.toggle("active", b === btn));
    buildTemplateGallery(currentCategory);
  });
});

templatesBtn.addEventListener("click", () => {
  templateModal.classList.remove("hidden");
  loadCentralTemplates();
});

closeModalBtn.addEventListener("click", () => {
  hideHoverPreview();
  templateModal.classList.add("hidden");
});

templateModal.addEventListener("click", (event) => {
  if (event.target === templateModal) {
    hideHoverPreview();
    templateModal.classList.add("hidden");
  }
});

templateGrid.addEventListener("scroll", hideHoverPreview);

replayStepBtn.addEventListener("click", animateCurrentStep);

prevStepBtn.addEventListener("click", () => {
  if (!guideState.template || guideState.stepIndex <= 0) return;
  guideState.stepIndex -= 1;
  updateGuideUI();
  animateCurrentStep();
});

nextStepBtn.addEventListener("click", () => {
  if (!guideState.template) return;
  if (guideState.stepIndex < guideState.template.steps.length - 1) {
    guideState.stepIndex += 1;
    updateGuideUI();
    animateCurrentStep();
  } else {
    closeGuide();
  }
});

async function loadCentralTemplates() {
  const bust = `?v=${Date.now()}`;
  const urls = [`${REMOTE_TEMPLATES_URL}${bust}`, `./templates.json${bust}`];
  for (const url of urls) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) continue;
      const data = await response.json();
      if (data && Array.isArray(data.templates) && data.templates.length > 0) {
        loadedTemplates = data.templates;
        buildCategoryTabs(currentCategory);
        buildTemplateGallery(currentCategory);
        return;
      }
    } catch {
      // Offline or unreachable: keep local fallback templates
    }
  }
}

closeGuideBtn.addEventListener("click", closeGuide);

// Taalkiezer interactie
langBtn.addEventListener("click", () => {
  hideHoverPreview();
  langModal.classList.remove("hidden");
});

closeLangModalBtn.addEventListener("click", () => {
  langModal.classList.add("hidden");
});

langModal.addEventListener("click", (event) => {
  if (event.target === langModal) {
    langModal.classList.add("hidden");
  }
});

langOptionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang, true);
    langModal.classList.add("hidden");
  });
});

// Video modal interactie
function openVideoModal() {
  hideHoverPreview();
  videoModal.classList.remove("hidden");
  promoVideo.currentTime = 0;
  const playPromise = promoVideo.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Autoplay blocked by browser policy; user can press play in controls
    });
  }
}

function closeVideoModal() {
  promoVideo.pause();
  videoModal.classList.add("hidden");
}

videoBtn.addEventListener("click", openVideoModal);
closeVideoModalBtn.addEventListener("click", closeVideoModal);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) {
    closeVideoModal();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideHoverPreview();
    langModal.classList.add("hidden");
    templateModal.classList.add("hidden");
    closeVideoModal();
  }
});

applyLanguage(currentLang, false);
loadCentralTemplates();
