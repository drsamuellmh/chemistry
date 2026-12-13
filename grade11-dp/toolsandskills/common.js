/* ==========================================================================
   Tools 1, 2 & 3 + Inquiry & Paper 1B Mastery · Student-First Navigation & Step Engine
   Dr Samuel Lee · ISNS · Cikgu Kimia · Plain JS, zero external CDN requests.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                              title: "Course Map, Data Booklet & 55-Term Glossary",                 short: "Course Map",          num: "Tools", level: "ALL",   group: "MAP",  idxLabel: "Course Map" },
  { file: "t1-safety-ethics-environment.html",       title: "Safety, Hazards, Risk Assessment, Green Chemistry & Ethics",  short: "T1.1 Safety & Ethics", num: "T1.1", level: "SL",    group: "T1",   idxLabel: "Tool 1 · 1 of 4" },
  { file: "t2-measuring-variables.html",             title: "Measuring Variables & 14-Instrument Precision Table",         short: "T1.2 Measuring",       num: "T1.2", level: "SL",    group: "T1",   idxLabel: "Tool 1 · 2 of 4" },
  { file: "t3-applying-techniques.html",             title: "Applying Lab Techniques, Common Errors & Improvements",       short: "T1.3 Techniques",      num: "T1.3", level: "SL",    group: "T1",   idxLabel: "Tool 1 · 3 of 4" },
  { file: "t9-qualitative-analysis.html",            title: "Qualitative Analysis: Flame, Cation, Anion & Gas Tests",      short: "T1.4 Qual Analysis",   num: "T1.4", level: "SL",    group: "T1",   idxLabel: "Tool 1 · 4 of 4" },
  { file: "t4-technology-data-and-modelling.html",   title: "Sensors, Databases, Spreadsheets & Calibration Curves",       short: "T2 Technology",        num: "T2",   level: "SL",    group: "T2",   idxLabel: "Tool 2 · 1 of 1" },
  { file: "t5-general-mathematics.html",             title: "General Mathematics, Percentages, Proportionality & Rates",   short: "T3.1 General Math",    num: "T3.1", level: "SL+HL", group: "T3",   idxLabel: "Tool 3 · 1 of 4" },
  { file: "t6-units-symbols-sigfigs.html",           title: "SI Units, Prefixes, Chemistry Symbols & Significant Figures", short: "T3.2 Units & SF",      num: "T3.2", level: "SL",    group: "T3",   idxLabel: "Tool 3 · 2 of 4" },
  { file: "t7-processing-uncertainties.html",        title: "Uncertainties, Accuracy/Precision, Propagation & R²",         short: "T3.3 Uncertainties",   num: "T3.3", level: "SL+HL", group: "T3",   idxLabel: "Tool 3 · 3 of 4" },
  { file: "t8-graphing-in-chemistry.html",           title: "Data Tables, Graphing, HL Linearisation & Error Bars",        short: "T3.4 Graphing",        num: "T3.4", level: "SL+HL", group: "T3",   idxLabel: "Tool 3 · 4 of 4" },
  { file: "t10-inquiry-and-paper1b-strategy.html",   title: "Inquiry 1–3, Evaluation Templates & Paper 1B Strategy",       short: "I1–I3 Paper 1B",       num: "I1–3", level: "SL+HL", group: "INQ",  idxLabel: "Inquiry & 1B" },
  { file: "quiz-paper1b-comprehensive.html",         title: "Full Paper 1B & Tools 1–3 Exam Quiz (24 Qs)",                 short: "24-Q Exam Quiz",       num: "Quiz", level: "SL+HL", group: "QUIZ", idxLabel: "24-Q Exam Quiz" },
  { file: "p1-standard-solution.html",               title: "Lab 1: Preparing a Standardised Solution",                    short: "Lab 1 Std Soln",       num: "Lab 1",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 1 of 10" },
  { file: "p2-titration.html",                       title: "Lab 2: Acid–Base & Redox Titration Technique",                short: "Lab 2 Titration",      num: "Lab 2",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 2 of 10" },
  { file: "p3-gas-collection.html",                  title: "Lab 3: Gas Collection (Water Displacement & Gas Syringe)",    short: "Lab 3 Gas Coll.",      num: "Lab 3",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 3 of 10" },
  { file: "p4-calorimetry.html",                     title: "Lab 4: Calorimetry & Enthalpy of Neutralisation",             short: "Lab 4 Calorimetry",    num: "Lab 4",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 4 of 10" },
  { file: "p5-spectrophotometry.html",               title: "Lab 5: Using a Spectrophotometer (Colorimetry & Beer–Lambert)", short: "Lab 5 Spec.",        num: "Lab 5",  level: "SL+HL", group: "LAB", idxLabel: "Model Lab · 5 of 10" },
  { file: "p6-electrochemical-cells.html",           title: "Lab 6: Electrochemical Cells (Voltaic Cells & E⊖)",           short: "Lab 6 Cells",          num: "Lab 6",  level: "SL+HL", group: "LAB", idxLabel: "Model Lab · 6 of 10" },
  { file: "p7-chromatography.html",                  title: "Lab 7: Chromatography (Paper & TLC)",                         short: "Lab 7 Chrom.",         num: "Lab 7",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 7 of 10" },
  { file: "p8-distillation-and-reflux.html",         title: "Lab 8: Distillation (Simple & Fractional) & Reflux",          short: "Lab 8 Dist/Reflux",    num: "Lab 8",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 8 of 10" },
  { file: "p9-recrystallisation.html",               title: "Lab 9: Recrystallisation (Purifying an Impure Solid)",        short: "Lab 9 Recryst.",       num: "Lab 9",  level: "SL",    group: "LAB", idxLabel: "Model Lab · 9 of 10" },
  { file: "p10-melting-point.html",                  title: "Lab 10: Melting Point Determination (Purity & Aspirin)",      short: "Lab 10 m.p.",          num: "Lab 10", level: "SL",    group: "LAB", idxLabel: "Model Lab · 10 of 10" }
];

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}

function byId(id) {
  return document.getElementById(id);
}

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const siteHead = host.closest(".site-head");
  if (!siteHead) return;
  const curLesson = LESSONS.find(function (l) { return l.file === activeFile; }) || LESSONS[0];

  host.className = "wrap head-main";
  const defaultLabel = activeFile === "index.html"
    ? 'All 21 Modules <span aria-hidden="true">&#9662;</span>'
    : curLesson.idxLabel + ' &middot; All Modules <span aria-hidden="true">&#9662;</span>';

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade11/">&larr; Grade 11</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code tools-code">Tools 1&ndash;3</span>' +
        '<span>Experimental Techniques, Technology &amp; Mathematics</span>' +
      '</a>' +
    '</div>' +
    '<button class="lesson-drawer-toggle" type="button" id="drawer-btn" aria-expanded="false" aria-controls="lesson-drawer">' + defaultLabel + '</button>';

  const drawer = el("nav", "lesson-drawer");
  drawer.id = "lesson-drawer";
  drawer.setAttribute("aria-label", "All lessons");
  drawer.hidden = true;

  function renderCard(l) {
    const cur = l.file === activeFile ? ' aria-current="page"' : "";
    const cls = "drawer-link" + (
      l.group === "T2" ? " tool2-item" :
      l.group === "T3" ? " tool3-item" :
      l.group === "INQ" ? " inq-item" :
      l.group === "QUIZ" ? " quiz-item" :
      l.group === "LAB" ? " lab-item" : ""
    );
    return '<a class="' + cls + '" href="' + l.file + '"' + cur + '><strong>' + l.idxLabel + '</strong>' + l.title + '</a>';
  }

  const mapCard = renderCard(LESSONS[0]);
  const t1Cards = LESSONS.filter(function (l) { return l.group === "T1"; }).map(renderCard).join("");
  const t2Cards = LESSONS.filter(function (l) { return l.group === "T2"; }).map(renderCard).join("");
  const t3Cards = LESSONS.filter(function (l) { return l.group === "T3"; }).map(renderCard).join("");
  const inqQuizCards = LESSONS.filter(function (l) { return l.group === "INQ" || l.group === "QUIZ"; }).map(renderCard).join("");
  const labCards = LESSONS.filter(function (l) { return l.group === "LAB"; }).map(renderCard).join("");

  drawer.innerHTML =
    '<div class="wrap">' +
      '<div class="drawer-group-label">Overview &amp; Data Booklet Reference</div>' +
      '<div class="drawer-grid">' + mapCard + '</div>' +
      '<div class="drawer-group-label">Tool 1 &middot; Experimental Techniques &amp; Qualitative Analysis (T1.1 to T1.4)</div>' +
      '<div class="drawer-grid">' + t1Cards + '</div>' +
      '<div class="drawer-group-label">Tool 2 &middot; Technology (T2)</div>' +
      '<div class="drawer-grid">' + t2Cards + '</div>' +
      '<div class="drawer-group-label">Tool 3 &middot; Mathematics, Uncertainties &amp; Graphing (T3.1 to T3.4)</div>' +
      '<div class="drawer-grid">' + t3Cards + '</div>' +
      '<div class="drawer-group-label">Inquiry 1&ndash;3, Paper 1B Strategy &amp; Full Exam Quiz</div>' +
      '<div class="drawer-grid">' + inqQuizCards + '</div>' +
      '<div class="drawer-group-label">Model Laboratory Deep-Dives (10 Core Practicals)</div>' +
      '<div class="drawer-grid">' + labCards + '</div>' +
    '</div>';
  siteHead.appendChild(drawer);

  const btn = byId("drawer-btn");
  function setDrawerOpen(open) {
    drawer.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.innerHTML = open ? 'Close menu <span aria-hidden="true">&#10005;</span>' : defaultLabel;
  }

  btn.addEventListener("click", function (ev) {
    ev.stopPropagation();
    setDrawerOpen(drawer.hidden);
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !drawer.hidden) {
      setDrawerOpen(false);
      btn.focus();
    }
  });
  document.addEventListener("click", function (ev) {
    if (!drawer.hidden && !siteHead.contains(ev.target)) setDrawerOpen(false);
  });
}

/* Automatic Guided Step-by-Step Mode on Lesson Pages */
function mountGuidedSteps(activeFile) {
  if (activeFile === "index.html" || activeFile === "quiz-paper1b-comprehensive.html") return;
  const lessonIdx = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const nextLesson = lessonIdx >= 0 && lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
  const sections = Array.prototype.slice.call(document.querySelectorAll("main > section.block"));
  if (sections.length <= 1) return;

  const siteHead = document.querySelector(".site-head");
  const hero = document.querySelector("main > section.hero");
  const barWrap = el("div", "step-bar-wrap");
  const barInner = el("div", "wrap step-bar-inner");
  const tabRow = el("div", "step-tabs");
  tabRow.setAttribute("role", "tablist");
  tabRow.setAttribute("aria-label", "Lesson steps");

  const viewAllBtn = el("button", "view-all-btn", "Show entire page");
  viewAllBtn.type = "button";
  viewAllBtn.setAttribute("aria-pressed", "false");

  let curStep = 0;
  let showAll = false;
  const visited = { 0: true };

  const tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  const stepTitles = sections.map(function (sec, idx) {
    if (tocLinks[idx]) return tocLinks[idx].textContent.replace(/^\s*\d+\.?\s+/, "").trim();
    const h2 = sec.querySelector("h2");
    return h2 ? h2.textContent.trim() : ("Part " + (idx + 1));
  });

  const tabBtns = stepTitles.map(function (title, idx) {
    const secId = sections[idx].id || ("step-panel-" + (idx + 1));
    sections[idx].id = secId;
    const tabId = "step-tab-" + (idx + 1);
    sections[idx].setAttribute("role", "tabpanel");
    sections[idx].setAttribute("aria-labelledby", tabId);

    const b = el("button", "step-tab tools-mode");
    const numSpan = el("span", "st-num", String(idx + 1));
    const txtSpan = el("span");
    txtSpan.textContent = title;
    b.appendChild(numSpan);
    b.appendChild(txtSpan);
    b.id = tabId;
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", secId);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true);
    });
    tabRow.appendChild(b);
    return b;
  });

  tabRow.addEventListener("keydown", function (ev) {
    let nextIdx = -1;
    if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      const delta = ev.key === "ArrowRight" ? 1 : -1;
      const activeIdx = tabBtns.indexOf(document.activeElement);
      const baseIdx = activeIdx >= 0 ? activeIdx : curStep;
      nextIdx = (baseIdx + delta + tabBtns.length) % tabBtns.length;
    } else if (ev.key === "Home") {
      nextIdx = 0;
    } else if (ev.key === "End") {
      nextIdx = tabBtns.length - 1;
    }
    if (nextIdx >= 0) {
      ev.preventDefault();
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(nextIdx, true);
      tabBtns[nextIdx].focus();
    }
  });

  tocLinks.forEach(function (link, idx) {
    if (idx < sections.length) {
      link.addEventListener("click", function (ev) {
        ev.preventDefault();
        showAll = false;
        viewAllBtn.setAttribute("aria-pressed", "false");
        viewAllBtn.textContent = "Show entire page";
        document.body.classList.remove("all-steps-mode");
        activateStep(idx, true);
      });
    }
  });

  const pagers = sections.map(function (sec, idx) {
    const wrap = sec.querySelector(".wrap");
    const pager = el("div", "step-pager");
    if (idx > 0) {
      const prevBtn = el("button", "step-pager-btn", "&larr; Step " + idx + ": " + stepTitles[idx - 1]);
      prevBtn.type = "button";
      prevBtn.addEventListener("click", function () { activateStep(idx - 1, true); });
      pager.appendChild(prevBtn);
    }
    if (idx < sections.length - 1) {
      const nextBtn = el("button", "step-pager-btn next tools-next", "Next &middot; Step " + (idx + 2) + ": " + stepTitles[idx + 1] + " &rarr;");
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () { activateStep(idx + 1, true); });
      pager.appendChild(nextBtn);
    } else if (nextLesson) {
      const curLesson = LESSONS[lessonIdx];
      const prefix = (curLesson && nextLesson.group !== curLesson.group) ? "Next Module" : "Next Lesson";
      const finishLink = el("a", "step-pager-btn next tools-next",
        prefix + " &middot; " + nextLesson.short + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next tools-next", "&#10003; All 21 Modules Complete &middot; Back to Course Map");
      doneLink.href = "index.html";
      pager.appendChild(doneLink);
    }
    wrap.appendChild(pager);
    return pager;
  });

  function activateStep(idx, scrollUp) {
    curStep = idx;
    visited[idx] = true;
    sections.forEach(function (sec, si) {
      sec.hidden = !showAll && (si !== idx);
    });
    pagers.forEach(function (pg) {
      pg.hidden = showAll;
    });
    tabBtns.forEach(function (b, bi) {
      const isAct = !showAll && bi === idx;
      b.classList.toggle("active", isAct);
      b.classList.toggle("visited", Boolean(visited[bi]));
      b.setAttribute("aria-selected", isAct ? "true" : "false");
      b.tabIndex = (showAll || isAct) ? 0 : -1;
    });
    if (tabBtns[idx] && tabRow.scrollWidth > tabRow.clientWidth) {
      tabRow.scrollLeft = Math.max(0, tabBtns[idx].offsetLeft - (tabRow.clientWidth - tabBtns[idx].offsetWidth) / 2);
    }
    if (scrollUp && !showAll) {
      const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
      const topY = barWrap.getBoundingClientRect().top + window.scrollY - headH;
      const noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, topY), behavior: noMotion ? "auto" : "smooth" });
    }
  }

  viewAllBtn.addEventListener("click", function () {
    showAll = !showAll;
    viewAllBtn.setAttribute("aria-pressed", showAll ? "true" : "false");
    viewAllBtn.textContent = showAll ? "Back to step-by-step mode" : "Show entire page";
    document.body.classList.toggle("all-steps-mode", showAll);
    activateStep(curStep, false);
  });

  barInner.appendChild(tabRow);
  barInner.appendChild(viewAllBtn);
  barWrap.appendChild(barInner);
  if (hero && hero.nextSibling) {
    hero.parentNode.insertBefore(barWrap, hero.nextSibling);
  }

  function syncFromHash() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    if (!hash) return false;
    const target = byId(hash);
    const foundIdx = sections.findIndex(function (sec) {
      return sec.id === hash || (target && sec.contains(target));
    });
    if (foundIdx >= 0) {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(foundIdx, false);
      requestAnimationFrame(function () {
        const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
        const target = byId(hash);
        const anchorEl = (target && target !== sections[foundIdx]) ? target : barWrap;
        const topY = anchorEl.getBoundingClientRect().top + window.scrollY - headH;
        window.scrollTo({ top: Math.max(0, topY), behavior: "auto" });
      });
      return true;
    }
    return false;
  }

  window.addEventListener("hashchange", syncFromHash);
  if (!syncFromHash()) {
    activateStep(0, false);
  }
}

function mountFoot(activeFile) {
  const host = document.querySelector("[data-foot]");
  if (!host) return;
  const idx = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  let html = "";
  if (prev) {
    const prevLbl = prev.file === "index.html" ? "&larr; Course Map" : "&larr; Previous Module";
    html += '<a href="' + prev.file + '"><small>' + prevLbl + '</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next Module &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "IB DP Chemistry (Tools 1, 2 & 3 · Inquiry & Paper 1B · 2025 Syllabus) · Dr Samuel Lee · ISNS · Keep this link within our class.";
  }
}

/* Expand closed <details> automatically when printing to PDF/A4 */
function mountPrintSupport() {
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details:not([open])").forEach(function (d) {
      d.dataset.printOpened = "1";
      d.open = true;
    });
  });
  window.addEventListener("afterprint", function () {
    document.querySelectorAll("details[data-print-opened]").forEach(function (d) {
      delete d.dataset.printOpened;
      d.open = false;
    });
  });
}

function mountChrome(activeFile) {
  mountNav(activeFile);
  mountGuidedSteps(activeFile);
  mountFoot(activeFile);
  mountPrintSupport();
}

/* Instant-feedback Quick Check */
function quickCheck(container, questions, opts) {
  opts = opts || {};
  if (!container || !questions || !questions.length) return null;
  container.innerHTML = "";

  const root = el("div", "qc" + (opts.hl ? " hl-qc" : ""));
  const head = el("div", "qc-head");
  head.appendChild(el("h3", null, opts.title || "Quick check"));
  const scoreTop = el("span", "qc-score", "Score: 0 / " + questions.length);
  scoreTop.setAttribute("aria-live", "polite");
  head.appendChild(scoreTop);
  root.appendChild(head);

  if (opts.note) {
    root.appendChild(el("p", "muted", opts.note));
  }

  const scoreBot = el("span", "qc-score", "Score: 0 / " + questions.length);
  let correct = 0;

  questions.forEach(function (q, qi) {
    const qEl = el("div", "qc-q");
    const stem = el("div", "stem", '<span class="qn">Q' + (qi + 1) + '.</span> ' + q.q);
    stem.id = (container.id || "qc") + "-q-" + qi;
    qEl.appendChild(stem);

    const optWrap = el("div", "qc-opts");
    optWrap.setAttribute("role", "group");
    optWrap.setAttribute("aria-labelledby", stem.id);
    const fb = el("div", "qc-fb");
    fb.setAttribute("aria-live", "polite");
    fb.innerHTML = "";

    q.o.forEach(function (text, oi) {
      const b = el("button", "qc-opt", text);
      b.type = "button";
      b.addEventListener("click", function () {
        if (qEl.dataset.done) return;
        qEl.dataset.done = "1";
        const isRight = oi === q.a;
        Array.prototype.forEach.call(optWrap.children, function (c) { c.disabled = true; });
        optWrap.children[q.a].classList.add("right");
        if (!isRight) b.classList.add("wrong");
        fb.className = "qc-fb " + (isRight ? "right" : "wrong");
        fb.innerHTML = (isRight ? "<strong>Correct.</strong> " : "<strong>Check the step:</strong> ") + q.e;
        if (isRight) correct += 1;
        const txt = "Score: " + correct + " / " + questions.length;
        scoreTop.textContent = txt;
        scoreBot.textContent = txt;
        if (typeof opts.onAnswer === "function") opts.onAnswer(q, isRight);
      });
      optWrap.appendChild(b);
    });

    qEl.appendChild(optWrap);
    qEl.appendChild(fb);
    root.appendChild(qEl);
  });

  const foot = el("div", "qc-foot");
  const resetBtn = el("button", "btn", "Reset quick check");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", function () {
    if (typeof opts.onReset === "function") opts.onReset();
    const fresh = quickCheck(container, questions, opts);
    if (fresh) {
      const firstOpt = fresh.querySelector(".qc-opt");
      if (firstOpt) firstOpt.focus();
    }
  });
  foot.appendChild(resetBtn);
  foot.appendChild(scoreBot);
  root.appendChild(foot);

  container.appendChild(root);
  return root;
}
