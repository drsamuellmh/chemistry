/* ==========================================================================
   Structure 3.2: Functional Groups: Classification of Organic Compounds
   Student-First Navigation & Step Engine · Plain JS, zero external requests.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                      title: "Course Map & Overview",                                                      short: "Course Map",               num: "S3.2", level: "ALL", idxLabel: "Course Map" },
  { file: "s1-representing-formulas.html",   title: "Representing Formulas of Organic Compounds",                                 short: "S1 Organic Formulas",      num: "S1",   level: "SL",  idxLabel: "Core 1 of 5 (S1)" },
  { file: "s2-functional-groups.html",       title: "Functional Groups & Classes of Organic Compounds",                           short: "S2 Functional Groups",     num: "S2",   level: "SL",  idxLabel: "Core 2 of 5 (S2)" },
  { file: "s3-homologous-series.html",       title: "Homologous Series & Physical Property Trends",                               short: "S3 Homologous Series",     num: "S3",   level: "SL",  idxLabel: "Core 3 of 5 (S3)" },
  { file: "s4-iupac-nomenclature.html",      title: "IUPAC Nomenclature: Naming & Drawing Organic Compounds",                     short: "S4 IUPAC Naming",          num: "S4",   level: "SL",  idxLabel: "Core 4 of 5 (S4)" },
  { file: "s5-structural-isomers.html",      title: "Structural Isomers & Primary, Secondary, Tertiary Classes",                  short: "S5 Structural Isomers",    num: "S5",   level: "SL",  idxLabel: "Core 5 of 5 (S5)" },
  { file: "h1-cis-trans-isomers-hl.html",    title: "Stereoisomers: Cis-Trans (Geometric) Isomers in Alkenes & Cycloalkanes",     short: "H1 Cis-Trans Isomers",     num: "H1",   level: "HL",  idxLabel: "HL 1 of 7 (H1)" },
  { file: "h2-enantiomers-hl.html",          title: "Stereoisomers: Chiral Carbons, Enantiomers & Optical Activity",              short: "H2 Enantiomers",           num: "H2",   level: "HL",  idxLabel: "HL 2 of 7 (H2)" },
  { file: "h3-mass-spectrometry-hl.html",    title: "Mass Spectrometry (MS): Molecular Ions & Fragmentation Patterns",            short: "H3 Mass Spectrometry",     num: "H3",   level: "HL",  idxLabel: "HL 3 of 7 (H3)" },
  { file: "h4-infrared-spectroscopy-hl.html",title: "Infrared (IR) Spectroscopy & Greenhouse Gas Vibrations",                     short: "H4 IR Spectroscopy",       num: "H4",   level: "HL",  idxLabel: "HL 4 of 7 (H4)" },
  { file: "h5-proton-nmr-hl.html",           title: "Proton NMR (1H NMR): Chemical Environments, Shift & Integration",            short: "H5 1H NMR Basics",         num: "H5",   level: "HL",  idxLabel: "HL 5 of 7 (H5)" },
  { file: "h6-nmr-splitting-hl.html",        title: "Peak Splitting (Spin-Spin Coupling) & the n + 1 Rule in 1H NMR",             short: "H6 NMR Splitting",         num: "H6",   level: "HL",  idxLabel: "HL 6 of 7 (H6)" },
  { file: "h7-structural-analysis-hl.html",  title: "Integrated Structural Analysis: Combining IHD, MS, IR & 1H NMR",             short: "H7 Combined Analysis",     num: "H7",   level: "HL",  idxLabel: "HL 7 of 7 (H7)" }
];

function escHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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
    ? "All 12 Lessons &#9662;"
    : escHtml(curLesson.idxLabel) + " &middot; All Lessons &#9662;";

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade11/">&larr; Grade 11</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">S3.2</span>' +
        '<span>Functional Groups</span>' +
      '</a>' +
    '</div>' +
    '<button class="lesson-drawer-toggle" type="button" id="drawer-btn" aria-expanded="false" aria-controls="lesson-drawer">' + defaultLabel + '</button>';

  const drawer = el("nav", "lesson-drawer");
  drawer.id = "lesson-drawer";
  drawer.setAttribute("aria-label", "All S3.2 lessons");
  drawer.hidden = true;

  function renderCard(l) {
    const cur = l.file === activeFile ? ' aria-current="page"' : "";
    const cls = "drawer-link" + (l.level === "HL" ? " hl-item" : "");
    return '<a class="' + cls + '" href="' + escHtml(l.file) + '"' + cur + '><strong>' + escHtml(l.idxLabel) + '</strong>' + escHtml(l.title) + '</a>';
  }

  const slCards = LESSONS.filter(function (l) { return l.level === "SL"; }).map(renderCard).join("");
  const hlCards = LESSONS.filter(function (l) { return l.level === "HL"; }).map(renderCard).join("");
  const mapCard = renderCard(LESSONS[0]);

  drawer.innerHTML =
    '<div class="wrap">' +
      '<div class="drawer-group-label">Overview</div>' +
      '<div class="drawer-grid">' + mapCard + '</div>' +
      '<div class="drawer-group-label">Part 1 &middot; Core Foundations (SL &amp; HL &middot; S1 to S5)</div>' +
      '<div class="drawer-grid">' + slCards + '</div>' +
      '<div class="drawer-group-label">Part 2 &middot; Higher Level Extension (HL Only &middot; H1 to H7)</div>' +
      '<div class="drawer-grid">' + hlCards + '</div>' +
    '</div>';
  siteHead.appendChild(drawer);

  const btn = byId("drawer-btn");
  function setDrawerOpen(open) {
    drawer.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.innerHTML = open ? "Close menu &#10005;" : defaultLabel;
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

/* Automatic Guided Step-by-Step Mode on Lesson Pages with WAI-ARIA tablist/tabpanel */
function mountGuidedSteps(activeFile) {
  if (activeFile === "index.html") return;
  const lessonIdx = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const curLesson = LESSONS[lessonIdx];
  const nextLesson = lessonIdx >= 0 && lessonIdx < LESSONS.length - 1 ? LESSONS[lessonIdx + 1] : null;
  const isHL = curLesson && curLesson.level === "HL";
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
    if (tocLinks[idx]) return tocLinks[idx].textContent.replace(/^\d+\.\s*/, "").trim();
    const h2 = sec.querySelector("h2");
    return h2 ? h2.textContent.trim() : ("Part " + (idx + 1));
  });

  const tabBtns = stepTitles.map(function (title, idx) {
    const tabId = "step-tab-" + idx;
    const panelId = sections[idx].id || ("step-panel-" + idx);
    sections[idx].id = panelId;
    sections[idx].setAttribute("role", "tabpanel");
    sections[idx].setAttribute("aria-labelledby", tabId);

    const b = el("button", "step-tab" + (isHL ? " hl-mode" : ""), '<span class="st-num">' + (idx + 1) + '</span><span>' + escHtml(title) + '</span>');
    b.id = tabId;
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", panelId);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    b.tabIndex = idx === 0 ? 0 : -1;
    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true, false);
    });
    tabRow.appendChild(b);
    return b;
  });

  tabRow.addEventListener("keydown", function (ev) {
    if (showAll) return;
    let nextIdx = null;
    if (ev.key === "ArrowRight") nextIdx = (curStep + 1) % tabBtns.length;
    else if (ev.key === "ArrowLeft") nextIdx = (curStep - 1 + tabBtns.length) % tabBtns.length;
    else if (ev.key === "Home") nextIdx = 0;
    else if (ev.key === "End") nextIdx = tabBtns.length - 1;
    if (nextIdx !== null) {
      ev.preventDefault();
      activateStep(nextIdx, true, false);
      tabBtns[nextIdx].focus();
    }
  });

  const pagers = sections.map(function (sec, idx) {
    const wrap = sec.querySelector(".wrap");
    const pager = el("div", "step-pager");
    if (idx > 0) {
      const prevBtn = el("button", "step-pager-btn", "&larr; Step " + idx + ": " + escHtml(stepTitles[idx - 1]));
      prevBtn.type = "button";
      prevBtn.addEventListener("click", function () { activateStep(idx - 1, true, true); });
      pager.appendChild(prevBtn);
    }
    if (idx < sections.length - 1) {
      const nextBtn = el("button", "step-pager-btn next" + (isHL ? " hl-next" : ""), "Next &middot; Step " + (idx + 2) + ": " + escHtml(stepTitles[idx + 1]) + " &rarr;");
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () { activateStep(idx + 1, true, true); });
      pager.appendChild(nextBtn);
    } else if (activeFile === "s5-structural-isomers.html") {
      const group = el("div", "btn-row", "");
      group.style.marginLeft = "auto";
      group.innerHTML =
        '<a class="step-pager-btn" href="index.html">&#10003; SL Core Complete &middot; Course Map</a>' +
        '<a class="step-pager-btn next hl-next" href="h1-cis-trans-isomers-hl.html">HL Students Continue &rarr; H1 Cis-Trans Isomers</a>';
      pager.appendChild(group);
    } else if (nextLesson) {
      const finishLink = el("a", "step-pager-btn next" + (nextLesson.level === "HL" ? " hl-next" : ""),
        "Next Lesson &middot; " + escHtml(nextLesson.num) + ": " + escHtml(nextLesson.short.replace(/^[SH]\d\s*/, "")) + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next hl-next", "&#10003; All S3.2 Complete &middot; Back to Course Map");
      doneLink.href = "index.html";
      pager.appendChild(doneLink);
    }
    if (wrap) wrap.appendChild(pager);
    return pager;
  });

  function activateStep(idx, scrollUp, moveFocus) {
    curStep = idx;
    visited[idx] = true;
    sections.forEach(function (sec, si) {
      sec.hidden = !showAll && (si !== idx);
      if (showAll) {
        sec.removeAttribute("role");
        sec.removeAttribute("aria-labelledby");
      } else {
        sec.setAttribute("role", "tabpanel");
        sec.setAttribute("aria-labelledby", "step-tab-" + si);
      }
    });
    pagers.forEach(function (pg) {
      pg.hidden = showAll;
    });
    if (showAll) {
      tabRow.setAttribute("role", "group");
    } else {
      tabRow.setAttribute("role", "tablist");
    }
    tabBtns.forEach(function (b, bi) {
      const isAct = !showAll && bi === idx;
      b.classList.toggle("active", isAct);
      b.classList.toggle("visited", Boolean(visited[bi]));
      if (showAll) {
        b.removeAttribute("role");
        b.removeAttribute("aria-selected");
        b.removeAttribute("aria-controls");
        b.tabIndex = 0;
      } else {
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", isAct ? "true" : "false");
        b.setAttribute("aria-controls", sections[bi].id);
        b.tabIndex = isAct ? 0 : -1;
      }
    });
    if (tabBtns[idx] && tabRow.scrollWidth > tabRow.clientWidth) {
      tabRow.scrollLeft = Math.max(0, tabBtns[idx].offsetLeft - (tabRow.clientWidth - tabBtns[idx].offsetWidth) / 2);
    }
    if (scrollUp && !showAll) {
      const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
      const topY = barWrap.getBoundingClientRect().top + window.scrollY - headH;
      window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
    }
    if (moveFocus && !showAll) {
      const h2 = sections[idx].querySelector("h2");
      if (h2) {
        h2.tabIndex = -1;
        h2.focus({ preventScroll: true });
      }
    }
  }

  viewAllBtn.addEventListener("click", function () {
    showAll = !showAll;
    viewAllBtn.setAttribute("aria-pressed", showAll ? "true" : "false");
    viewAllBtn.textContent = showAll ? "Back to step-by-step mode" : "Show entire page";
    document.body.classList.toggle("all-steps-mode", showAll);
    activateStep(curStep, false, false);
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
    const foundIdx = sections.findIndex(function (sec) {
      return sec.id === hash || sec.querySelector("#" + CSS.escape(hash));
    });
    if (foundIdx >= 0) {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(foundIdx, false, false);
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
    activateStep(0, false, false);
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
    html += '<a href="' + escHtml(prev.file) + '"><small>&larr; Previous Lesson</small><span>' +
      escHtml(prev.num) + " &middot; " + escHtml(prev.title) + "</span></a>";
  }
  if (activeFile === "s5-structural-isomers.html") {
    html += '<a href="index.html"><small>&#10003; SL Core Complete</small><span>Back to S3.2 Course Map</span></a>';
    html += '<a class="next" href="h1-cis-trans-isomers-hl.html"><small>HL Extension Starts Next &rarr;</small><span>H1 &middot; Stereoisomers: Cis-Trans (Geometric) Isomers (HL Only)</span></a>';
  } else if (next) {
    html += '<a class="next" href="' + escHtml(next.file) + '"><small>Next Lesson &rarr;</small><span>' +
      escHtml(next.num) + " &middot; " + escHtml(next.title) + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 11 IB DP Chemistry (Structure 3.2) · Dr Samuel Lee · ISNS · Keep this link within our class.";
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
    qEl.appendChild(stem);

    const optWrap = el("div", "qc-opts");
    const fb = el("div", "qc-fb");
    fb.setAttribute("aria-live", "polite");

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
        fb.tabIndex = -1;
        fb.focus({ preventScroll: true });
        if (isRight) correct += 1;
        const txt = "Score: " + correct + " / " + questions.length;
        scoreTop.textContent = txt;
        scoreBot.textContent = txt;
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
    const rebuilt = quickCheck(container, questions, opts);
    if (rebuilt) {
      const h = rebuilt.querySelector("h3");
      if (h) { h.tabIndex = -1; h.focus(); }
    }
  });
  foot.appendChild(resetBtn);
  foot.appendChild(scoreBot);
  root.appendChild(foot);

  container.appendChild(root);
  return root;
}
