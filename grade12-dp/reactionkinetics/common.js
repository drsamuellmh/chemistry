/* ==========================================================================
   Reactivity 2.2: Reaction Kinetics — shared navigation, formatting & quiz engine
   IB DP Chemistry (First Assessment 2025) · Grade 12 · Plain JS, zero CDN.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                      title: "Course Map & Overview",                          short: "Overview",      num: "R2.2", level: "ALL" },
  { file: "h1-rate-law.html",                title: "Rate Equations & Orders of Reaction",            short: "H1 Rate Law",   num: "H1",   level: "HL"  },
  { file: "h2-raw-data-to-graphs.html",      title: "Raw Data to Rate Graphs & All 9 Order Graphs",   short: "H2 9 Graphs",   num: "H2",   level: "HL"  },
  { file: "h3-initial-rates-and-k.html",     title: "Initial Rates Method & Rate Constant k",         short: "H3 Initial & k",num: "H3",   level: "HL"  },
  { file: "h4-reaction-mechanisms.html",     title: "Reaction Mechanisms, RDS & Intermediates",       short: "H4 Mechanisms", num: "H4",   level: "HL"  },
  { file: "h5-arrhenius.html",               title: "The Arrhenius Equation (Ea & A)",                short: "H5 Arrhenius",  num: "H5",   level: "HL"  },
  { file: "s1-measuring-rates.html",         title: "Measuring Rates, Tangents & Lab Methods",        short: "S1 Tangents",   num: "S1",   level: "SL"  },
  { file: "s2-collision-theory-factors.html",title: "Collision Theory, Kelvin KE & Rate Factors",     short: "S2 Collisions", num: "S2",   level: "SL"  },
  { file: "s3-activation-energy-mb.html",    title: "Activation Energy, Catalysts & Maxwell–Boltzmann",short: "S3 Ea & M–B",  num: "S3",   level: "SL"  }
];

const R_GAS = 8.31; // J K^-1 mol^-1 (IB Chemistry Data Booklet)

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}

function byId(id) {
  return document.getElementById(id);
}

function fmtSciHTML(num, sig) {
  sig = sig || 3;
  if (!isFinite(num) || num === 0) return "0";
  const abs = Math.abs(num);
  if (abs >= 0.01 && abs < 10000) {
    return Number(num.toPrecision(sig)).toString();
  }
  const exp = Math.floor(Math.log10(abs));
  const mant = num / Math.pow(10, exp);
  return mant.toFixed(sig - 1) + " &times; 10<sup>" + (exp < 0 ? "&minus;" + Math.abs(exp) : exp) + "</sup>";
}

function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const pills = LESSONS.map(function (l) {
    const cur = l.file === activeFile ? ' aria-current="page"' : "";
    const cls = l.level === "HL" ? ' class="hl-pill"' : "";
    return '<a href="' + l.file + '"' + cls + cur + ">" + l.short + "</a>";
  }).join("");

  host.innerHTML =
    '<div class="brand-group">' +
      '<a class="back-class" href="../../grade12/">&larr; Grade 12</a>' +
      '<a class="brand" href="index.html">' +
        '<span class="brand-code">R2.2</span>' +
        '<span>Reaction Kinetics</span>' +
      '</a>' +
    '</div>' +
    '<nav class="lesson-pills" aria-label="Kinetics lessons">' + pills + "</nav>";
}

function mountFoot(activeFile) {
  const host = document.querySelector("[data-foot]");
  if (!host) return;
  const idx = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  let html = "";
  if (prev) {
    html += '<a href="' + prev.file + '"><small>&larr; Previous</small><span>' +
      prev.num + " &middot; " + prev.title + "</span></a>";
  }
  if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next &rarr;</small><span>' +
      next.num + " &middot; " + next.title + "</span></a>";
  }
  host.innerHTML = html;

  const credit = document.querySelector("[data-credit]");
  if (credit) {
    credit.textContent = "Grade 12 IB DP Chemistry (Reactivity 2.2) · Dr Samuel Lee · ISNS · Keep this link within our class.";
  }
}

function mountChrome(activeFile) {
  mountNav(activeFile);
  mountFoot(activeFile);
}

/* Instant-feedback Quick Check (supports HTML sub/sup in stems, options, and explanations) */
function quickCheck(container, questions, opts) {
  opts = opts || {};
  if (!container || !questions || !questions.length) return null;
  container.innerHTML = "";

  const root = el("div", "qc" + (opts.hl ? " hl-qc" : ""));
  const head = el("div", "qc-head");
  head.appendChild(el("h3", null, opts.title || "Quick check"));
  const score = el("span", "qc-score", "Score: 0 / " + questions.length);
  head.appendChild(score);
  root.appendChild(head);

  if (opts.note) {
    root.appendChild(el("p", "muted", opts.note));
  }

  let correct = 0;

  questions.forEach(function (q, qi) {
    const qEl = el("div", "qc-q");
    const stem = el("div", "stem", '<span class="qn">Q' + (qi + 1) + '.</span> ' + q.q);
    qEl.appendChild(stem);

    const optWrap = el("div", "qc-opts");
    const fb = el("div", "qc-fb");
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
        if (isRight) correct += 1;
        score.textContent = "Score: " + correct + " / " + questions.length;
      });
      optWrap.appendChild(b);
    });

    qEl.appendChild(optWrap);
    qEl.appendChild(fb);
    root.appendChild(qEl);
  });

  const resetRow = el("div", "btn-row");
  const resetBtn = el("button", "btn", "Reset quick check");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", function () {
    quickCheck(container, questions, opts);
  });
  resetRow.appendChild(resetBtn);
  root.appendChild(resetRow);

  container.appendChild(root);
  return root;
}
