/* ==========================================================================
   Reactivity 3.4: Electron-Pair Sharing Reactions · Student-First Navigation & Step Engine
   Plain JS, zero external requests.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                                  title: "Course Map &amp; Overview",                                         short: "Course Map",                  num: "R3.4", level: "ALL", idxLabel: "Course Map" },
  { file: "s1-nucleophiles-and-substitution.html",       title: "Nucleophiles &amp; Nucleophilic Substitution",                      short: "S1 Nucleophiles",             num: "S1",   level: "SL",  idxLabel: "Core 1 of 3 (S1)" },
  { file: "s2-heterolytic-fission-and-arrows.html",      title: "Heterolytic Fission, Curly Arrows &amp; Coordination Bonds",        short: "S2 Heterolytic Fission",      num: "S2",   level: "SL",  idxLabel: "Core 2 of 3 (S2)" },
  { file: "s3-electrophiles-and-alkene-addition.html",   title: "Electrophiles &amp; Electrophilic Addition of Alkenes",             short: "S3 Alkene Addition",          num: "S3",   level: "SL",  idxLabel: "Core 3 of 3 (S3)" },
  { file: "h1-lewis-acids-and-bases.html",               title: "Lewis Acids, Lewis Bases &amp; Coordination Bonds",                 short: "H1 Lewis Acids &amp; Bases",  num: "H1",   level: "HL",  idxLabel: "HL 1 of 6 (H1)" },
  { file: "h2-ligands-and-complex-ions.html",            title: "Ligands, Coordination Number &amp; Complex Ion Charges",            short: "H2 Ligands &amp; Complexes",  num: "H2",   level: "HL",  idxLabel: "HL 2 of 6 (H2)" },
  { file: "h3-sn1-and-sn2-mechanisms.html",              title: "Nucleophilic Substitution Mechanisms: S<sub>N</sub>1 vs S<sub>N</sub>2", short: "H3 SN1 vs SN2",       num: "H3",   level: "HL",  idxLabel: "HL 3 of 6 (H3)" },
  { file: "h4-rates-of-nucleophilic-substitution.html",  title: "Relative Rates of Nucleophilic Substitution",                       short: "H4 Substitution Rates",       num: "H4",   level: "HL",  idxLabel: "HL 4 of 6 (H4)" },
  { file: "h5-electrophilic-addition-and-markovnikov.html", title: "Electrophilic Addition Mechanisms &amp; Markovnikov's Rule",       short: "H5 Addition &amp; Markovnikov", num: "H5", level: "HL",  idxLabel: "HL 5 of 6 (H5)" },
  { file: "h6-electrophilic-substitution-benzene.html",  title: "Electrophilic Substitution of Benzene &amp; Exam Checks",           short: "H6 Benzene Substitution",     num: "H6",   level: "HL",  idxLabel: "HL 6 of 6 (H6)" }
];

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

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const siteHead = host.closest(".site-head");
  if (!siteHead) return;
  const curLesson = LESSONS.find(function (l) { return l.file === activeFile; }) || LESSONS[0];

  host.className = "wrap head-main";
  const defaultLabel = activeFile === "index.html"
    ? "All 9 Lessons &#9662;"
    : curLesson.idxLabel + " &middot; All Lessons &#9662;";

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade12/">&larr; Grade 12</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">R3.4</span>' +
        '<span>Electron-Pair Sharing Reactions</span>' +
      '</a>' +
    '</div>' +
    '<button class="lesson-drawer-toggle" type="button" id="drawer-btn" aria-expanded="false" aria-controls="lesson-drawer-panel">' + defaultLabel + '</button>';

  const drawer = el("nav", "lesson-drawer");
  drawer.id = "lesson-drawer-panel";
  drawer.setAttribute("aria-label", "All R3.4 lessons");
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
      '<div class="drawer-group-label">Part 1 &middot; Core Foundations (SL &amp; HL &middot; S1 to S3)</div>' +
      '<div class="drawer-grid">' + slCards + '</div>' +
      '<div class="drawer-group-label">Part 2 &middot; Higher Level Extension (HL Only &middot; H1 to H6)</div>' +
      '<div class="drawer-grid">' + hlCards + '</div>' +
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

/* Automatic Guided Step-by-Step Mode on Lesson Pages */
function mountGuidedSteps(activeFile) {
  if (activeFile === "index.html") return;
  const lessonIdx = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const curLesson = lessonIdx >= 0 ? LESSONS[lessonIdx] : null;
  const isHL = curLesson && curLesson.level === "HL";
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
    if (tocLinks[idx]) return tocLinks[idx].textContent.replace(/^\d+\.\s*/, "").trim();
    const h2 = sec.querySelector("h2");
    return h2 ? h2.textContent.trim() : ("Part " + (idx + 1));
  });

  const tabBtns = stepTitles.map(function (title, idx) {
    const secId = sections[idx].id || ("step-panel-" + idx);
    sections[idx].id = secId;
    const tabId = "step-tab-" + idx;
    sections[idx].setAttribute("role", "tabpanel");
    sections[idx].setAttribute("aria-labelledby", tabId);

    const b = el("button", "step-tab" + (isHL ? " hl-mode" : ""), '<span class="st-num">' + (idx + 1) + '</span><span>' + escapeHtml(title) + '</span>');
    b.type = "button";
    b.id = tabId;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", secId);
    b.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    b.addEventListener("click", function () {
      showAll = false;
      viewAllBtn.setAttribute("aria-pressed", "false");
      viewAllBtn.textContent = "Show entire page";
      document.body.classList.remove("all-steps-mode");
      activateStep(idx, true, true);
    });
    b.addEventListener("keydown", function (ev) {
      let targetIdx = null;
      if (ev.key === "ArrowRight") targetIdx = (idx + 1) % tabBtns.length;
      else if (ev.key === "ArrowLeft") targetIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (ev.key === "Home") targetIdx = 0;
      else if (ev.key === "End") targetIdx = tabBtns.length - 1;
      if (targetIdx !== null) {
        ev.preventDefault();
        tabBtns[targetIdx].focus();
        tabBtns[targetIdx].click();
      }
    });
    tabRow.appendChild(b);
    return b;
  });

  const pagers = sections.map(function (sec, idx) {
    const wrap = sec.querySelector(".wrap");
    const pager = el("div", "step-pager");
    if (idx > 0) {
      const prevBtn = el("button", "step-pager-btn", "&larr; Step " + idx + ": " + escapeHtml(stepTitles[idx - 1]));
      prevBtn.type = "button";
      prevBtn.addEventListener("click", function () { activateStep(idx - 1, true, true, true); });
      pager.appendChild(prevBtn);
    }
    if (idx < sections.length - 1) {
      const nextBtn = el("button", "step-pager-btn next" + (isHL ? " hl-next" : ""), "Next &middot; Step " + (idx + 2) + ": " + escapeHtml(stepTitles[idx + 1]) + " &rarr;");
      nextBtn.type = "button";
      nextBtn.addEventListener("click", function () { activateStep(idx + 1, true, true, true); });
      pager.appendChild(nextBtn);
    } else if (activeFile === "s3-electrophiles-and-alkene-addition.html") {
      const group = el("div", "btn-row", "");
      group.style.marginLeft = "auto";
      group.innerHTML =
        '<a class="step-pager-btn" href="index.html">&#10003; SL Core Complete &middot; Course Map</a>' +
        '<a class="step-pager-btn next hl-next" href="h1-lewis-acids-and-bases.html">HL Students Continue &rarr; H1 Lewis Acids &amp; Bases</a>';
      pager.appendChild(group);
    } else if (nextLesson) {
      const finishLink = el("a", "step-pager-btn next" + (nextLesson.level === "HL" ? " hl-next" : ""),
        "Next Lesson &middot; " + nextLesson.num + ": " + nextLesson.short.replace(/^[SH]\d\s*/, "") + " &rarr;");
      finishLink.href = nextLesson.file;
      pager.appendChild(finishLink);
    } else {
      const doneLink = el("a", "step-pager-btn next hl-next", "&#10003; All R3.4 Complete &middot; Back to Course Map");
      doneLink.href = "index.html";
      pager.appendChild(doneLink);
    }
    if (wrap) wrap.appendChild(pager);
    return pager;
  });

  function activateStep(idx, scrollUp, updateUrl, moveFocus) {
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
      if (showAll) {
        b.removeAttribute("role");
        b.removeAttribute("aria-selected");
        b.tabIndex = 0;
      } else {
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", isAct ? "true" : "false");
        b.tabIndex = (bi === idx) ? 0 : -1;
      }
    });
    if (updateUrl && window.history && window.history.replaceState && window.location.hash) {
      try { window.history.replaceState(null, "", "#" + sections[idx].id); } catch (_) {}
    }
    if (tabBtns[idx] && tabRow.scrollWidth > tabRow.clientWidth) {
      tabRow.scrollLeft = Math.max(0, tabBtns[idx].offsetLeft - (tabRow.clientWidth - tabBtns[idx].offsetWidth) / 2);
    }
    if (moveFocus && !showAll) {
      const h2 = sections[idx].querySelector("h2");
      if (h2) {
        h2.tabIndex = -1;
        h2.focus({ preventScroll: true });
      }
    }
    if (scrollUp && !showAll) {
      const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
      const topY = barWrap.getBoundingClientRect().top + window.scrollY - headH;
      window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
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

  function syncFromHash(moveFocus) {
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
      activateStep(foundIdx, false, false, Boolean(moveFocus));
      requestAnimationFrame(function () {
        const headH = siteHead ? siteHead.offsetHeight + 8 : 68;
        const anchorEl = (target && target !== sections[foundIdx]) ? target : barWrap;
        const topY = anchorEl.getBoundingClientRect().top + window.scrollY - headH;
        window.scrollTo({ top: Math.max(0, topY), behavior: "auto" });
      });
      return true;
    }
    return false;
  }

  tocLinks.forEach(function (a) {
    const href = a.getAttribute("href") || "";
    if (href.charAt(0) === "#") {
      a.addEventListener("click", function (ev) {
        const h = href.slice(1);
        if (window.location.hash === href) {
          ev.preventDefault();
          syncFromHash(true);
        } else {
          ev.preventDefault();
          try { window.history.replaceState(null, "", href); } catch (_) { window.location.hash = h; }
          syncFromHash(true);
        }
      });
    }
  });

  window.addEventListener("hashchange", function () { syncFromHash(true); });
  if (!syncFromHash(false)) {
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
    const prevLabel = prev.file === "index.html" ? "&larr; Back to Overview" : "&larr; Previous Lesson";
    html += '<a href="' + prev.file + '"><small>' + prevLabel + '</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (activeFile === "s3-electrophiles-and-alkene-addition.html") {
    html += '<a href="index.html"><small>&#10003; SL Core Complete</small><span>Back to R3.4 Course Map</span></a>';
    html += '<a class="next" href="h1-lewis-acids-and-bases.html"><small>HL Extension Starts Next &rarr;</small><span>H1 &middot; Lewis Acids, Lewis Bases &amp; Coordination Bonds (HL Only)</span></a>';
  } else if (activeFile === "h6-electrophilic-substitution-benzene.html") {
    html += '<a class="next" href="index.html"><small>&#10003; All R3.4 Complete</small><span>Back to R3.4 Course Map &amp; Overview</span></a>';
  } else if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next Lesson &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 12 IB DP Chemistry (Reactivity 3.4) · Dr Samuel Lee · ISNS · Keep this link within our class.";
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

  const root = el("div", "qc");
  const head = el("div", "qc-head");
  const titleEl = el("h3", null, opts.title || "Quick check");
  titleEl.tabIndex = -1;
  head.appendChild(titleEl);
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
    const stemId = (container.id || "qc") + "-q-" + qi;
    const stem = el("div", "stem", '<span class="qn">Q' + (qi + 1) + '.</span> ' + q.q);
    stem.id = stemId;
    qEl.appendChild(stem);

    const optWrap = el("div", "qc-opts");
    optWrap.setAttribute("role", "group");
    optWrap.setAttribute("aria-labelledby", stemId);
    const fb = el("div", "qc-fb");
    fb.setAttribute("role", "status");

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
    quickCheck(container, questions, opts);
    const newTitle = container.querySelector(".qc-head h3");
    if (newTitle) newTitle.focus();
  });
  foot.appendChild(resetBtn);
  foot.appendChild(scoreBot);
  root.appendChild(foot);
  container.appendChild(root);
  return root;
}
