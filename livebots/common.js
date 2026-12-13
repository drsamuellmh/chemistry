/* Shared helpers: feed loading, light polling, time formatting, escaping. */
(function () {
  'use strict';
  const TZ = window.DISPLAY_TZ || 'Asia/Kuala_Lumpur';
  const TZ_ABBR = window.DISPLAY_TZ_ABBR || 'MYT';
  const POLL_MS = 60000;
  const STALE_MS = 10 * 60000;
  const DOWN_MS = 60 * 60000;
  const MIN_10 = 600000;
  const HOUR_24 = 86400000;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  const fmtTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false
  });

  function formatTime(ms) {
    if (ms == null) return 'No activity recorded';
    return fmtTime.format(new Date(ms)).replace(',', '') + ' ' + TZ_ABBR;
  }

  function ago(ms, now) {
    if (ms == null) return 'never';
    const d = Math.max(0, (now == null ? Date.now() : now) - ms);
    const s = Math.floor(d / 1000);
    if (s < 60) return s + 's ago';
    const m = Math.floor(s / 60);
    if (m < 60) return m + 'm ago';
    const h = Math.floor(m / 60);
    if (h < 24) return h + 'h ago';
    const days = Math.floor(h / 24);
    return days + 'd ago';
  }

  function tier(bot, now) {
    if (bot.last_active_ms == null) return 'dim';
    const age = now - bot.last_active_ms;
    if (age < MIN_10) return 'pulsing';
    if (age < HOUR_24) return 'glowing';
    return 'dim';
  }

  function signature(feed) {
    return JSON.stringify([feed.bots, feed.projects, feed.ticker, feed.clusters]);
  }

  async function fetchFeed() {
    const url = (window.FEED_URL || 'status.json') + '?t=' + Date.now();
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (!data || !Array.isArray(data.bots) || !Array.isArray(data.clusters)) throw new Error('bad feed');
    data.projects = Array.isArray(data.projects) ? data.projects : [];
    data.ticker = Array.isArray(data.ticker) ? data.ticker : [];
    return data;
  }

  /* Poller: calls onData(feed, {changed}) — changed=false when only timestamps moved. */
  function startPolling(handlers) {
    let lastSig = null;
    let lastFeed = null;
    let timer = null;
    async function tick(initial) {
      try {
        const feed = await fetchFeed();
        const sig = signature(feed);
        const changed = sig !== lastSig;
        lastSig = sig;
        lastFeed = feed;
        handlers.onData(feed, { changed: changed, initial: !!initial });
      } catch (e) {
        handlers.onError && handlers.onError(e, lastFeed);
      }
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(async function () { await tick(false); schedule(); }, POLL_MS);
    }
    tick(true).then(schedule);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { tick(false); schedule(); }
    });
  }

  function updateLiveBadge(el, feed, error) {
    if (!el) return;
    const dot = '<span class="dot" aria-hidden="true"></span>';
    if (error && !feed) {
      el.className = 'live down';
      el.innerHTML = dot + 'OFFLINE <span class="age">feed unavailable</span>';
      return;
    }
    const age = Date.now() - feed.generated_at_ms;
    let cls = 'live', label = 'LIVE';
    if (error || age >= DOWN_MS) { cls = 'live down'; label = error ? 'OFFLINE' : 'STALE'; }
    else if (age >= STALE_MS) { cls = 'live stale'; label = 'STALE'; }
    el.className = cls;
    el.innerHTML = dot + label + ' <span class="age">updated ' + esc(ago(feed.generated_at_ms)) + '</span>';
    el.title = 'Feed generated ' + formatTime(feed.generated_at_ms);
  }

  function renderStats(el, feed) {
    if (!el || !feed) return;
    const s = feed.stats || {};
    el.innerHTML =
      stat(s.bot_count, 'Bots') +
      stat(s.active_10m, 'Active 10 min', 'hot') +
      stat(s.active_24h, 'Active 24 h') +
      stat(s.cluster_count, 'Clusters') +
      (s.project_count ? stat(s.project_count, 'Projects') : '');
    function stat(v, label, cls) {
      return '<div class="stat ' + (cls || '') + '"><b>' + esc(v == null ? '–' : v) + '</b><span>' + esc(label) + '</span></div>';
    }
  }

  function renderTicker(el, feed) {
    if (!el) return;
    const items = (feed && feed.ticker) || [];
    if (!items.length) {
      el.innerHTML = '<span class="empty">No recent activity in the last 7 days.</span>';
      return;
    }
    const html = items.map(function (t) {
      return '<span class="item"><b>' + esc(t.name) + '</b><span>' + esc(t.what) + '</span><time>' +
        esc(ago(t.at_ms)) + '</time></span>';
    }).join('');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || items.length < 3) {
      el.innerHTML = html;
      el.style.animation = 'none';
      return;
    }
    el.innerHTML = html + html;
    const seconds = Math.max(30, items.length * 6);
    el.style.animation = 'tickerScroll ' + seconds + 's linear infinite';
  }

  function clusterMap(feed) {
    const m = {};
    (feed.clusters || []).forEach(function (c) { m[c.key] = c; });
    return m;
  }

  function matches(bot, q, clusterKey, clusters) {
    if (clusterKey && bot.cluster !== clusterKey) return false;
    if (!q) return true;
    const c = clusters[bot.cluster];
    const hay = (bot.name + ' ' + bot.role + ' ' + (c ? c.name : '') + ' ' + bot.id).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  window.BotMap = {
    esc: esc, ago: ago, formatTime: formatTime, tier: tier, startPolling: startPolling,
    updateLiveBadge: updateLiveBadge, renderStats: renderStats, renderTicker: renderTicker,
    clusterMap: clusterMap, matches: matches, TZ: TZ, TZ_ABBR: TZ_ABBR
  };
})();
