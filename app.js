/* ============================================================
   CrossLinked — application
   No build step, no dependencies beyond marked (vendored).
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- tiny helpers ---------------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);

  const escapeRe = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const fmtDate = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric"
    });

  const fmtDateShort = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-GB", {
      day: "2-digit", month: "2-digit", year: "numeric"
    });

  const writerById = (id) => (window.WRITERS || []).find((w) => w.id === id);

  const authorNames = (ids) =>
    ids.map((id) => (writerById(id) || { name: id }).name);

  const authorList = (ids) => {
    const names = authorNames(ids);
    if (names.length <= 1) return names[0] || "";
    if (names.length === 2) return names.join(" & ");
    return names.slice(0, -1).join(", ") + " & " + names[names.length - 1];
  };

  /* ---------------- toast ---------------- */

  let toastEl = null;
  let toastTimer = 0;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    requestAnimationFrame(() => toastEl.classList.add("is-shown"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2600);
  }

  function copyText(text, okMessage) {
    const done = () => toast(okMessage);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); }
      catch (e) { toast("Could not copy — select it manually."); }
      document.body.removeChild(ta);
    }
  }

  /* ---------------- generated artwork ----------------
     Posts whose media lives in Drive show the real thing.
     Everything else gets a deterministic diagram in the
     house palette, drawn from the post's topic and slug.   */

  const ART_TOPICS = {
    "Polymer Physics": "network",
    "Characterisation": "trace",
    "Processing": "flow",
    "Organic Synthesis": "rings",
    "Bio-based": "branch",
    "Electrochemistry": "zigzag"
  };

  function artwork(topic, seedStr, opts) {
    const options = opts || {};
    const kind = ART_TOPICS[topic] || "network";
    const rand = mulberry32(hashSeed(seedStr));
    const ink = "#123B36", teal = "#3E8E7E", sage = "#A9CDB8", mint = "#E4EEEA";

    const W = 400, H = 250;
    let bg = "";
    let body = "";

    // soft background wash — varies per post so cards are not identical
    const washX = 20 + rand() * 60;
    const washY = 15 + rand() * 50;
    bg = `<defs>
      <radialGradient id="w-${hashSeed(seedStr)}" cx="${washX}%" cy="${washY}%" r="82%">
        <stop offset="0%" stop-color="${sage}" stop-opacity="${0.5 + rand() * 0.22}"/>
        <stop offset="100%" stop-color="${mint}" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#w-${hashSeed(seedStr)})"/>`;

    if (kind === "network" || kind === "branch") {
      const strands = kind === "branch" ? 3 : 4 + Math.floor(rand() * 2);
      for (let s = 0; s < strands; s++) {
        const y0 = 30 + (s + 0.5) * (H - 60) / strands;
        const amp = 16 + rand() * 22;
        const ph = rand() * Math.PI * 2;
        let d = `M -10 ${y0}`;
        const seg = 7;
        for (let i = 1; i <= seg; i++) {
          const x = -10 + (W + 20) * (i / seg);
          const y = y0 + Math.sin(ph + i * 1.15) * amp;
          d += ` Q ${x - (W + 20) / seg / 2} ${y + (rand() - 0.5) * 26} ${x} ${y}`;
        }
        body += `<path d="${d}" fill="none" stroke="${ink}" stroke-opacity="${0.3 + rand() * 0.2}" stroke-width="${1 + rand() * 0.7}"/>`;
        // beads along the strand
        for (let i = 1; i < seg; i++) {
          const x = -10 + (W + 20) * (i / seg);
          const y = y0 + Math.sin(ph + i * 1.15) * amp;
          body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${1.8 + rand() * 1.8}" fill="${teal}" fill-opacity="${0.55 + rand() * 0.35}"/>`;
        }
      }
      // crosslinks between strands
      const links = 3 + Math.floor(rand() * 4);
      for (let i = 0; i < links; i++) {
        const x = 40 + rand() * (W - 80);
        const y1 = 20 + rand() * (H - 40);
        body += `<line x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x + (rand() - 0.5) * 40).toFixed(1)}" y2="${(y1 + 40 + rand() * 70).toFixed(1)}" stroke="${teal}" stroke-width="1.4" stroke-opacity="0.65" stroke-linecap="round"/>`;
      }
    }

    if (kind === "trace") {
      let y = 90 + rand() * 40;
      let d = `M 0 ${y}`;
      const pts = 8;
      for (let i = 1; i <= pts; i++) {
        const x = (W / pts) * i;
        const nx = (W / pts) * (i - 0.5);
        if (i === 4) { y -= 34 + rand() * 18; d += ` L ${nx} ${y} L ${x} ${y}`; }
        else if (i === 6) { y += 18 + rand() * 14; d += ` L ${nx} ${y} L ${x} ${y}`; }
        else { d += ` L ${x} ${(y + (rand() - 0.5) * 14).toFixed(1)}`; }
      }
      body += `<path d="${d}" fill="none" stroke="${teal}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      body += `<line x1="0" y1="${H - 54}" x2="${W}" y2="${H - 54}" stroke="${ink}" stroke-opacity="0.16" stroke-dasharray="3 5"/>`;
      for (let i = 0; i < 26; i++) {
        const x = rand() * W;
        body += `<circle cx="${x.toFixed(1)}" cy="${(H - 54 + (rand() - 0.5) * 8).toFixed(1)}" r="1.2" fill="${ink}" fill-opacity="0.22"/>`;
      }
      body += `<rect x="${(W * 0.42).toFixed(0)}" y="${H - 62}" width="${(W * 0.16).toFixed(0)}" height="16" fill="${sage}" fill-opacity="0.55" rx="2"/>`;
    }

    if (kind === "flow") {
      for (let i = 0; i < 11; i++) {
        const x = 24 + i * ((W - 48) / 10);
        const wob = Math.sin(i * 0.9) * 12;
        body += `<path d="M ${x} 0 Q ${x + wob} ${H / 2} ${x} ${H}" fill="none" stroke="${ink}" stroke-opacity="${0.12 + rand() * 0.14}" stroke-width="${1 + rand() * 1.2}"/>`;
      }
      for (let i = 0; i < 5; i++) {
        const cy = 44 + i * 40;
        const cx = 200 + Math.sin(i * 1.4) * 58;
        body += `<ellipse cx="${cx.toFixed(0)}" cy="${cy}" rx="${26 + rand() * 12}" ry="${9 + rand() * 5}" fill="none" stroke="${teal}" stroke-opacity="0.5" stroke-width="1.4" transform="rotate(${(rand() * 24 - 12).toFixed(0)} ${cx.toFixed(0)} ${cy})"/>`;
      }
      body += `<circle cx="${(140 + rand() * 120).toFixed(0)}" cy="${(60 + rand() * 120).toFixed(0)}" r="${8 + rand() * 8}" fill="${ink}" fill-opacity="0.75"/>`;
    }

    if (kind === "rings") {
      const hex = (cx, cy, r, rot) => {
        let p = "";
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i + rot;
          p += `${i === 0 ? "M" : "L"} ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `;
        }
        return p + "Z";
      };
      const spots = [[110, 95], [178, 132], [246, 95], [150, 190], [252, 178], [310, 60]];
      spots.forEach((p, i) => {
        if (i > 3) return;
        body += `<path d="${hex(p[0], p[1], 30 + rand() * 6, rand())}" fill="none" stroke="${i % 2 ? teal : ink}" stroke-opacity="${0.38 + rand() * 0.3}" stroke-width="1.6"/>`;
        body += `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="${teal}"/>`;
      });
      body += `<path d="M140 95 Q175 112 178 132 M208 132 Q230 110 246 95 M178 155 Q165 170 150 190" fill="none" stroke="${ink}" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="4 4"/>`;
      body += `<circle cx="${spots[4][0]}" cy="${spots[4][1]}" r="4" fill="${ink}" fill-opacity="0.5"/>`;
    }

    if (kind === "zigzag") {
      let d = "M -10 130";
      const n = 13;
      for (let i = 1; i <= n; i++) {
        d += ` L ${(-10 + (W + 20) * i / n).toFixed(1)} ${(130 + (i % 2 ? -34 : 34) + (rand() - 0.5) * 8).toFixed(1)}`;
      }
      body += `<path d="${d}" fill="none" stroke="${ink}" stroke-opacity="0.55" stroke-width="2" stroke-linejoin="round"/>`;
      for (let i = 0; i < 5; i++) {
        const x = 40 + rand() * (W - 80);
        const y = 68 + rand() * 124;
        body += `<g><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${7 + rand() * 6}" fill="${teal}" fill-opacity="0.16"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${2.4 + rand() * 1.6}" fill="${teal}"/></g>`;
      }
    }

    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${bg}${body}</svg>`;
  }

  /* ---------------- drive media ---------------- */

  const DRIVE_IMAGE = (id, w) =>
    `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w || 1600}`;
  const DRIVE_VIDEO = (id) =>
    `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;

  const driveIcon =
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h7l5 9-3.5 6H6.5L3 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

  function coverMarkup(post, className) {
    const cls = className || "";
    if (post.cover && post.cover.drive) {
      return `<div class="${cls}">
        <img src="${DRIVE_IMAGE(post.cover.drive, 1200)}" alt="${escapeHtml(post.cover.alt || post.title)}" loading="lazy" decoding="async">
        <span class="media-badge">${driveIcon}<span>Drive</span></span>
      </div>`;
    }
    return `<div class="${cls} is-art">${artwork(post.topic, post.slug, { large: true })}</div>`;
  }

  /* ---------------- state ---------------- */

  const state = {
    page: "",
    topic: "All",
    sort: "new",
    view: localStorage.getItem("cl-view") || "grid",
    writer: null,
    query: "",
    paletteIndex: 0,
    paletteItems: [],
    openPost: null,
    listScroll: 0
  };

  const posts = () => (window.POSTS || []).slice();
  const topicsOf = (list) => Array.from(new Set(list.map((p) => p.topic))).sort();

  /* ---------------- router ---------------- */

  const pages = $$("[data-page]").filter((n) => n.tagName === "SECTION");

  function parseHash() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    const [head, tail] = raw.split("/");
    if (head === "post" && tail) return { page: "explore", post: decodeURIComponent(tail) };
    if (["explore", "network", "bond"].includes(head)) return { page: head };
    return { page: "explore" };
  }

  function route() {
    const r = parseHash();
    if (r.post) {
      if (articleView.hidden) state.listScroll = window.scrollY || 0;
      showPage(r.page, { keepScroll: true });
      openPost(r.post, { fromRoute: true });
      return;
    }
    const returning = !articleView.hidden;
    closePost({ fromRoute: true });
    showPage(r.page, { keepScroll: returning && r.page === "explore" });
    if (returning && r.page === "explore") {
      jumpTo(state.listScroll || 0);
      onScroll();
    }
  }

  const jumpTo = (y) => {
    try { window.scrollTo({ top: y, left: 0, behavior: "instant" }); }
    catch (e) { window.scrollTo(0, y); }
  };

  function showPage(name, opts) {
    if (!["explore", "network", "bond"].includes(name)) name = "explore";
    const changed = state.page !== name;
    state.page = name;
    pages.forEach((section) => {
      const isTarget = section.dataset.page === name;
      if (isTarget) {
        if (section.hidden) {
          section.hidden = false;
          section.classList.remove("is-entering");
          void section.offsetWidth;
          section.classList.add("is-entering");
        }
      } else {
        section.hidden = true;
      }
    });
    $$(".nav-link").forEach((a) => {
      const on = a.dataset.nav === name;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    positionIndicator();
    document.body.dataset.page = name;
    if (name === "network" && changed) drawNetwork();
    if (!(opts && opts.keepScroll)) jumpTo(0);
    onScroll();
  }

  function navigate(page) {
    if (window.location.hash === "#/" + page) { showPage(page); return; }
    window.location.hash = "#/" + page;
  }

  /* ---------------- header chrome ---------------- */

  const header = $("#siteHeader");
  const scrollBar = $("#scrollBar");
  const navIndicator = $("#navIndicator");

  function positionIndicator() {
    const active = $(".nav-link.is-active");
    if (!active || !navIndicator) return;
    const nav = active.parentElement;
    const navRect = nav.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    if (!navRect.width) { navIndicator.classList.remove("is-visible"); return; }
    navIndicator.style.width = rect.width + "px";
    navIndicator.style.transform = `translate(${rect.left - navRect.left}px, -50%)`;
    navIndicator.classList.add("is-visible");
  }

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle("is-stuck", y > 8);

    const articleScroll = $("#articleScroll");
    const view = $("#articleView");
    let progress;
    if (!view.hidden && articleScroll) {
      const max = articleScroll.scrollHeight - articleScroll.clientHeight;
      progress = max > 0 ? articleScroll.scrollTop / max : 0;
    } else {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? y / max : 0;
    }
    scrollBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    positionIndicator();
    if (state.page === "network") drawNetwork();
  });

  // mobile menu
  const menuToggle = $("#menuToggle");
  const siteNav = $("#siteNav");
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", (e) => {
    if (e.target.closest(".nav-link")) {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------- masthead lattice ---------------- */

  function buildLattice() {
    const svg = $("#lattice");
    if (!svg) return;
    const W = 420, H = 360;
    const rand = mulberry32(9173);
    const cols = 6, rows = 6;
    const nodes = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 26 + c * ((W - 52) / (cols - 1)) + (rand() - 0.5) * 26;
        const y = 26 + r * ((H - 52) / (rows - 1)) + (rand() - 0.5) * 26;
        nodes.push({ x, y, id: `n${r}-${c}`, r, c });
      }
    }

    const strands = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
      [6, 7], [7, 8], [8, 9], [9, 10], [10, 11],
      [12, 13], [13, 14], [14, 15], [15, 16], [16, 17],
      [18, 19], [19, 20], [20, 21], [21, 22], [22, 23],
      [24, 25], [25, 26], [26, 27], [27, 28], [28, 29],
      [30, 31], [31, 32], [32, 33], [33, 34], [34, 35],
      [0, 6], [7, 13], [14, 20], [21, 27],
      [2, 9], [9, 16], [15, 22], [22, 29],
      [3, 8], [11, 16], [17, 22]
    ];

    const links = [
      [1, 7], [2, 8], [4, 10], [8, 14], [13, 19], [19, 25],
      [15, 21], [20, 26], [26, 32], [5, 11], [17, 23], [27, 33]
    ];

    let out = "";
    out += `<g class="lattice-strands">`;
    strands.forEach(([a, b], i) => {
      const n1 = nodes[a], n2 = nodes[b];
      if (!n1 || !n2) return;
      const mx = (n1.x + n2.x) / 2 + (rand() - 0.5) * 12;
      const my = (n1.y + n2.y) / 2 + (rand() - 0.5) * 12;
      out += `<path class="lattice-strand" style="animation-delay:${(i * 0.014).toFixed(2)}s" d="M ${n1.x.toFixed(1)} ${n1.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${n2.x.toFixed(1)} ${n2.y.toFixed(1)}"/>`;
    });
    out += `</g>`;

    out += `<g class="lattice-links">`;
    links.forEach(([a, b]) => {
      const n1 = nodes[a], n2 = nodes[b];
      if (!n1 || !n2) return;
      out += `<line class="lattice-cross" x1="${n1.x.toFixed(1)}" y1="${n1.y.toFixed(1)}" x2="${n2.x.toFixed(1)}" y2="${n2.y.toFixed(1)}" style="animation-delay:${(0.5 + rand() * 0.5).toFixed(2)}s"/>`;
    });
    out += `</g>`;

    out += `<g class="lattice-beads">`;
    nodes.forEach((n, i) => {
      const baseR = 3.4 + rand() * 3.2;
      out += `<circle class="lattice-bead" data-i="${i}" data-r="${baseR.toFixed(2)}" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${baseR.toFixed(2)}" fill="#3E8E7E" fill-opacity="${(0.55 + rand() * 0.4).toFixed(2)}" style="animation-delay:${(0.15 + rand() * 0.45).toFixed(2)}s"/>`;
    });
    out += `</g>`;

    svg.innerHTML = out;

    // pointer interaction: beads near the cursor swell
    svg.addEventListener("pointermove", (e) => {
      const rect = svg.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * W;
      const py = ((e.clientY - rect.top) / rect.height) * H;
      $$(".lattice-bead", svg).forEach((bead) => {
        const i = Number(bead.dataset.i);
        const n = nodes[i];
        const d = Math.hypot(n.x - px, n.y - py);
        const near = Math.max(0, 1 - d / 90);
        const base = parseFloat(bead.dataset.r);
        bead.style.r = (base + near * 3.4).toFixed(2) + "px";
        bead.style.fillOpacity = (0.55 + near * 0.45).toFixed(2);
        bead.style.fill = near > 0.35 ? "#123B36" : "#3E8E7E";
      });
    });
    svg.addEventListener("pointerleave", () => {
      $$(".lattice-bead", svg).forEach((bead) => {
        bead.style.r = "";
        bead.style.fillOpacity = "";
        bead.style.fill = "";
      });
    });
  }

  /* ---------------- explore ---------------- */

  function buildStats() {
    const list = posts();
    const writers = window.WRITERS || [];
    const stats = [
      [list.length, "posts"],
      [writers.length, "writers"],
      [topicsOf(list).length, "topics"],
      [list.reduce((n, p) => n + p.read, 0), "minutes of reading"]
    ];
    $("#mastheadStats").innerHTML = stats
      .map(([v, l]) => `<div class="stat"><span class="stat-value">${v}</span><span class="stat-label">${l}</span></div>`)
      .join("");
  }

  function buildTicker() {
    const list = posts();
    const bits = list.slice(0, 5).map((post) => post.topic);
    bits.push("Research fields", "Polymer Science", "Membrane Technology", "Chemistry & Tech", "Applied Chemistry");
    const items = bits.map((b) => `<span class="ticker-item">${escapeHtml(b)}</span>`).join("");
    $("#tickerTrack").innerHTML = items + items;
    $(".ticker").hidden = list.length === 0;
  }

  function buildFilters() {
    const list = posts();
    const topics = topicsOf(list);
    const rows = ["All"].concat(topics);
    $("#filterRow").innerHTML = rows
      .map((topic) => {
        const count = topic === "All" ? list.length : list.filter((p) => p.topic === topic).length;
        const active = state.topic === topic ? " is-active" : "";
        return `<button class="filter-chip${active}" type="button" data-topic="${escapeHtml(topic)}" aria-pressed="${state.topic === topic}">
          <span>${escapeHtml(topic)}<span class="filter-count">${count}</span></span>
        </button>`;
      })
      .join("");
  }

  function sortedPosts() {
    const list = posts().filter((p) => state.topic === "All" || p.topic === state.topic);
    if (state.sort === "old") list.sort((a, b) => a.date.localeCompare(b.date));
    else if (state.sort === "short") list.sort((a, b) => a.read - b.read);
    else list.sort((a, b) => b.date.localeCompare(a.date));
    return list;
  }

  function renderPosts() {
    const grid = $("#postGrid");
    const allPosts = posts();
    const hasPosts = allPosts.length > 0;
    const list = sortedPosts();
    const empty = $("#exploreEmpty");
    const count = $("#resultCount");

    $(".ticker").hidden = !hasPosts;
    $(".explore-controls").hidden = !hasPosts;
    count.hidden = !hasPosts;
    $("#timeline").hidden = !hasPosts;
    $(".explore-foot").classList.toggle("is-empty", !hasPosts);

    grid.classList.toggle("is-list", state.view === "list");
    $("#viewToggle").setAttribute("aria-pressed", String(state.view === "list"));
    $(".view-toggle-label").textContent = state.view === "list" ? "List" : "Grid";

    count.textContent = list.length
      ? `${list.length} ${list.length === 1 ? "post" : "posts"}${state.topic === "All" ? "" : " · " + state.topic}`
      : "";

    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.toggle("is-waiting", !hasPosts);
      $("#emptyMessage").textContent = hasPosts ? "Nothing under that label yet." : "posts will appear here soon";
      $("#clearFilters").hidden = !hasPosts;
      empty.hidden = false;
      return;
    }
    empty.classList.remove("is-waiting");
    $("#clearFilters").hidden = false;
    empty.hidden = true;

    grid.innerHTML = list
      .map((post, i) => {
        const featured = post.featured && state.view === "grid" && state.topic === "All" && i === 0;
        return `<a class="post-card${featured ? " is-featured" : ""}" href="#/post/${encodeURIComponent(post.slug)}"
             style="animation-delay:${Math.min(i * 45, 320)}ms" data-slug="${post.slug}">
          ${coverMarkup(post, "post-card-media")}
          <div class="post-card-body">
            <div class="post-card-top">
              <span class="post-topic">${escapeHtml(post.topic)}</span>
              <span class="post-dot"></span>
              <span>${fmtDate(post.date)}</span>
            </div>
            <h3 class="post-card-title">${escapeHtml(post.title)}</h3>
            <p class="post-card-deck">${escapeHtml(post.deck)}</p>
            <div class="post-card-foot">
              <span class="post-authors">${escapeHtml(authorList(post.authors))}</span>
              <span class="post-dot"></span>
              <span class="post-read">${post.read} min</span>
            </div>
          </div>
        </a>`;
      })
      .join("");
  }

  function buildTimeline() {
    const list = posts().slice().sort((a, b) => b.date.localeCompare(a.date));
    $("#timeline").innerHTML = list
      .map(
        (p) => `<li class="timeline-item" data-slug="${p.slug}" tabindex="0" role="link" aria-label="${escapeHtml(p.title)}">
          <span class="timeline-date">${fmtDateShort(p.date)}</span>
          <span class="timeline-title">${escapeHtml(p.title)}</span>
        </li>`
      )
      .join("");
  }

  function wireExplore() {
    $("#filterRow").addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      state.topic = chip.dataset.topic;
      buildFilters();
      renderPosts();
    });

    $("#clearFilters").addEventListener("click", () => {
      state.topic = "All";
      buildFilters();
      renderPosts();
    });

    $("#sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderPosts();
    });

    $("#sortSelect").value = state.sort;

    $("#viewToggle").addEventListener("click", () => {
      state.view = state.view === "list" ? "grid" : "list";
      localStorage.setItem("cl-view", state.view);
      renderPosts();
    });

    const openTimeline = (e) => {
      const item = e.target.closest(".timeline-item");
      if (!item) return;
      window.location.hash = "#/post/" + encodeURIComponent(item.dataset.slug);
    };
    $("#timeline").addEventListener("click", openTimeline);
    $("#timeline").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTimeline(e);
      }
    });
  }

  /* ---------------- command palette ---------------- */

  const overlay = $("#searchOverlay");
  const searchInput = $("#searchInput");
  const paletteResults = $("#paletteResults");
  const paletteEmpty = $("#paletteEmpty");
  const paletteGroupLabel = $("#paletteGroupLabel");
  const searchToggle = $("#searchToggle");

  function paletteData() {
    const items = [];
    (window.POSTS || []).forEach((p) => {
      items.push({
        kind: "post",
        label: p.title,
        meta: p.topic,
        hay: [p.title, p.deck, p.topic, (p.keywords || []).join(" "), authorList(p.authors), searchBodies[p.slug] || ""].join(" ").toLowerCase(),
        go: () => { window.location.hash = "#/post/" + encodeURIComponent(p.slug); }
      });
    });
    (window.WRITERS || []).forEach((w) => {
      items.push({
        kind: "writer",
        label: w.name,
        meta: w.role,
        hay: [w.name, w.role, w.bio, (w.topics || []).join(" ")].join(" ").toLowerCase(),
        go: () => {
          state.writer = w.id;
          navigate("network");
          setTimeout(() => selectWriter(w.id, true), 120);
        }
      });
    });
    [
      ["Explore", "Go to page", "explore"],
      ["The Network", "Go to page", "network"],
      ["Bond With Us", "Go to page", "bond"]
    ].forEach(([label, meta, page]) => {
      items.push({
        kind: "page",
        label, meta,
        hay: (label + " " + meta).toLowerCase(),
        go: () => navigate(page)
      });
    });
    return items;
  }

  function highlight(text, q) {
    if (!q) return escapeHtml(text);
    const re = new RegExp("(" + escapeRe(q) + ")", "ig");
    return escapeHtml(text).replace(re, "<mark>$1</mark>");
  }

  function renderPalette() {
    const q = state.query.trim().toLowerCase();
    const all = paletteData();
    let items;
    if (!q) {
      items = all.filter((i) => i.kind === "post").slice(0, 6)
        .sort((a, b) => 0);
      paletteGroupLabel.textContent = "Recent";
    } else {
      items = all
        .map((item) => {
          let score = 0;
          const label = item.label.toLowerCase();
          if (label.startsWith(q)) score += 100;
          else if (label.includes(q)) score += 60;
          if (item.hay.includes(q)) score += 20;
          const words = q.split(/\s+/).filter(Boolean);
          if (words.length > 1 && words.every((w) => item.hay.includes(w))) score += 30;
          return { item, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 9)
        .map((x) => x.item);
      paletteGroupLabel.textContent = items.length ? "Results" : "Results";
    }

    state.paletteItems = items;
    if (state.paletteIndex >= items.length) state.paletteIndex = 0;

    paletteEmpty.hidden = items.length > 0;
    paletteResults.innerHTML = items
      .map((item, i) => {
        const kindTag = item.kind === "post" ? "" :
          `<span class="palette-result-kind">${item.kind}</span>`;
        return `<li class="palette-result${i === state.paletteIndex ? " is-current" : ""}" role="option"
            aria-selected="${i === state.paletteIndex}" data-i="${i}">
          <span class="palette-result-title">${kindTag}${highlight(item.label, state.query.trim())}</span>
          <span class="palette-result-meta">${escapeHtml(item.meta)}</span>
        </li>`;
      })
      .join("");

    const current = paletteResults.querySelector(".is-current");
    if (current) current.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    searchToggle.setAttribute("aria-expanded", "true");
    state.query = "";
    state.paletteIndex = 0;
    searchInput.value = "";
    renderPalette();
    requestAnimationFrame(() => searchInput.focus());
  }

  function closePalette() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
    searchToggle.setAttribute("aria-expanded", "false");
    searchToggle.focus({ preventScroll: true });
  }

  function wirePalette() {
    searchToggle.addEventListener("click", () => (overlay.hidden ? openPalette() : closePalette()));
    $$("[data-palette-close]").forEach((n) => n.addEventListener("click", closePalette));

    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.paletteIndex = 0;
      renderPalette();
    });

    searchInput.addEventListener("keydown", (e) => {
      const n = state.paletteItems.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.paletteIndex = n ? (state.paletteIndex + 1) % n : 0;
        renderPalette();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.paletteIndex = n ? (state.paletteIndex - 1 + n) % n : 0;
        renderPalette();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = state.paletteItems[state.paletteIndex];
        if (item) { closePalette(); item.go(); }
      } else if (e.key === "Escape") {
        closePalette();
      }
    });

    paletteResults.addEventListener("click", (e) => {
      const li = e.target.closest(".palette-result");
      if (!li) return;
      const item = state.paletteItems[Number(li.dataset.i)];
      if (!item) return;
      closePalette();
      item.go();
    });

    paletteResults.addEventListener("pointermove", (e) => {
      const li = e.target.closest(".palette-result");
      if (!li) return;
      const i = Number(li.dataset.i);
      if (i !== state.paletteIndex) { state.paletteIndex = i; renderPalette(); }
    });

    document.addEventListener("keydown", (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        overlay.hidden ? openPalette() : closePalette();
      } else if (e.key === "/" && !typing && overlay.hidden) {
        e.preventDefault();
        openPalette();
      } else if (e.key === "Escape" && !overlay.hidden) {
        closePalette();
      }
    });
  }


  /* ---------------- markdown ---------------- */

  const POST_BASE = "posts/";
  const searchBodies = {};

  // Pull every article's text in once, quietly, so the palette can search
  // inside the prose and not only the titles. Failure is silent: the
  // titles and keywords still work.
  async function indexBodies() {
    const list = posts();
    let i = 0;
    const concurrency = 3;
    async function worker() {
      while (i < list.length) {
        const post = list[i++];
        try {
          const res = await fetch(POST_BASE + post.slug + ".md", { cache: "force-cache" });
          if (!res.ok) continue;
          const text = await res.text();
          mdCache.set(post.slug, text);
          searchBodies[post.slug] = text
            .replace(/```[\s\S]*?```/g, " ")
            .replace(/[#>*_`|[\]{}]/g, " ")
            .replace(/\s+/g, " ")
            .toLowerCase();
        } catch (err) { /* offline or file://; nothing to index */ }
      }
    }
    await Promise.all(Array.from({ length: concurrency }, worker));
  }


  function configureMarked() {
    if (typeof window.marked === "undefined") return;
    const renderer = new window.marked.Renderer();

    renderer.image = function (href, title, text) {
      const cap = title || text || "";
      return `<figure class="article-figure">
        <img src="${escapeHtml(href)}" alt="${escapeHtml(text || "")}" loading="lazy" decoding="async">
        ${cap ? `<figcaption>${escapeHtml(cap)}</figcaption>` : ""}
      </figure>`;
    };

    renderer.link = function (href, title, text) {
      const external = /^https?:/i.test(href);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const t = title ? ` title="${escapeHtml(title)}"` : "";
      return `<a href="${escapeHtml(href)}"${t}${attrs}>${text}</a>`;
    };

    window.marked.setOptions({ renderer, mangle: false, headerIds: false, gfm: true, breaks: false });
  }

  /* Media direct from Google Drive, inside a post body:
       {{drive-image: FILE_ID | caption | width}}
       {{drive-video: FILE_ID | caption}}                        */

  function replaceDriveTokens(markdown, post) {
    let out = markdown.replace(/\{\{\s*drive-(image|video)\s*:\s*([^}|]+?)\s*(?:\|([^}|]*))?(?:\|([^}|]*))?\}\}/g,
      (match, kind, id, caption, width) => {
        const cleanId = id.trim();
        if (!/^[\w-]{10,}$/.test(cleanId)) return match;
        const cap = (caption || "").trim();
        const figcap = cap ? `<figcaption>${escapeHtml(cap)}</figcaption>` : "";
        if (kind === "video") {
          return `<div class="media-embed">
            <div class="media-embed-head">${driveIcon}<span>Video · Google Drive</span></div>
            <iframe src="${DRIVE_VIDEO(cleanId)}" allow="autoplay; fullscreen" allowfullscreen title="${escapeHtml(cap || post.title)}" loading="lazy"></iframe>
            ${figcap ? `<figure class="article-figure" style="margin:0;border:0;border-radius:0">${figcap}</figure>` : ""}
          </div>`;
        }
        const w = Math.max(400, Math.min(2400, parseInt(width, 10) || 1600));
        return `<div class="media-embed">
          <div class="media-embed-head">${driveIcon}<span>Image · Google Drive</span></div>
          <img src="${DRIVE_IMAGE(cleanId, w)}" alt="${escapeHtml(cap || post.title)}" loading="lazy" decoding="async">
          ${figcap ? `<figure class="article-figure" style="margin:0;border:0;border-radius:0">${figcap}</figure>` : ""}
        </div>`;
      });

    // The manifest's cover, if a drive id is present, opens the article.
    if (post.cover && post.cover.drive) {
      out = `{{drive-image: ${post.cover.drive} | ${(post.cover.caption || post.cover.alt || "").replace(/\|/g, "/")}}}\n\n` + out;
    }
    return out;
  }

  function markdownToHtml(markdown, post) {
    const prepped = replaceDriveTokens(markdown, post);
    if (typeof window.marked !== "undefined" && window.marked.parse) {
      try {
        return window.marked.parse(prepped);
      } catch (err) {
        return `<p>${escapeHtml(prepped)}</p>`;
      }
    }
    // Graceful degradation: paragraphs only, no formatting.
    return prepped
      .split(/\n{2,}/)
      .map((chunk) => `<p>${escapeHtml(chunk.trim())}</p>`)
      .join("");
  }

  const mdCache = new Map();

  async function loadMarkdown(slug) {
    if (mdCache.has(slug)) return mdCache.get(slug);
    const url = POST_BASE + slug + ".md";
    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const text = await res.text();
      mdCache.set(slug, text);
      return text;
    } catch (err) {
      const fallback = [
        "We could not load the text of this piece.",
        "",
        "Its Markdown file should be at <code>" + escapeHtml(url) + "</code> in this repository. If you are reading this from `file://`, start a local server instead: `python3 -m http.server 8000`, then open <http://localhost:8000>.",
        "",
        "The media for this piece is hosted on Google Drive and is separate from the text."
      ].join("\n");
      return fallback;
    }
  }

  /* ---------------- article view ---------------- */

  const articleView = $("#articleView");
  const articleBody = $("#articleBody");
  const articleScroll = $("#articleScroll");
  const articleNext = $("#articleNext");

  async function openPost(slug, opts) {
    const post = posts().find((p) => p.slug === slug);
    if (!post) return;

    state.openPost = slug;
    articleView.hidden = false;
    document.body.classList.add("no-scroll");
    articleScroll.scrollTop = 0;

    $("#articleBarTitle").textContent = post.title;
    $("#articleRead").textContent = post.read + " min read";

    articleBody.innerHTML = `<div class="article-head">
        <p class="article-topic"><span class="kicker-dot"></span>${escapeHtml(post.topic)}</p>
        <h1 class="article-title" id="articleTitle">${escapeHtml(post.title)}</h1>
        <p class="article-deck">${escapeHtml(post.deck)}</p>
        <div class="article-byline">
          <strong>${escapeHtml(authorList(post.authors))}</strong>
          <span class="post-dot"></span>
          <span>${fmtDate(post.date)}</span>
          <span class="post-dot"></span>
          <span>${post.read} min read</span>
        </div>
      </div>
      <div class="article-body" id="articleText"><p class="article-loading">Loading the text…</p></div>`;

    const markdown = await loadMarkdown(slug);
    const html = markdownToHtml(markdown, post);
    const bodyEl = $("#articleText");
    if (bodyEl) bodyEl.innerHTML = html;

    renderNextPost(post);
    onScroll();

    if (!opts || !opts.fromRoute) {
      const target = "#/post/" + encodeURIComponent(slug);
      if (window.location.hash !== target) {
        history.pushState(null, "", target);
      }
    }
    articleScroll.focus({ preventScroll: true });
    $("#articleBack").focus({ preventScroll: true });
  }

  function renderNextPost(post) {
    const list = posts().slice().sort((a, b) => b.date.localeCompare(a.date));
    const i = list.findIndex((p) => p.slug === post.slug);
    const next = list[(i + 1) % list.length];
    if (!next || next.slug === post.slug) { articleNext.innerHTML = ""; return; }
    articleNext.innerHTML = `<p class="next-label">Next in the journal</p>
      <button class="next-card" type="button" data-slug="${next.slug}">
        <span class="next-card-text">
          <span class="next-card-topic">${escapeHtml(next.topic)}</span>
          <span class="next-card-title">${escapeHtml(next.title)}</span>
        </span>
        <svg class="next-card-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>
      </button>`;
  }

  function closePost(opts) {
    if (articleView.hidden) return;
    articleView.hidden = true;
    document.body.classList.remove("no-scroll");
    state.openPost = null;
    articleBody.innerHTML = "";
    articleNext.innerHTML = "";
    if (!opts || !opts.fromRoute) {
      const back = "#/" + (state.page || "explore");
      if (window.location.hash.startsWith("#/post/")) history.pushState(null, "", back);
      showPage(state.page || "explore", { keepScroll: true });
      jumpTo(state.listScroll || 0);
    }
    onScroll();
  }

  function wireArticle() {
    $("#articleBack").addEventListener("click", () => closePost());
    articleNext.addEventListener("click", (e) => {
      const card = e.target.closest(".next-card");
      if (!card) return;
      window.location.hash = "#/post/" + encodeURIComponent(card.dataset.slug);
      articleScroll.scrollTop = 0;
    });
    articleScroll.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.hidden && !articleView.hidden) closePost();
    });
  }

  /* ---------------- network graph ---------------- */

  let graphBuilt = false;

  function writerPostCount(id) {
    return posts().filter((p) => p.authors.includes(id)).length;
  }

  function sharedTopics(a, b) {
    const pa = posts().filter((p) => p.authors.includes(a.id));
    const pb = posts().filter((p) => p.authors.includes(b.id));
    const ta = new Set(pa.map((p) => p.topic));
    const shared = pb.filter((p) => ta.has(p.topic)).map((p) => p.topic);
    const together = posts().filter((p) => p.authors.includes(a.id) && p.authors.includes(b.id));
    return {
      topics: Array.from(new Set(shared)),
      together: together.map((p) => p.title)
    };
  }

  function drawNetwork() {
    const svg = $("#networkGraph");
    if (!svg) return;
    const writers = window.WRITERS || [];
    const W = 640, H = 460;
    const cx = W / 2, cy = H / 2;

    // stable radial layout — no jitter between renders
    const nodes = writers.map((w, i) => {
      const angle = (-Math.PI / 2) + (i / writers.length) * Math.PI * 2;
      const radius = 138 + (i % 2) * 44;
      const count = writerPostCount(w.id);
      return {
        ...w,
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius * 0.92,
        angle,
        size: 13 + Math.min(count, 4) * 2.4
      };
    });

    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const s = sharedTopics(nodes[i], nodes[j]);
        if (s.topics.length || s.together.length) {
          edges.push({
            a: nodes[i].id, b: nodes[j].id,
            weight: s.topics.length + s.together.length * 2,
            topics: s.topics,
            together: s.together
          });
        }
      }
    }

    let out = "";
    out += `<g class="graph-center">
      <circle cx="${cx}" cy="${cy}" r="52" fill="#A9CDB8" fill-opacity="0.28"/>
      <circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="#123B36" stroke-opacity="0.18" stroke-dasharray="2 4"/>
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-family="Raleway, sans-serif" font-size="10" font-weight="600" letter-spacing="1.6" fill="#123B36" fill-opacity="0.62">CROSS</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle" font-family="Raleway, sans-serif" font-size="10" font-weight="600" letter-spacing="1.6" fill="#3E8E7E">LINKS</text>
    </g>`;

    edges.forEach((e, i) => {
      const a = nodes.find((n) => n.id === e.a);
      const b = nodes.find((n) => n.id === e.b);
      const mx = (a.x + b.x) / 2 + (cy - (a.y + b.y) / 2) * 0.18;
      const my = (a.y + b.y) / 2 + (cx - (a.x + b.x) / 2) * 0.18;
      out += `<path class="graph-edge" data-a="${e.a}" data-b="${e.b}" data-i="${i}"
        d="M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}"
        stroke-width="${(0.8 + e.weight * 0.25).toFixed(2)}" fill="none"/>`;
    });

    // spokes from centre to each writer
    nodes.forEach((n) => {
      out += `<line class="graph-edge graph-spoke" data-a="${n.id}" data-b="__center" x1="${cx}" y1="${cy}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke-opacity="0.1"/>`;
    });

    nodes.forEach((n) => {
      const r = n.size;
      const labelDy = n.y < cy ? -r - 8 : r + 15;
      out += `<g class="graph-node" data-id="${n.id}" tabindex="0" role="button" aria-label="${escapeHtml(n.name)}, ${escapeHtml(n.role)}">
        <circle class="node-halo" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(r + 11).toFixed(1)}"/>
        <circle class="node-ring" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r.toFixed(1)}"/>
        <circle class="node-core" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(r * 0.36).toFixed(1)}"/>
        <text class="node-label" x="${n.x.toFixed(1)}" y="${(n.y + labelDy).toFixed(1)}">${escapeHtml(n.name.split(" ")[0])}</text>
      </g>`;
    });

    svg.innerHTML = out;

    svg.addEventListener("click", (e) => {
      const g = e.target.closest(".graph-node");
      if (g) selectWriter(g.dataset.id);
    });
    svg.addEventListener("keydown", (e) => {
      const g = e.target.closest(".graph-node");
      if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); selectWriter(g.dataset.id); }
    });
    svg.addEventListener("pointerover", (e) => {
      const g = e.target.closest(".graph-node");
      if (g) hoverWriter(g.dataset.id);
    });
    svg.addEventListener("pointerleave", () => hoverWriter(null));

    graphBuilt = true;
    renderWriterList();
    if (state.writer) selectWriter(state.writer, true);
  }

  function hoverWriter(id) {
    const svg = $("#networkGraph");
    if (!svg) return;
    $$(".graph-edge", svg).forEach((edge) => {
      const on = id && (edge.dataset.a === id || edge.dataset.b === id);
      edge.classList.toggle("is-on", Boolean(on));
      edge.classList.toggle("is-dim", Boolean(id) && !on);
    });
    $$(".graph-node", svg).forEach((node) => {
      const isSelf = node.dataset.id === id;
      node.classList.toggle("is-dim", Boolean(id) && !isSelf);
    });
  }

  function selectWriter(id, quiet) {
    state.writer = id === state.writer && !quiet ? null : id;
    const svg = $("#networkGraph");
    $$(".graph-node", svg).forEach((node) => {
      node.classList.toggle("is-active", node.dataset.id === state.writer);
      node.classList.remove("is-dim");
    });
    hoverWriter(state.writer);

    $$(".writer-item").forEach((item) => {
      const active = item.dataset.id === state.writer;
      item.classList.toggle("is-active", active);
      const button = $(".writer-button", item);
      if (button) button.setAttribute("aria-expanded", String(active));
    });

    const caption = $("#graphCaption");
    const active = state.writer ? writerById(state.writer) : null;
    if (active) {
      const others = (window.WRITERS || []).filter((w) => w.id !== active.id);
      const linked = others
        .map((w) => ({ w, s: sharedTopics(active, w) }))
        .filter((x) => x.s.topics.length || x.s.together.length);
      caption.textContent = linked.length
        ? `${active.name} shares ${linked.map((x) => x.w.name.split(" ")[0]).join(", ")}'s topics.`
        : `${active.name} writes alone so far.`;
    } else {
      caption.textContent = "Each line is a shared topic between two writers.";
    }
  }

  function renderWriterList() {
    const list = $("#writerList");
    list.innerHTML = (window.WRITERS || [])
      .map((w) => {
        const count = writerPostCount(w.id);
        const specialties = w.specialties || w.topics || [];
        const linkedin = w.linkedin
          ? `<a class="writer-linkedin" href="${escapeHtml(w.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>`
          : "";
        return `<li class="writer-item" data-id="${w.id}">
          <button class="writer-button" type="button" aria-expanded="false" aria-controls="wd-${w.id}">
            <span class="writer-avatar">${escapeHtml(w.initials)}</span>
            <span>
              <span class="writer-name">${escapeHtml(w.name)}</span>
              <span class="writer-role">${escapeHtml(w.role)}</span>
            </span>
            <span class="writer-count">${count} ${count === 1 ? "post" : "posts"}</span>
          </button>
          <div class="writer-detail" id="wd-${w.id}">
            <div class="writer-detail-inner">
              <p class="writer-bio">${escapeHtml(w.bio)}</p>
              <p class="writer-detail-label">Fields of specification</p>
              <div class="writer-topics">
                ${specialties.map((t) => `<span class="writer-topic">${escapeHtml(t)}</span>`).join("")}
              </div>
              ${linkedin}
            </div>
          </div>
        </li>`;
      })
      .join("");

    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".writer-button");
      if (!btn) return;
      const id = btn.closest(".writer-item").dataset.id;
      selectWriter(id);
      const item = btn.closest(".writer-item");
      btn.setAttribute("aria-expanded", String(item.classList.contains("is-active")));
    });
  }

  function wireGuestWriters() {
    const section = $("#guestToggle").closest(".guest-writers");
    const toggle = $("#guestToggle");
    const count = $("#guestCount");
    const guests = window.GUEST_WRITERS || [];
    count.textContent = String(guests.length);
    $("#guestPanelInner").innerHTML = guests.length
      ? guests
          .map(
            (w) => `<div class="guest-item">
            <span class="writer-avatar">${escapeHtml(w.initials)}</span>
            <span>
              <span class="writer-name">${escapeHtml(w.name)}</span>
              <span class="writer-role">${escapeHtml(w.role)}</span>
            </span>
          </div>`
          )
          .join("")
      : `<p class="guest-empty">No guest writers yet. Names appear here as they join.</p>`;
    toggle.addEventListener("click", () => {
      const open = section.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function buildContactBlock() {
    const mail = "farbodfarjadichem@gmail.com";
    $("#contactBlock").innerHTML = `<div>
        <p class="kicker"><span class="kicker-dot"></span>Contact</p>
        <h2 class="contact-title">Two ways to reach the group</h2>
        <p class="contact-copy">One of us checks this daily. Neither address goes to a marketing list, because there is no marketing list.</p>
      </div>
      <div class="contact-links">
        <a class="contact-link" href="mailto:${mail}">${mail}</a>
        <button class="contact-link" type="button" data-copy="${mail}">Copy address</button>
      </div>`;
    $("#contactBlock").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn) copyText(btn.dataset.copy, "Address copied.");
    });
  }

  function wireNetwork() {
    $("#graphReset").addEventListener("click", () => {
      state.writer = null;
      selectWriter(null);
      $$(".writer-item").forEach((i) => i.classList.remove("is-active"));
      $$(".writer-button").forEach((b) => b.setAttribute("aria-expanded", "false"));
      hoverWriter(null);
      $("#graphCaption").textContent = "Each line is a shared topic between two writers.";
    });
  }

  /* ---------------- bond with us ---------------- */

  const PITCH_TOPICS = [
    "Polymer Physics", "Organic Synthesis", "Characterisation",
    "Processing", "Bio-based", "Electrochemistry", "Something else"
  ];

  function wireBond() {
    const form = $("#pitchForm");
    const chipWrap = $("#topicOptions");
    const idea = $("#pitchIdea");
    const count = $("#ideaCount");
    const status = $("#pitchStatus");
    const mail = $("#bondMail");
    const address = mail.textContent.trim();

    chipWrap.innerHTML = PITCH_TOPICS.map((t, i) => `<label class="option-chip">
        <input type="radio" name="topic" value="${escapeHtml(t)}"${i === 0 ? " checked" : ""}>
        <span>${escapeHtml(t)}</span>
      </label>`).join("");

    idea.addEventListener("input", () => {
      count.textContent = idea.value.length;
    });

    const fieldOf = (el) => el.closest(".field");

    function validate() {
      let ok = true;
      [["#pitchName", (v) => v.trim().length > 1],
       ["#pitchEmail", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())],
       ["#pitchIdea", (v) => v.trim().length > 20]].forEach(([sel, test]) => {
        const el = $(sel);
        const f = fieldOf(el);
        const good = test(el.value);
        if (f) f.classList.toggle("has-error", !good);
        if (!good) ok = false;
      });
      return ok;
    }

    ["#pitchName", "#pitchEmail", "#pitchIdea"].forEach((sel) => {
      const el = $(sel);
      el.addEventListener("input", () => {
        const f = fieldOf(el);
        if (f) f.classList.remove("has-error");
        status.textContent = "";
        status.classList.remove("is-error");
      });
    });

    function pitchText() {
      const topic = (form.querySelector('input[name="topic"]:checked') || {}).value || PITCH_TOPICS[0];
      const name = $("#pitchName").value.trim() || "(name)";
      const email = $("#pitchEmail").value.trim() || "(email)";
      const body = idea.value.trim() || "(the idea)";
      const refs = $("#pitchRefs").value.trim();
      return {
        subject: `CrossLinked pitch — ${topic} — ${name}`,
        body: [
          `Topic: ${topic}`,
          `From: ${name} <${email}>`,
          "",
          "The pitch:",
          body,
          "",
          refs ? `Worth reading first: ${refs}` : "Nothing to read first.",
          "",
          "— sent from the CrossLinked pitch builder"
        ].join("\n")
      };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.classList.remove("is-error");
      if (!validate()) {
        status.textContent = "Three fields to go — name, a valid email, and a sentence or two about the idea.";
        status.classList.add("is-error");
        const firstBad = form.querySelector(".has-error input, .has-error textarea");
        if (firstBad) firstBad.focus();
        return;
      }
      const { subject, body } = pitchText();
      const href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Opening your mail app — the pitch is in the body.";
      window.location.href = href;
    });

    $("#pitchCopy").addEventListener("click", () => {
      status.classList.remove("is-error");
      if (!validate()) {
        status.textContent = "Fill in name, email and the idea first.";
        status.classList.add("is-error");
        return;
      }
      const { subject, body } = pitchText();
      copyText(`${subject}\n\n${body}`, "Pitch copied — paste it anywhere.");
      status.textContent = "Copied. The address is " + address + ".";
    });

    $("#pitchReset").addEventListener("click", () => {
      form.reset();
      count.textContent = "0";
      status.textContent = "";
      status.classList.remove("is-error");
      $$(".field.has-error", form).forEach((f) => f.classList.remove("has-error"));
      $("#pitchName").focus();
    });

    $("#copyMail").addEventListener("click", () => copyText(address, "Address copied."));
  }

  /* ---------------- boot ---------------- */

  function boot() {
    configureMarked();
    buildLattice();
    buildStats();
    buildTicker();
    buildFilters();
    renderPosts();
    buildTimeline();
    wireExplore();
    wirePalette();
    wireArticle();
    wireNetwork();
    wireGuestWriters();
    buildContactBlock();
    wireBond();

    $("#footerYear").textContent = "© " + new Date().getFullYear() + " CrossLinked";

    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", route);

    // search across the prose, once the page is otherwise ready
    indexBodies();

    route();
    onScroll();
    // fonts can shift the nav pill after load
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(positionIndicator);
    }
    setTimeout(positionIndicator, 260);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
