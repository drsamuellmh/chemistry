/* ==========================================================================
   Structure 1.4: Counting Particles by Mass: The Mole · Navigation & Step Engine
   Plain JS, zero external requests. Matches S1.1/R2.2 WAI-ARIA standard.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                               title: "Course Map &amp; Overview",                                         short: "Course Map",                num: "S1.4", level: "ALL", idxLabel: "Course Map" },
  { file: "s1-mole-and-relative-mass.html",           title: "The Mole, Avogadro Constant &amp; Relative Mass",                   short: "S1 Mole &amp; Ar/Mr",       num: "S1",   level: "SL",  idxLabel: "Core 1 of 5 (S1)" },
  { file: "s2-molar-mass-and-particles.html",         title: "Molar Mass, Mass&ndash;Mole&ndash;Particle Conversions",            short: "S2 Molar Mass",             num: "S2",   level: "SL",  idxLabel: "Core 2 of 5 (S2)" },
  { file: "s3-empirical-and-molecular-formula.html",  title: "Empirical Formula, % Composition &amp; Molecular Formula",          short: "S3 Empirical Formula",      num: "S3",   level: "SL",  idxLabel: "Core 3 of 5 (S3)" },
  { file: "s4-molar-concentration-and-dilutions.html",title: "Molar Concentration, ppm, Dilutions &amp; Lab Glassware",           short: "S4 Concentration",          num: "S4",   level: "SL",  idxLabel: "Core 4 of 5 (S4)" },
  { file: "s5-avogadros-law-and-gas-volumes.html",    title: "Avogadro's Law, STP Molar Volume &amp; Reacting Gas Volumes",       short: "S5 Avogadro's Law",         num: "S5",   level: "SL",  idxLabel: "Core 5 of 5 (S5)" }
];

const N_AVOGADRO = 6.02e23;   // mol^-1 (IB Chemistry Data Booklet Section 2)
const V_MOLAR_STP = 22.7;     // dm^3 mol^-1 at 273 K and 100 kPa (IB Data Booklet Section 2)

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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

/* Preserves trailing significant zeros and avoids leaking "1.00e+3" near 999.5..1000 */
function fmtSciHTML(num, sig) {
  sig = sig || 3;
  if (!isFinite(num) || num === 0) return "0";
  const sign = num < 0 ? "&minus;" : "";
  const abs = Math.abs(num);
  if (abs >= 0.01 && abs < Math.pow(10, sig)) {
    const plain = abs.toPrecision(sig);
    if (plain.indexOf("e") === -1 && plain.indexOf("E") === -1) {
      return sign + plain;
    }
  }
  let exp = Math.floor(Math.log10(abs));
  let mant = abs / Math.pow(10, exp);
  if (Number(mant.toFixed(sig - 1)) >= 10) {
    exp += 1;
    mant /= 10;
  }
  return sign + mant.toFixed(sig - 1) + " &times; 10<sup>" + (exp < 0 ? "&minus;" + Math.abs(exp) : exp) + "</sup>";
}

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const siteHead = host.closest(".site-head");
  if (!siteHead) return;
  const curLesson = LESSONS.find(function (l) { return l.file === activeFile; }) || LESSONS[0];

  host.className = "wrap head-main";
  const defaultLabel = activeFile === "index.html"
    ? "All 5 Lessons &#9662;"
    : curLesson.idxLabel + " &middot; All Lessons &#9662;";

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade11/">&larr; Grade 11</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">S1.4</span>' +
        '<span>The Mole</span>' +
      '</a>' +
    '</div>' +
    '<button class="lesson-drawer-toggle" type="button" id="drawer-btn" aria-expanded="false" aria-controls="lesson-drawer-panel">' + defaultLabel + '</button>';

  const drawer = el("nav", "lesson-drawer");
  drawer.id = "lesson-drawer-panel";
  drawer.setAttribute("aria-label", "All S1.4 lessons");
  drawer.hidden = true;

  function renderCard(l) {
    const cur = l.file === activeFile ? ' aria-current="page"' : "";
    return '<a class="drawer-link" href="' + l.file + '"' + cur + '><strong>' + l.idxLabel + '</strong>' + l.title + '</a>';
  }

  const slCards = LESSONS.filter(function (l) { return l.level === "SL"; }).map(renderCard).join("");
  const mapCard = renderCard(LESSONS[0]);

  drawer.innerHTML =
    '<div class="wrap">' +
      '<div class="drawer-group-label">Overview</div>' +
      '<div class="drawer-grid">' + mapCard + '</div>' +
      '<div class="drawer-group-label">Complete S1.4 Core (SL &amp; HL &middot; S1 to S5 &middot; No AHL Split)</div>' +
      '<div class="drawer-grid">' + slCards + '</div>' +
    '</div>';
  siteHead.appendChild(drawer);

  const btn = byId("drawer-btn");
  function setDrawerOpen(open, restoreFocus) {
    drawer.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.innerHTML = open ? "Close menu &#10005;" : defaultLabel;
    if (!open && restoreFocus) btn.focus();
  }

  btn.addEventListener("click", function (ev) {
    ev.stopPropagation();
    setDrawerOpen(drawer.hidden, false);
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !drawer.hidden) {
      setDrawerOpen(false, drawer.contains(document.activeElement));
    }
  });
  document.addEventListener("click", function (ev) {
    if (!drawer.hidden && !siteHead.contains(ev.target)) setDrawerOpen(false, false);
  });
  document.addEventListener("focusin", function (ev) {
    if (!drawer.hidden && !siteHead.contains(ev.target)) setDrawerOpen(false, false);
  });
}

/* Automatic Guided Step-by-Step Mode with Full WAI-ARIA Tablist Support */
function mountGuidedSteps(activeFile) {
  if (activeFile === "index.html") return;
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
    if (!sec.id) sec.id = "step-" + (idx + 1);
    if (tocLinks[idx]) return tocLinks[idx].textContent.replace(/^\d+\.\s*/, "").trim();
    const h2 = sec.querySelector("h2");
    return h2 ? h2.textContent.trim() : ("Part " + (idx + 1));
  });

  const tabBtns = stepTitles.map(function (title, idx) {
    const tabId = "step-tab-" + (idx + 1);
    const sec = sections[idx];
    sec.setAttribute("role", "tabpanel");
    sec.setAttribute("aria-labelledby", tabId);

    const b = el("button", "step-tab", '<span class="st-num">' + (idx + 1) + '</span><span>' + escapeHtml(title) + '</span>');
    b.id = tabId;
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", sec.id);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    b.tabIndex = idx === 0 ? 0 : -1;

    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true, false);
    });

    b.addEventListener("keydown", function (ev) {
      let targetIdx = null;
      if (ev.key === "ArrowRight") targetIdx = (idx + 1) % tabBtns.length;
      else if (ev.key === "ArrowLeft") targetIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (ev.key === "Home") targetIdx = 0;
      else if (ev.key === "End") targetIdx = tabBtns.length - 1;
      if (targetIdx !== null) {
        ev.preventDefault();
        showAll = false;
        viewAllBtn.setAttribute("aria-pressed", "false");
        viewAllBtn.textContent = "Show entire page";
        document.body.classList.remove("all-steps-mode");
        activateStep(targetIdx, true, false);
        tabBtns[targetIdx].focus();
      }
    });

    tabRow.appendChild(b);
    return b;
  });

  tocLinks.forEach(function (a, idx) {
    if (idx < sections.length) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        showAll = false;
        viewAllBtn.setAttribute("aria-pressed", "false");
        viewAllBtn.textContent = "Show entire page";
        document.body.classList.remove("all-steps-mode");
        activateStep(idx, true, true);
      });
    }
  });

  const pagers = sections.map(function (sec, idx) {
    const wrap = sec.querySelector(".wrap");
    const pager = el("div", "step-pager");
    if (idx > 0) {
      const prevBtn = el("button", "step-pager-btn", "&larr; Step " + idx + ": " + escapeHtml(stepTitles[idx - 1]));
      prevBtn.type = "button";
      prevBtn.addEventListener("click", function () { activateStep(idx - 1, true, true); });
      pager.appendChild(prevBtn);
    }
    if (idx < sections.length - 1) {
      const nextBtn = el("button", "step-pager-btn next", "Next &middot; Step " + (idx + 2) + ": " + escapeHtml(stepTitles[idx + 1]) + " &rarr;");
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () { activateStep(idx + 1, true, true); });
      pager.appendChild(nextBtn);
    } else if (nextLesson) {
      const finishLink = el("a", "step-pager-btn next",
        "Next Lesson &middot; " + nextLesson.num + ": " + nextLesson.short.replace(/^S\d\s*/, "") + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next", "&#10003; All S1.4 Complete &middot; Back to Course Map");
      doneLink.href = "index.html";
      pager.appendChild(doneLink);
    }
    wrap.appendChild(pager);
    return pager;
  });

  function activateStep(idx, scrollUp, focusHeading) {
    curStep = idx;
    visited[idx] = true;
    tabRow.setAttribute("role", showAll ? "group" : "tablist");
    sections.forEach(function (sec, si) {
      sec.hidden = !showAll && (si !== idx);
      sec.setAttribute("role", showAll ? "region" : "tabpanel");
    });
    pagers.forEach(function (pg) {
      pg.hidden = showAll;
    });
    tabBtns.forEach(function (b, bi) {
      const isAct = !showAll && bi === idx;
      b.classList.toggle("active", isAct);
      b.classList.toggle("visited", Boolean(visited[bi]));
      b.setAttribute("aria-selected", isAct ? "true" : "false");
      b.tabIndex = showAll ? 0 : (isAct ? 0 : -1);
    });
    if (tabBtns[idx] && tabRow.scrollWidth > tabRow.clientWidth) {
      tabRow.scrollLeft = Math.max(0, tabBtns[idx].offsetLeft - (tabRow.clientWidth - tabBtns[idx].offsetWidth) / 2);
    }
    if (scrollUp && !showAll) {
      const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
      const topY = barWrap.getBoundingClientRect().top + window.scrollY - headH;
      window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
    }
    if (focusHeading && !showAll) {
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
    const prevLbl = prev.file === "index.html" ? "&larr; Back to Overview" : "&larr; Previous Lesson";
    html += '<a href="' + prev.file + '"><small>' + prevLbl + '</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next Lesson &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  } else if (activeFile !== "index.html") {
    html += '<a class="next" href="index.html"><small>&#10003; All S1.4 Complete</small><span>Back to S1.4 Course Map &amp; Overview</span></a>';
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 11 IB DP Chemistry (Structure 1.4) · Dr Samuel Lee · ISNS · Keep this link within our class.";
  }
}

/* Expand closed <details> and hidden guided steps automatically when printing to PDF/A4 */
function mountPrintSupport() {
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details:not([open])").forEach(function (d) {
      d.dataset.printOpened = "1";
      d.open = true;
    });
    document.querySelectorAll("main > section.block[hidden]").forEach(function (s) {
      s.dataset.printShown = "1";
      s.hidden = false;
    });
  });
  window.addEventListener("afterprint", function () {
    document.querySelectorAll("details[data-print-opened]").forEach(function (d) {
      delete d.dataset.printOpened;
      d.open = false;
    });
    document.querySelectorAll("main > section.block[data-print-shown]").forEach(function (s) {
      delete s.dataset.printShown;
      if (!document.body.classList.contains("all-steps-mode")) {
        s.hidden = true;
      }
    });
  });
}

function mountChrome(activeFile) {
  mountNav(activeFile);
  mountGuidedSteps(activeFile);
  mountFoot(activeFile);
  mountPrintSupport();
}

/* Instant-feedback Quick Check (WAI-ARIA accessible) */
function quickCheck(container, questions, opts) {
  opts = opts || {};
  if (!container || !questions || !questions.length) return null;
  container.innerHTML = "";

  const root = el("div", "qc");
  const head = el("div", "qc-head");
  head.appendChild(el("h3", null, opts.title || "Quick check"));
  const scoreTop = el("span", "qc-score", "Score: 0 / " + questions.length);
  head.appendChild(scoreTop);
  root.appendChild(head);

  if (opts.note) {
    root.appendChild(el("p", "muted", opts.note));
  }

  const scoreBot = el("span", "qc-score", "Score: 0 / " + questions.length);
  let correct = 0;

  questions.forEach(function (q, qi) {
    const qEl = el("div", "qc-q");
    const stemId = (container.id || "qc") + "-q" + (qi + 1);
    const stem = el("div", "stem", '<span class="qn">Q' + (qi + 1) + '.</span> ' + q.q);
    stem.id = stemId;
    qEl.appendChild(stem);

    const optWrap = el("div", "qc-opts");
    optWrap.setAttribute("role", "group");
    optWrap.setAttribute("aria-labelledby", stemId);

    const fb = el("div", "qc-fb", "");
    fb.setAttribute("role", "status");
    fb.setAttribute("aria-atomic", "true");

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
    quickCheck(container, questions, opts);
    const firstOpt = container.querySelector(".qc-opt");
    if (firstOpt) firstOpt.focus();
  });
  foot.appendChild(resetBtn);
  foot.appendChild(scoreBot);
  root.appendChild(foot);

  container.appendChild(root);
  return root;
}
