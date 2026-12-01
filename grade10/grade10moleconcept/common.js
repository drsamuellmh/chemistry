/* ==========================================================================
   The Mole Concept & Stoichiometry — shared engine
   Grade 10 MYP Chemistry (Unit 1: S1–S8). Plain JS, no CDN, works offline.
   ========================================================================== */

const LESSONS = [
  { file: "index.html",                    title: "Home",                                   short: "Home",           num: "" },
  { file: "01-relative-mass.html",         title: "Relative atomic & formula mass",         short: "S1 Aᵣ & Mᵣ",     num: "S1" },
  { file: "02-percentage-conservation.html", title: "Percentage composition & mass",        short: "S2 % & Mass",    num: "S2" },
  { file: "03-the-mole.html",              title: "The mole & Avogadro constant",           short: "S3 The Mole",    num: "S3" },
  { file: "04-mole-practice.html",         title: "Mass, moles & particles bridge",         short: "S4 Bridge",      num: "S4" },
  { file: "05-empirical-molecular.html",   title: "Empirical & molecular formulae",         short: "S5 Formulae",    num: "S5" },
  { file: "06-reacting-limiting.html",     title: "Reacting masses & limiting reactant",    short: "S6 Limiting",    num: "S6" },
  { file: "07-gas-concentration.html",     title: "Gas volumes & solution concentration",   short: "S7 Gas & Conc",  num: "S7" },
  { file: "08-yield-purity-review.html",   title: "Yield, purity & mixed review",           short: "S8 Review",      num: "S8" }
];

const SITE = {
  brand: "The Mole Concept",
  tagline: "Grade 10 MYP Chemistry"
};

/* Standard IGCSE / MYP relative atomic masses used in Samuel's G10 decks */
const AR = {
  H: 1, He: 4, Li: 7, B: 11, C: 12, N: 14, O: 16, F: 19,
  Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5,
  K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127
};

const NA = 6.02e23;

/* ------------------------------------------------------------- utilities */
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
}
function byId(id) { return document.getElementById(id); }

function fmt(num, dp) {
  if (dp !== undefined) return Number(num).toFixed(dp);
  if (Math.abs(num) === 0) return "0";
  if (Math.abs(num) >= 1000 || Math.abs(num) < 0.001) return fmtSci(num);
  return Number(num.toPrecision(3)).toString();
}

function fmtSig(num, sig) {
  sig = sig || 3;
  if (num === 0) return "0";
  const abs = Math.abs(num);
  if (abs >= 1e5 || abs < 1e-3) return fmtSci(num, sig - 1);
  return Number(num).toPrecision(sig);
}

function fmtSci(num, dp) {
  dp = dp === undefined ? 2 : dp;
  if (num === 0) return "0";
  const exp = Math.floor(Math.log10(Math.abs(num)));
  const mant = num / Math.pow(10, exp);
  const supMap = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  const expStr = String(exp).split("").map(function (ch) { return supMap[ch] || ch; }).join("");
  return mant.toFixed(dp) + " × 10" + expStr;
}

/* ------------------------------------------------------------ header/nav */
function mountNav(activeFile) {
  const host = document.querySelector("[data-nav]");
  if (!host) return;
  const pills = LESSONS
    .filter(function (l) { return l.file !== "index.html"; })
    .map(function (l) {
      const cur = l.file === activeFile ? ' aria-current="page"' : "";
      return '<a href="' + l.file + '"' + cur + '>' + l.short + '</a>';
    })
    .join("");
  host.innerHTML =
    '<a class="brand" href="index.html">' +
      '<span class="mini-tile">mol</span>' +
      "<span>" + SITE.brand + "</span>" +
    "</a>" +
    '<nav class="lesson-pills" aria-label="Lessons">' + pills + "</nav>";
}

function mountFoot(activeFile) {
  const host = document.querySelector("[data-foot]");
  if (!host) return;
  const i = LESSONS.findIndex(function (l) { return l.file === activeFile; });
  const prev = i > 0 ? LESSONS[i - 1] : null;
  const next = i >= 0 && i < LESSONS.length - 1 ? LESSONS[i + 1] : null;
  let html = "";
  if (prev) {
    html += '<a href="' + prev.file + '"><small>Previous</small><span>' +
            (prev.num ? prev.num + " · " : "") + prev.title + "</span></a>";
  }
  if (next) {
    html += '<a class="next" href="' + next.file + '"><small>Next</small><span>' +
            (next.num ? next.num + " · " : "") + next.title + "</span></a>";
  }
  host.innerHTML = html;
}

function mountChrome(activeFile) {
  mountNav(activeFile);
  mountFoot(activeFile);
}

/* ----------------------------------------------------------- quick check */
/* quickCheck(container, [{ q: stem, o: [options], a: index, e: explanation }], opts) */
function quickCheck(container, questions, opts) {
  opts = opts || {};
  if (!container || !questions || !questions.length) return null;

  const root = el("div", "qc");
  const head = el("div", "qc-head");
  head.appendChild(el("h3", null, opts.title || "Quick check"));
  const score = el("span", "qc-score", "Score 0 / " + questions.length);
  head.appendChild(score);
  root.appendChild(head);

  if (opts.dataNote) {
    root.appendChild(el("p", "muted mono", opts.dataNote));
  }

  let correct = 0;

  questions.forEach(function (q, qi) {
    const qEl = el("div", "qc-q");
    const stem = el("div", "stem");
    stem.appendChild(el("span", "qn", (qi + 1) + "."));
    stem.appendChild(document.createTextNode(" " + q.q));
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
        fb.innerHTML = (isRight ? "<b>Correct.</b> " : "<b>Not quite.</b> ") + q.e;
        if (isRight) correct += 1;
        score.textContent = "Score " + correct + " / " + questions.length;
      });
      optWrap.appendChild(b);
    });

    qEl.appendChild(optWrap);
    qEl.appendChild(fb);
    root.appendChild(qEl);
  });

  const resetRow = el("div", "btn-row");
  const resetBtn = el("button", "btn", "Try again");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", function () {
    container.innerHTML = "";
    quickCheck(container, questions, opts);
  });
  resetRow.appendChild(resetBtn);
  root.appendChild(resetRow);

  container.appendChild(root);
  return root;
}
