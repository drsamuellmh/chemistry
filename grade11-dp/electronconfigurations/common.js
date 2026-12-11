/* ==========================================================================
   Structure 1.3: Electron Configurations · Student-First Navigation & Step Engine
   Plain JS, zero external requests.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                             title: "Course Map & Overview",                                      short: "Course Map",          num: "S1.3", level: "ALL", idxLabel: "Course Map" },
  { file: "s1-em-spectrum-and-spectra.html",        title: "The Electromagnetic Spectrum & Continuous vs Line Spectra",  short: "S1 EM & Spectra",     num: "S1",   level: "SL",  idxLabel: "Core 1 of 4 (S1)" },
  { file: "s2-hydrogen-emission-spectrum.html",     title: "Hydrogen Emission Spectrum & Discrete Energy Levels",        short: "S2 H Spectrum",       num: "S2",   level: "SL",  idxLabel: "Core 2 of 4 (S2)" },
  { file: "s3-shells-sublevels-orbitals.html",      title: "Energy Levels (2n²), Sublevels (s, p, d, f) & Orbitals",     short: "S3 Orbitals",         num: "S3",   level: "SL",  idxLabel: "Core 3 of 4 (S3)" },
  { file: "s4-writing-electron-configurations.html",title: "Writing Electron Configurations, Orbital Diagrams & Cr/Cu",  short: "S4 Configurations",   num: "S4",   level: "SL",  idxLabel: "Core 4 of 4 (S4)" },
  { file: "h1-convergence-and-ie-calc.html",        title: "Convergence Limit & Calculating First Ionisation Energy",    short: "H1 IE Calculations",  num: "H1",   level: "HL",  idxLabel: "HL 1 of 3 (H1)" },
  { file: "h2-first-ie-trends.html",                title: "Trends & Discontinuities in First Ionisation Energy",        short: "H2 IE Trends",        num: "H2",   level: "HL",  idxLabel: "HL 2 of 3 (H2)" },
  { file: "h3-successive-ie.html",                  title: "Successive Ionisation Energies, Log Plots & Group Deduction",short: "H3 Successive IEs",   num: "H3",   level: "HL",  idxLabel: "HL 3 of 3 (H3)" }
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

/* Shared helper to render arrow-in-box orbital diagrams cleanly */
function renderOrbitalBoxes(subshells) {
  return '<div class="orb-row">' + subshells.map(function (sub) {
    const boxes = [];
    for (let i = 0; i < sub.boxes; i++) {
      let arrows = "";
      let cls = "orb-box empty";
      const up = i < Math.min(sub.e, sub.boxes);
      const down = i < Math.max(0, sub.e - sub.boxes);
      if (up && down) {
        arrows = "&#8639;&#8642;";
        cls = "orb-box " + (sub.alert ? "alert" : (sub.hl ? "hl-exc" : "paired"));
      } else if (up) {
        arrows = "&#8639;";
        cls = "orb-box " + (sub.hl ? "hl-exc" : "single");
      }
      boxes.push('<span class="' + cls + '" aria-label="' + sub.label + ' orbital ' + (i + 1) + ': ' + (up && down ? 'paired electrons' : up ? 'one unpaired electron' : 'empty') + '">' + arrows + '</span>');
    }
    return '<div class="orb-group"><div class="orb-boxes">' + boxes.join("") + '</div><span class="orb-lbl">' + sub.label + '</span></div>';
  }).join("") + '</div>';
}

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const siteHead = host.closest(".site-head");
  const curLesson = LESSONS.find(function (l) { return l.file === activeFile; }) || LESSONS[0];

  host.className = "wrap head-main";
  const defaultLabel = activeFile === "index.html"
    ? "All 7 Lessons &#9662;"
    : curLesson.idxLabel + " &middot; All Lessons &#9662;";

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade11/">&larr; Grade 11</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">S1.3</span>' +
        '<span>Electron Configurations</span>' +
      '</a>' +
    '</div>' +
    '<button class="lesson-drawer-toggle" type="button" id="drawer-btn" aria-expanded="false" aria-controls="lesson-drawer-panel">' + defaultLabel + '</button>';

  const drawer = el("div", "lesson-drawer");
  drawer.id = "lesson-drawer-panel";
  drawer.hidden = true;

  function renderCard(l) {
    const cur = l.file === activeFile ? ' aria-current="page"' : "";
    const cls = "drawer-link" + (l.level === "HL" ? " hl-item" : "");
    return '<a class="' + cls + '" href="' + l.file + '"' + cur + '><strong>' + l.idxLabel + '</strong>' + l.title + '</a>';
  }

  const slCards = LESSONS.filter(function (l) { return l.level === "SL"; }).map(renderCard).join("");
  const hlCards = LESSONS.filter(function (l) { return l.level === "HL"; }).map(renderCard).join("");
  const mapCard = renderCard(LESSONS[0]);

  drawer.innerHTML =
    '<div class="wrap">' +
      '<div class="drawer-group-label">Overview</div>' +
      '<div class="drawer-grid">' + mapCard + '</div>' +
      '<div class="drawer-group-label">Part 1 &middot; Core Foundations (SL &amp; HL &middot; S1 to S4)</div>' +
      '<div class="drawer-grid">' + slCards + '</div>' +
      '<div class="drawer-group-label">Part 2 &middot; Additional Higher Level (HL Only &middot; H1 to H3)</div>' +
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

/* Automatic Guided Step-by-Step Mode on Lesson Pages */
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
    const sec = sections[idx];
    if (!sec.id) sec.id = "step-panel-" + idx;
    sec.setAttribute("role", "tabpanel");
    sec.setAttribute("aria-labelledby", tabId);
    const b = el("button", "step-tab" + (isHL ? " hl-mode" : ""), '<span class="st-num">' + (idx + 1) + '</span><span>' + title + '</span>');
    b.type = "button";
    b.id = tabId;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", sec.id);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true);
    });
    tabRow.appendChild(b);
    return b;
  });

  tabRow.addEventListener("keydown", function (ev) {
    let nextIdx = -1;
    if (ev.key === "ArrowRight") nextIdx = (curStep + 1) % tabBtns.length;
    else if (ev.key === "ArrowLeft") nextIdx = (curStep - 1 + tabBtns.length) % tabBtns.length;
    else if (ev.key === "Home") nextIdx = 0;
    else if (ev.key === "End") nextIdx = tabBtns.length - 1;
    if (nextIdx >= 0) {
      ev.preventDefault();
      showAll = false;
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(nextIdx, true);
      tabBtns[nextIdx].focus();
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
      const nextBtn = el("button", "step-pager-btn next" + (isHL ? " hl-next" : ""), "Next &middot; Step " + (idx + 2) + ": " + stepTitles[idx + 1] + " &rarr;");
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () { activateStep(idx + 1, true); });
      pager.appendChild(nextBtn);
    } else if (activeFile === "s4-writing-electron-configurations.html") {
      const group = el("div", "btn-row", "");
      group.style.marginLeft = "auto";
      group.innerHTML =
        '<a class="step-pager-btn" href="index.html">&#10003; SL Core Complete &middot; Course Map</a>' +
        '<a class="step-pager-btn next hl-next" href="h1-convergence-and-ie-calc.html">HL Students Continue &rarr; H1 IE Calculations</a>';
      pager.appendChild(group);
    } else if (nextLesson) {
      const finishLink = el("a", "step-pager-btn next" + (nextLesson.level === "HL" ? " hl-next" : ""),
        "Next Lesson &middot; " + nextLesson.num + ": " + nextLesson.short.replace(/^[SH]\d\s*/, "") + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next hl-next", "&#10003; All S1.3 Complete &middot; Back to Course Map");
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
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, topY), behavior: reduceMotion ? "auto" : "smooth" });
    }
    document.dispatchEvent(new CustomEvent("stepchange", { detail: { idx: idx, showAll: showAll } }));
  }

  viewAllBtn.addEventListener("click", function () {
    showAll = !showAll;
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
    const foundIdx = sections.findIndex(function (sec) {
      return sec.id === hash || sec.querySelector("#" + CSS.escape(hash));
    });
    if (foundIdx >= 0) {
      showAll = false;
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
    html += '<a href="' + prev.file + '"><small>&larr; Previous Lesson</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (activeFile === "s4-writing-electron-configurations.html") {
    html += '<a class="next" href="h1-convergence-and-ie-calc.html"><small>HL Extension Starts Next &rarr;</small><span>H1 &middot; Convergence Limit &amp; IE Calculations (HL Only)</span></a>';
  } else if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next Lesson &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 11 IB DP Chemistry (Structure 1.3) · Dr Samuel Lee · ISNS · Keep this link within our class.";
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
    fb.setAttribute("role", "status");
    fb.setAttribute("aria-live", "polite");
    fb.hidden = true;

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
        fb.hidden = false;
        fb.className = "qc-fb " + (isRight ? "right" : "wrong");
        fb.innerHTML = (isRight ? "<strong>Correct.</strong> " : "<strong>Check the step:</strong> ") + q.e;
        fb.tabIndex = -1;
        fb.focus();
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
  const reset = el("button", "btn", "Reset quiz");
  reset.type = "button";
  reset.addEventListener("click", function () {
    quickCheck(container, questions, opts);
    const firstOpt = container.querySelector(".qc-opt");
    if (firstOpt) firstOpt.focus();
  });
  foot.appendChild(reset);
  foot.appendChild(scoreBot);
  root.appendChild(foot);
  container.appendChild(root);
  return root;
}
