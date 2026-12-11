/* ==========================================================================
   Reactivity 1.2: Energy Cycles in Reactions · Student-First Navigation & Step Engine
   Plain JS, zero external requests.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                           title: "Course Map & Overview",                                           short: "Course Map",          num: "R1.2", level: "ALL", idxLabel: "Course Map" },
  { file: "s1-bond-enthalpies.html",              title: "Bond Breaking, Bond Forming & Average Bond Enthalpy Calculations", short: "S1 Bond Enthalpies",  num: "S1",   level: "SL",  idxLabel: "Core 1 of 2 (S1)" },
  { file: "s2-hess-law-cycles-and-equations.html",title: "Hess's Law: Energy Cycles & Algebraic Equation Manipulation",      short: "S2 Hess's Law",       num: "S2",   level: "SL",  idxLabel: "Core 2 of 2 (S2)" },
  { file: "h1-enthalpy-of-formation-cycles.html", title: "Standard Enthalpy of Formation (ΔH⦵f) Cycles & Formula",          short: "H1 ΔH⦵f Cycles",      num: "H1",   level: "HL",  idxLabel: "HL 1 of 3 (H1)" },
  { file: "h2-enthalpy-of-combustion-cycles.html",title: "Standard Enthalpy of Combustion (ΔH⦵c) Cycles & Formula",         short: "H2 ΔH⦵c Cycles",      num: "H2",   level: "HL",  idxLabel: "HL 2 of 3 (H2)" },
  { file: "h3-born-haber-cycles.html",            title: "Born-Haber Cycles: Univalent, Divalent Ions & Lattice Enthalpy",  short: "H3 Born-Haber",       num: "H3",   level: "HL",  idxLabel: "HL 3 of 3 (H3)" }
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

function escHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const siteHead = host.closest(".site-head");
  const curLesson = LESSONS.find(function (l) { return l.file === activeFile; }) || LESSONS[0];

  host.className = "wrap head-main";
  const defaultLabel = activeFile === "index.html"
    ? "All 5 Lessons &#9662;"
    : curLesson.idxLabel + " &middot; All Lessons &#9662;";

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade12/">&larr; Grade 12</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">R1.2</span>' +
        '<span>Energy Cycles in Reactions</span>' +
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
      '<div class="drawer-group-label">Part 1 &middot; Core Foundations (SL &amp; HL &middot; S1 to S2 &middot; 3 hours)</div>' +
      '<div class="drawer-grid">' + slCards + '</div>' +
      '<div class="drawer-group-label">Part 2 &middot; Additional Higher Level (HL Only &middot; H1 to H3 &middot; 5 hours)</div>' +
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
    const b = el("button", "step-tab" + (isHL ? " hl-mode" : ""), '<span class="st-num">' + (idx + 1) + '</span><span>' + escHtml(title) + '</span>');
    b.type = "button";
    const sec = sections[idx];
    if (!sec.id) sec.id = "step-panel-" + idx;
    b.id = "step-tab-" + idx;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", sec.id);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    sec.setAttribute("role", "tabpanel");
    sec.setAttribute("aria-labelledby", b.id);
    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true);
    });
    b.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { ev.preventDefault(); const n = (idx + 1) % tabBtns.length; tabBtns[n].focus(); tabBtns[n].click(); }
      if (ev.key === "ArrowLeft") { ev.preventDefault(); const p = (idx - 1 + tabBtns.length) % tabBtns.length; tabBtns[p].focus(); tabBtns[p].click(); }
      if (ev.key === "Home") { ev.preventDefault(); tabBtns[0].focus(); tabBtns[0].click(); }
      if (ev.key === "End") { ev.preventDefault(); const last = tabBtns.length - 1; tabBtns[last].focus(); tabBtns[last].click(); }
    });
    tabRow.appendChild(b);
    return b;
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
    } else if (activeFile === "s2-hess-law-cycles-and-equations.html") {
      const group = el("div", "btn-row", "");
      group.style.marginLeft = "auto";
      group.innerHTML =
        '<a class="step-pager-btn" href="index.html">&#10003; SL Core Complete &middot; Course Map</a>' +
        '<a class="step-pager-btn next hl-next" href="h1-enthalpy-of-formation-cycles.html">HL Students Continue &rarr; H1 &Delta;H&#10680;f Cycles</a>';
      pager.appendChild(group);
    } else if (nextLesson) {
      const finishLink = el("a", "step-pager-btn next" + (nextLesson.level === "HL" ? " hl-next" : ""),
        "Next Lesson &middot; " + nextLesson.num + ": " + nextLesson.short.replace(/^[SH]\d\s*/, "") + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next hl-next", "&#10003; All R1.2 Complete &middot; Back to Course Map");
      doneLink.href = "index.html";
      pager.appendChild(doneLink);
    }
    wrap.appendChild(pager);
    return pager;
  });

  function activateStep(idx, scrollUp, moveFocus) {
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
    if (moveFocus && !showAll && sections[idx]) {
      const h2 = sections[idx].querySelector("h2");
      if (h2) {
        if (!h2.hasAttribute("tabindex")) h2.setAttribute("tabindex", "-1");
        h2.focus({ preventScroll: true });
      }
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
    const foundIdx = sections.findIndex(function (sec) {
      return sec.id === hash || sec.querySelector("#" + CSS.escape(hash));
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
    html += '<a href="' + prev.file + '"><small>&larr; Previous Lesson</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (activeFile === "s2-hess-law-cycles-and-equations.html") {
    html += '<a class="next" href="h1-enthalpy-of-formation-cycles.html"><small>HL Extension Starts Next &rarr;</small><span>H1 &middot; Standard Enthalpy of Formation (&Delta;H&#10680;f) Cycles (HL Only)</span></a>';
  } else if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next Lesson &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 12 IB DP Chemistry (Reactivity 1.2) · Dr Samuel Lee · ISNS · Keep this link within our class.";
  }
}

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

    const order = q.o.map(function (text, origIdx) { return { text: text, isCorrect: origIdx === q.a }; });
    for (let si = order.length - 1; si > 0; si--) {
      const sj = Math.floor(Math.random() * (si + 1));
      const tmp = order[si]; order[si] = order[sj]; order[sj] = tmp;
    }
    const rightPos = order.findIndex(function (item) { return item.isCorrect; });

    order.forEach(function (item, oi) {
      const b = el("button", "qc-opt", item.text);
      b.type = "button";
      b.addEventListener("click", function () {
        if (qEl.dataset.done) return;
        qEl.dataset.done = "1";
        const isRight = oi === rightPos;
        Array.prototype.forEach.call(optWrap.children, function (c) { c.disabled = true; });
        optWrap.children[rightPos].classList.add("right");
        if (!isRight) b.classList.add("wrong");
        fb.hidden = false;
        fb.className = "qc-fb " + (isRight ? "right" : "wrong");
        fb.innerHTML = (isRight ? "<strong>Correct.</strong> " : "<strong>Check the step:</strong> ") + q.e;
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
