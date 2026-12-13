/* Dashboard: office desk strip, KPI cards, live summaries. Reads the public feed only. */
(function () {
  'use strict';
  var BM = window.BotMap, esc = BM.esc;
  var HOUR = 3600000, DAY = 86400000;
  var feed = null, lastError = null, clusters = {};
  var query = '', clusterFilter = '';
  var pinnedId = null, hoverId = null, builtSig = null;
  var $ = function (id) { return document.getElementById(id); };
  var floor = $('floor'), tip = $('tip');

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function isActive(b, now) { return b.last_active_ms != null && now - b.last_active_ms < HOUR; }
  function isToday(b, now) { return b.last_active_ms != null && now - b.last_active_ms < DAY; }
  function doingLabel(b, now) {
    var d = b.doing && b.doing !== 'Idle' ? b.doing : '';
    return d || (b.last_active_ms != null ? 'Active ' + BM.ago(b.last_active_ms, now) : 'Idle');
  }
  function byId(id) { return (feed.bots || []).filter(function (b) { return b.id === id; })[0]; }

  var fmtClock = new Intl.DateTimeFormat('en-GB', { timeZone: BM.TZ, weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  var fmtHM = new Intl.DateTimeFormat('en-GB', { timeZone: BM.TZ, hour: '2-digit', minute: '2-digit', hour12: false });
  var fmtDay = new Intl.DateTimeFormat('en-GB', { timeZone: BM.TZ, day: '2-digit', month: 'short' });
  function clockText(ms) { return fmtClock.format(new Date(ms)).replace(',', '') + ' ' + BM.TZ_ABBR; }
  function hm(ms) {
    var same = fmtDay.format(new Date(ms)) === fmtDay.format(new Date());
    return (same ? '' : fmtDay.format(new Date(ms)) + ' ') + fmtHM.format(new Date(ms)) + ' ' + BM.TZ_ABBR;
  }

  /* ---------- office ---------- */
  function sortedBots(cl) {
    return (feed.bots || []).filter(function (b) { return b.cluster === cl.key; })
      .sort(function (a, b) { return a.name.localeCompare(b.name); });
  }
  function colsFor(n) { return n <= 4 ? Math.max(1, n) : (n <= 6 ? 3 : 4); }

  function stationHtml(b, active, c, now) {
    var h = hash(b.id), d = -((h % 60) / 10), wd = 6 + (h % 50) / 10;
    var seat = active
      ? '<span class="person" aria-hidden="true"><span class="hd"></span><span class="bd"></span></span><span class="live-dot"></span>'
      : '<span class="chair" aria-hidden="true"></span>';
    var aisle = active
      ? '<span class="aisle"><span class="doing" data-doing>' + esc(doingLabel(b, now)) + '</span></span>'
      : '<span class="aisle" aria-hidden="true"><span class="walker-lane" style="--wd:' + wd.toFixed(1) + 's;--d:' + d.toFixed(1) + 's"><span class="walker"><span class="hd"></span><span class="bd"></span><span class="lg a"></span><span class="lg b"></span></span></span></span>';
    return '<button type="button" class="st ' + (active ? 'active' : 'idle') + '" data-id="' + esc(b.id) + '" style="--c:' + esc(c) + ';--d:' + d.toFixed(1) + 's" aria-label="' +
      esc(b.name + ', ' + (active ? 'at a desk' : 'walking') + ', ' + (b.doing || '')) + '">' +
      '<span class="desk">' + seat + '<span class="monitor"></span><span class="surface"></span></span>' + aisle +
      '<span class="pill"><span class="pd"></span><span class="nm">' + esc(b.name) + '</span></span></button>';
  }

  function buildOffice(now) {
    var cls = feed.clusters || [], parts = [], sig = [];
    cls.forEach(function (cl) {
      var bots = sortedBots(cl);
      if (!bots.length) return;
      var cols = colsFor(bots.length);
      var inner = bots.map(function (b) { var a = isActive(b, now); sig.push(b.id + (a ? '1' : '0') + b.name + b.cluster); return stationHtml(b, a, cl.color, now); }).join('');
      var act = bots.filter(function (b) { return isActive(b, now); }).length;
      parts.push('<div class="bay" data-cluster="' + esc(cl.key) + '" style="--c:' + esc(cl.color) + '"><div class="bay-h"><i></i>' + esc(cl.name) +
        '<span class="n">' + act + '/' + bots.length + ' at desk</span></div><div class="bay-grid" style="--cols:' + cols + '">' + inner + '</div></div>');
    });
    var s = sig.join('|');
    if (s === builtSig) return false;
    builtSig = s;
    floor.innerHTML = parts.length ? parts.join('') : '<p class="office-empty">No bots in the feed yet.</p>';
    applyFilter();
    return true;
  }

  function applyFilter() {
    var shown = 0;
    var bays = floor.querySelectorAll('.bay');
    for (var i = 0; i < bays.length; i++) {
      var bay = bays[i], any = false;
      var cells = bay.querySelectorAll('.st');
      for (var j = 0; j < cells.length; j++) {
        var b = byId(cells[j].getAttribute('data-id'));
        var ok = !!b && BM.matches(b, query, clusterFilter, clusters);
        cells[j].hidden = !ok;
        if (ok) { any = true; shown++; }
      }
      bay.hidden = !any;
    }
    var empty = floor.querySelector('.office-empty.filter');
    if (!shown && feed && feed.bots.length) {
      if (!empty) floor.insertAdjacentHTML('beforeend', '<p class="office-empty filter">No bots match your search.</p>');
    } else if (empty) empty.remove();
  }

  function updateOfficeText(now) {
    var cells = floor.querySelectorAll('.st.active [data-doing]');
    for (var i = 0; i < cells.length; i++) {
      var b = byId(cells[i].closest('.st').getAttribute('data-id'));
      if (b) cells[i].textContent = doingLabel(b, now);
    }
    var bays = floor.querySelectorAll('.bay');
    for (var k = 0; k < bays.length; k++) {
      var key = bays[k].getAttribute('data-cluster');
      var bs = (feed.bots || []).filter(function (b) { return b.cluster === key; });
      var a = bs.filter(function (b) { return isActive(b, now); }).length;
      var n = bays[k].querySelector('.n'); if (n) n.textContent = a + '/' + bs.length + ' at desk';
    }
  }

  function buildChips() {
    var el = $('chips');
    var html = '<button type="button" class="chip" data-k="" aria-pressed="' + (clusterFilter === '') + '"><span class="sw" style="--c:#90a4ae"></span>All <span class="n">' + (feed.bots || []).length + '</span></button>';
    (feed.clusters || []).forEach(function (c) {
      html += '<button type="button" class="chip" data-k="' + esc(c.key) + '" style="--c:' + esc(c.color) + '" aria-pressed="' + (clusterFilter === c.key) + '"><span class="sw"></span>' + esc(c.name) + ' <span class="n">' + c.bot_count + '</span></button>';
    });
    el.innerHTML = html;
  }

  /* ---------- tooltip ---------- */
  function showTip(cell, pin) {
    var b = byId(cell.getAttribute('data-id')); if (!b) return;
    var c = clusters[b.cluster], now = Date.now(), a = isActive(b, now);
    tip.innerHTML = '<div class="k"><i style="background:' + esc(c ? c.color : '#90a4ae') + '"></i>' + esc(c ? c.name : b.cluster) + '</div>' +
      '<h3>' + esc(b.name) + '</h3><p class="role">' + esc(b.role) + '</p><dl>' +
      '<dt>Status</dt><dd>' + (a ? 'At a desk' : 'Walking (idle)') + '</dd>' +
      '<dt>Doing</dt><dd><span class="doing-chip">' + esc(a ? doingLabel(b, now) : (b.doing || 'Idle')) + '</span></dd>' +
      '<dt>Last active</dt><dd>' + esc(b.last_active_ms == null ? 'No activity recorded' : BM.formatTime(b.last_active_ms) + ' · ' + BM.ago(b.last_active_ms, now)) + '</dd>' +
      '<dt>Turns (24h)</dt><dd>' + esc(b.activity_24h == null ? 0 : b.activity_24h) + '</dd></dl>';
    tip.hidden = false;
    tip.classList.toggle('pinned', !!pin);
    if (window.innerWidth > 720) {
      var r = cell.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = Math.min(Math.max(10, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 10);
      var y = r.bottom + 8; if (y + th > window.innerHeight - 10) y = Math.max(10, r.top - th - 8);
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    }
  }
  function hideTip() { tip.hidden = true; tip.classList.remove('pinned'); }
  function clearPin() {
    pinnedId = null;
    var p = floor.querySelectorAll('.st.pinned'); for (var i = 0; i < p.length; i++) p[i].classList.remove('pinned');
  }

  floor.addEventListener('mouseover', function (e) {
    var cell = e.target.closest && e.target.closest('.st'); if (!cell || pinnedId) return;
    hoverId = cell.getAttribute('data-id'); showTip(cell, false);
  });
  floor.addEventListener('mouseout', function (e) {
    var cell = e.target.closest && e.target.closest('.st'); if (!cell || pinnedId) return;
    if (e.relatedTarget && cell.contains(e.relatedTarget)) return;
    hoverId = null; hideTip();
  });
  floor.addEventListener('focusin', function (e) { var cell = e.target.closest && e.target.closest('.st'); if (cell && !pinnedId) showTip(cell, false); });
  floor.addEventListener('focusout', function () { if (!pinnedId) hideTip(); });
  floor.addEventListener('click', function (e) {
    var cell = e.target.closest && e.target.closest('.st'); if (!cell) return;
    var id = cell.getAttribute('data-id');
    if (pinnedId === id) { clearPin(); hideTip(); return; }
    clearPin(); pinnedId = id; cell.classList.add('pinned'); showTip(cell, true);
  });
  document.addEventListener('click', function (e) {
    if (!pinnedId) return;
    if (e.target.closest && (e.target.closest('.st') || e.target.closest('#tip'))) return;
    clearPin(); hideTip();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { clearPin(); hideTip(); } });
  window.addEventListener('scroll', function () { if (!tip.hidden && window.innerWidth > 720) { clearPin(); hideTip(); } }, { passive: true });

  /* ---------- KPI cards ---------- */
  function renderKpis(now) {
    var bots = feed.bots || [], total = bots.length;
    var act1 = bots.filter(function (b) { return isActive(b, now); });
    var act24 = bots.filter(function (b) { return isToday(b, now); });
    var turns = bots.reduce(function (s, b) { return s + (+b.activity_24h || 0); }, 0);
    var top = bots.slice().sort(function (a, b) { return (b.activity_24h || 0) - (a.activity_24h || 0); })[0];
    var cl = feed.clusters || [];
    var activeGroups = cl.filter(function (c) { return act24.some(function (b) { return b.cluster === c.key; }); }).length;
    var cap = 'Source: live bot feed · updated ' + BM.formatTime(feed.generated_at_ms);
    function card(label, value, unit, detail, cls) {
      return '<article class="kpi ' + (cls || '') + '"><div class="kl">' + esc(label) + '</div><div class="kv">' + esc(value) + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</div>' +
        '<div class="kd" title="' + esc(detail || '') + '">' + (detail ? esc(detail) : '&nbsp;') + '</div><div class="kc">' + esc(cap) + '</div></article>';
    }
    $('kpis').innerHTML =
      card('Active bots (last hour)', act1.length, '/ ' + total, 'At a desk right now', 'hot') +
      card('Active today (24h)', act24.length, '/ ' + total, 'Bots with activity in 24 h') +
      card('Activity turns (24h)', turns, '', 'Across all bots') +
      card('Total bots', total, '', 'In ' + cl.length + ' role groups') +
      card('Busiest bot (24h)', top ? (top.activity_24h || 0) : 0, 'turns', top && top.activity_24h ? top.name : 'No activity yet') +
      card('Active groups (24h)', activeGroups, '/ ' + cl.length, 'Role groups with activity');
  }

  /* ---------- bottom summaries ---------- */
  function renderSums(now) {
    var bots = feed.bots || [];
    var act1 = bots.filter(function (b) { return isActive(b, now); }).sort(function (a, b) { return b.last_active_ms - a.last_active_ms; });
    var act24 = bots.filter(function (b) { return isToday(b, now); });
    var ranked = bots.filter(function (b) { return (b.activity_24h || 0) > 0; }).sort(function (a, b) { return b.activity_24h - a.activity_24h; }).slice(0, 6);
    var maxT = ranked.length ? ranked[0].activity_24h : 1;
    var ticker = (feed.ticker || []).slice().sort(function (a, b) { return b.at_ms - a.at_ms; });
    function li(a, sub, t, extra) { return '<li><div class="a"><b>' + esc(a) + '</b><span>' + esc(sub) + '</span>' + (extra || '') + '</div><div class="t">' + esc(t) + '</div></li>'; }
    function list(items, none) { return items.length ? '<ul>' + items.join('') + '</ul>' : '<div class="none">' + esc(none) + '</div>'; }
    function panel(big, cap, body) { return '<article class="sum"><div class="big">' + esc(big) + '</div><div class="cap">' + esc(cap) + '</div>' + body + '</article>'; }
    $('sums').innerHTML =
      panel(act1.length, 'Active right now', list(act1.slice(0, 8).map(function (b) { return li(b.name, doingLabel(b, now), BM.ago(b.last_active_ms, now)); }), 'Nobody in the last hour. Everyone is walking.')) +
      panel(act24.length, 'Most active today', list(ranked.map(function (b) {
        return li(b.name, (clusters[b.cluster] ? clusters[b.cluster].name : ''), b.activity_24h + ' turns', '<span class="bar"><i style="width:' + Math.max(4, Math.round(100 * b.activity_24h / maxT)) + '%"></i></span>');
      }), 'No activity in the last 24 hours.')) +
      panel(ticker.length, 'Recent activity', list(ticker.slice(0, 8).map(function (t) { return li(t.name, t.what, hm(t.at_ms)); }), 'No recent activity.'));
  }

  function renderIntro(now) {
    $('intro').innerHTML = 'Last refreshed <b>' + esc(BM.formatTime(feed.generated_at_ms)) + '</b>. Live mode: the clock ticks in ' + esc(BM.TZ_ABBR) +
      '. Who is at a desk comes from real activity in the last hour. Hover or tap a bot for details.';
  }

  function render() {
    if (!feed) return;
    var now = Date.now();
    clusters = BM.clusterMap(feed);
    var rebuilt = buildOffice(now);
    if (!rebuilt) updateOfficeText(now);
    renderKpis(now); renderSums(now); renderIntro(now);
  }

  /* ---------- clock + badge ---------- */
  function tickClock() {
    var now = Date.now(), t = clockText(now);
    $('clock').textContent = t;
    $('legend').textContent = 'At a desk = active in the last hour · walking = idle · as of ' + t;
  }
  function tickBadge() { if (feed || lastError) BM.updateLiveBadge($('live'), feed, lastError); }

  /* ---------- controls ---------- */
  $('q').addEventListener('input', function (e) { query = e.target.value.trim(); applyFilter(); });
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.chip'); if (!b) return;
    clusterFilter = b.getAttribute('data-k') || '';
    var all = $('chips').querySelectorAll('.chip');
    for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', String((all[i].getAttribute('data-k') || '') === clusterFilter));
    applyFilter();
  });

  tickClock();
  setInterval(tickClock, 1000);
  setInterval(tickBadge, 5000);
  setInterval(function () { if (feed) render(); }, 30000);

  BM.startPolling({
    onData: function (f, info) {
      feed = f; lastError = null;
      $('notice').hidden = true;
      if (info.initial || $('chips').childElementCount === 0) buildChips();
      else if (info.changed) { var sel = clusterFilter; buildChips(); clusterFilter = sel; }
      render(); tickBadge();
    },
    onError: function (err, last) {
      lastError = err;
      if (!feed) { $('notice').hidden = false; $('notice').textContent = 'The live feed could not be loaded. Retrying every minute.'; $('intro').textContent = ''; }
      tickBadge();
    }
  });
})();
