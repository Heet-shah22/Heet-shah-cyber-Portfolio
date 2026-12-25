/* ==========================================================================
   HEET SHAH — CONSOLIDATED REFINEMENT ENGINE (Offline · Vanilla JS)
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const ART = window.PORTFOLIO_ART;
  if (!DATA || !ART) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const art = (k) => (typeof ART[k] === "function" ? ART[k]() : "");
  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  let lastFocus = null;
  let openModalEl = null;
  let activeProjectId = null;
  let activeView = "home"; // "home" | "portfolio"
  let activeSkillIdx = 0;
  let toastTimer = null;

  function showToast(msg, ms = 2200) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, ms);
  }

  function moveSlider(sliderEl, containerEl, targetEl) {
    if (!sliderEl || !containerEl || !targetEl) return;
    const cs = getComputedStyle(containerEl);
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const cr = containerEl.getBoundingClientRect();
    const tr = targetEl.getBoundingClientRect();
    sliderEl.style.opacity = "1";
    sliderEl.style.width = `${tr.width.toFixed(1)}px`;
    sliderEl.style.transform = `translate3d(${(tr.left - cr.left - bl - 6).toFixed(1)}px, 0, 0)`;
  }

  /* Safe portrait img builder with fallback to HS SVG slot (never inspects bytes) */
  function mountPortrait(container, uid) {
    if (!container) return;
    const src = DATA.profile.portraitSrc;
    if (src) {
      const img = document.createElement("img");
      img.className = "portrait-img";
      img.src = src;
      img.alt = DATA.profile.portraitAlt || `Portrait of ${DATA.profile.name}`;
      img.decoding = "async";
      img.addEventListener("error", () => {
        container.innerHTML = ART.portraitPlaceholder(uid);
      }, { once: true });
      container.innerHTML = "";
      container.appendChild(img);
    } else {
      container.innerHTML = ART.portraitPlaceholder(uid);
    }
  }

  /* Animated WebP signature replay state (unique URL per replay prevents browser caching on final frame) */
  const sigBlobUrlByWrap = new Map();
  const sigReplayTokenByWrap = new Map();
  let sigReplaySeq = 0;
  let sigBytesCache = null;
  let sigBytesPromise = null;

  function loadSignatureBytes() {
    const baseSrc = DATA.profile.signatureSrc || "heet-signature.webp";
    if (sigBytesCache) return Promise.resolve(sigBytesCache);
    if (!sigBytesPromise) {
      sigBytesPromise = fetch(baseSrc)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          sigBytesCache = buf;
          return buf;
        })
        .catch(() => null);
    }
    return sigBytesPromise;
  }

  function createFreshSignatureBlobUrl(bytes) {
    return URL.createObjectURL(new Blob([bytes], { type: "image/webp" }));
  }

  function makeFallbackSignatureUrl() {
    const baseSrc = DATA.profile.signatureSrc || "heet-signature.webp";
    const sep = baseSrc.includes("?") ? "&" : "?";
    return `${baseSrc}${sep}replay=${++sigReplaySeq}-${Date.now()}`;
  }

  function mountFreshSignature(wrap, wrapId, src, isBlobUrl, token) {
    if (sigReplayTokenByWrap.get(wrapId) !== token) {
      if (isBlobUrl) URL.revokeObjectURL(src);
      return;
    }

    const img = document.createElement("img");
    img.className = "sig-img";
    img.alt = DATA.profile.signatureAlt || "Handwritten signature of Heet";
    img.width = 1280;
    img.height = 766;
    img.decoding = "sync";

    let committed = false;
    const commit = () => {
      if (committed) return;
      committed = true;
      if (sigReplayTokenByWrap.get(wrapId) !== token) {
        if (isBlobUrl) URL.revokeObjectURL(src);
        return;
      }
      const prevBlobUrl = sigBlobUrlByWrap.get(wrapId);
      wrap.replaceChildren(img);
      if (isBlobUrl) sigBlobUrlByWrap.set(wrapId, src);
      else sigBlobUrlByWrap.delete(wrapId);

      // Revoke old blob URL after the new frame-0 image is swapped in to avoid leaks or blank frames
      if (prevBlobUrl && prevBlobUrl !== src) {
        requestAnimationFrame(() => URL.revokeObjectURL(prevBlobUrl));
      }
    };

    img.addEventListener("load", commit, { once: true });
    img.addEventListener("error", () => {
      if (isBlobUrl) URL.revokeObjectURL(src);
      if (sigReplayTokenByWrap.get(wrapId) !== token) return;
      // Fallback to cache-busted file URL if blob decoding ever fails
      if (isBlobUrl) {
        mountFreshSignature(wrap, wrapId, makeFallbackSignatureUrl(), false, token);
      }
    }, { once: true });

    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      commit();
    }
  }

  function replaySignature(wrapId) {
    const wrap = $(wrapId);
    if (!wrap) return;

    const token = (sigReplayTokenByWrap.get(wrapId) || 0) + 1;
    sigReplayTokenByWrap.set(wrapId, token);

    // Fast path: create a brand-new Blob + unique blob URL from RAM bytes (zero network, instant frame 0)
    if (sigBytesCache) {
      const blobUrl = createFreshSignatureBlobUrl(sigBytesCache);
      mountFreshSignature(wrap, wrapId, blobUrl, true, token);
      return;
    }

    // First click before cache finishes (or file:// mode): fetch bytes if possible, else cache-busted URL
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      loadSignatureBytes().then((bytes) => {
        if (sigReplayTokenByWrap.get(wrapId) !== token) return;
        if (bytes) {
          mountFreshSignature(wrap, wrapId, createFreshSignatureBlobUrl(bytes), true, token);
        } else {
          mountFreshSignature(wrap, wrapId, makeFallbackSignatureUrl(), false, token);
        }
      });
    } else {
      mountFreshSignature(wrap, wrapId, makeFallbackSignatureUrl(), false, token);
    }
  }

  /* Modal focus trap helpers */
  function setBgHidden(hide) {
    ["#topStrip", "#homeView", "#portfolioView", "#siteFooter", "#homeDock", "#portfolioDock"].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      if (hide) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    });
  }
  function getFocusable(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null);
  }
  function openDialog(modalEl, focusEl) {
    if (!openModalEl) lastFocus = document.activeElement;
    openModalEl = modalEl;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    setBgHidden(true);
    if (focusEl) focusEl.focus();
  }
  function closeDialog(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    openModalEl = null;
    document.body.classList.remove("modal-open");
    setBgHidden(false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  /* ========================================================================
     1. INITIAL BLACK MULTILINGUAL GREETING INTRO (NOT "Welcome to my world!")
     ======================================================================== */
  function initIntro() {
    const curtain = $("#introCurtain");
    const wordEl = $("#introWord");
    const skipBtn = $("#introSkipBtn");
    const words = DATA.profile.greetings;

    if (!curtain || prefersReduced || !words.length) {
      if (curtain) curtain.remove();
      return;
    }

    document.body.classList.add("intro-active");
    let idx = 0, done = false, timer = null;

    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      curtain.classList.add("is-done");
      document.body.classList.remove("intro-active");
      replaySignature("#heroSigWrap");
      setTimeout(() => { curtain.hidden = true; }, 920);
    };

    skipBtn.addEventListener("click", finish);
    curtain.addEventListener("click", (e) => { if (e.target === curtain) finish(); });
    document.addEventListener("keydown", function onKey(e) {
      if (done) { document.removeEventListener("keydown", onKey); return; }
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); }
    });

    const step = () => {
      if (done) return;
      idx++;
      if (idx >= words.length) { timer = setTimeout(finish, 260); return; }
      wordEl.textContent = words[idx];
      wordEl.style.animation = "none";
      void wordEl.offsetWidth;
      wordEl.style.animation = "";
      timer = setTimeout(step, idx === words.length - 1 ? 380 : 270);
    };
    wordEl.textContent = words[0];
    timer = setTimeout(step, 520);
  }

  /* ========================================================================
     2. CONTINUOUSLY MOVING 3D EMBOSSED HEX RELIEF CANVAS (Hero Backdrop)
     ======================================================================== */
  function initHexReliefCanvas() {
    const canvas = document.getElementById("heroHexCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const angle = 19 * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const slope = -0.39;
    const cells = [];
    let width, height, radius, fog, lastFrame = 0, elapsed = 0, raf = 0;
    let visible = true;

    // All six corners of neighboring prisms share the same projection.
    // The slight perspective makes the right side recede into the distance.
    function project(u, v) {
      const x = u * cos - v * sin;
      const y = u * sin + v * cos;
      const k = 1 / (1 + (0.17 * x - 0.055 * y) / Math.max(width, height));
      return { x: width * 0.5 + k * x, y: height * 0.38 + k * y };
    }

    function buildSurface() {
      cells.length = 0;
      const pitch = Math.sqrt(3) * radius;
      const reach = Math.ceil(Math.hypot(width, height) / (1.5 * radius)) + 2;
      const corners = Array.from({ length: 6 }, (_, i) => ({
        u: radius * Math.cos(i * Math.PI / 3),
        v: radius * Math.sin(i * Math.PI / 3)
      }));
      const grid = new Map();
      for (let col = -reach; col <= reach; col++) {
        for (let row = -reach; row <= reach; row++) {
          const u = (1.5 * col + 0.25) * radius;
          const v = (row + (col & 1) / 2) * pitch;
          const { x, y } = project(u, v);
          if (x < -2.1 * radius || x > width + 1.6 * radius ||
              y < -1.6 * radius || y > height * 0.9 + 2 * radius) continue;
          const points = corners.map(c => project(u + c.u, v + c.v));
          const face = new Path2D();
          points.forEach((p, i) => i ? face.lineTo(p.x, p.y) : face.moveTo(p.x, p.y));
          face.closePath();
          const cell = {
            x, y, col, row, points, face, rise: 0,
            a: u / radius * 0.84 + v / radius * 0.43,
            b: v / radius * 1.21 - u / radius * 0.32,
            c: Math.sin(col * 35.32 + row * 91.43) * 23,
            base: 231 + 10 * x / width - 2 * y / height,
            rim: x < width * 0.58 ? "rgba(255,255,255,0.57)" : "rgba(202,202,202,0.33)"
          };
          cells.push(cell);
          grid.set(col + "," + row, cell);
        }
      }
      // Back-to-front order stays fixed while the heights change.
      cells.sort((a, b) => (a.x - b.x) + slope * (a.y - b.y));
      for (const tile of cells) {
        const { points, col, row } = tile;
        const j = col & 1;
        const offsets = [[1,j], [0,1], [-1,j], [-1,j-1], [0,-1], [1,j-1]];
        tile.edges = points.map((p, i) => {
          const q = points[(i + 1) % 6];
          const len = Math.hypot(q.x - p.x, q.y - p.y);
          const nx = (q.y - p.y) / len, ny = (p.x - q.x) / len;
          const [dc, dr] = offsets[i];
          const neighbor = grid.get((col + dc) + "," + (row + dr));
          const projection = nx + slope * ny;
          return { p, q, nx, ny, neighbor, projection };
        });
      }
    }

    function paint(t) {
      ctx.fillStyle = "#e6e6e6";
      ctx.fillRect(0, 0, width, height);
      // Related waves move across the surface, with a quieter local ripple.
      for (const tile of cells) {
        const wave = 0.42 * Math.sin(tile.a - t * 0.79)
                   + 0.29 * Math.sin(tile.b + t * 0.63)
                   + 0.29 * Math.sin(tile.c + t * 0.95);
        tile.rise = radius * (0.36 + 0.35 * wave);
      }
      for (const tile of cells) {
        const dx = tile.rise, dy = dx * slope;
        // Draw the sides before the top. The next column covers the buried
        // part of each side so no gaps open as the wave passes.
        for (const {p, q, projection, ny} of tile.edges) {
          if (projection >= 0) continue;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.lineTo(q.x + dx, q.y + dy);
          ctx.lineTo(p.x + dx, p.y + dy);
          ctx.closePath();
          ctx.fillStyle = ny > 0.8 ? "#e1e1e1" : ny > 0 ? "#dedede" : "#e4e4e4";
          ctx.fill();
        }
        ctx.save();
        ctx.translate(dx, dy);
        const tone = Math.round(tile.base + 11 * (dx / radius - 0.28));
        ctx.fillStyle = "rgb(" + tone + "," + tone + "," + tone + ")";
        ctx.fill(tile.face);
        ctx.save();
        ctx.clip(tile.face);
        // A higher neighbor softly shades just the adjacent edge.
        for (const {p, nx, ny, neighbor, projection} of tile.edges) {
          if (!neighbor || projection >= 0) continue;
          const depth = (neighbor.rise - dx) * -projection;
          if (depth <= 1) continue;
          const spread = 4 + depth * 1.7;
          const shade = ctx.createLinearGradient(p.x, p.y, p.x - nx * spread, p.y - ny * spread);
          shade.addColorStop(0, "rgba(43,44,49," + Math.min(0.084, depth / radius * 0.25) + ")");
          shade.addColorStop(0.5, "rgba(43,44,49," + Math.min(0.020, depth / radius * 0.06) + ")");
          shade.addColorStop(1, "rgba(43,44,49,0)");
          ctx.fillStyle = shade;
          ctx.fillRect(tile.x - 1.4 * radius, tile.y - 1.4 * radius, 2.8 * radius, 2.8 * radius);
        }
        ctx.restore();
        ctx.lineWidth = 0.75;
        ctx.strokeStyle = tile.rim;
        ctx.stroke(tile.face);
        ctx.restore();
      }
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, width, height);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2,
        Math.sqrt(3600000 / (rect.width * rect.height)));
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      radius = 1.15 * Math.max(38, width / 23.2);
      buildSurface();
      fog = ctx.createLinearGradient(0, 0, 0, height);
      fog.addColorStop(0, "rgba(235,235,235,0.13)");
      fog.addColorStop(0.24, "rgba(235,235,235,0.28)");
      fog.addColorStop(0.50, "rgba(235,235,235,0.69)");
      fog.addColorStop(0.72, "rgba(237,237,237,0.91)");
      fog.addColorStop(0.87, "#eeeeee");
      fog.addColorStop(1, "#f1f1f1");
      paint(elapsed);
    }

    function frame(now) {
      if (!lastFrame || now - lastFrame >= 1000 / 30 - 1) {
        if (lastFrame) elapsed += Math.min(0.1, (now - lastFrame) / 1000);
        lastFrame = now;
        if (width) paint(elapsed);
      }
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(raf);
      lastFrame = 0;
      if (visible && !document.hidden && !motion.matches) raf = requestAnimationFrame(frame);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(canvas);
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener?.("change", sync);
    resize();
    sync();
  }

  /* ========================================================================
     3. PRELOADED CYBERSECURITY BACK-FACE VIDEO (Muted · Looping · No Controls)
     ======================================================================== */
  let ensureCyberVideoPlaying = () => {};
  let pauseCyberVideo = () => {};

  function initCyberVideo() {
    const video = $("#cyberBackVideo");
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = false;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("loop", "");
    video.removeAttribute("controls");

    let playWanted = false;

    const tryPlay = () => {
      if (prefersReduced || !playWanted) return;
      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    };

    const primeFirstFrame = () => {
      if (video.readyState >= 2 && video.currentTime === 0 && !playWanted) {
        try { video.currentTime = 0.04; } catch { /* ignore */ }
      }
    };

    video.addEventListener("loadedmetadata", primeFirstFrame);
    video.addEventListener("loadeddata", () => {
      primeFirstFrame();
      if (playWanted) tryPlay();
    });
    video.addEventListener("canplay", () => {
      if (playWanted) tryPlay();
    });
    video.addEventListener("ended", () => {
      if (playWanted) {
        video.currentTime = 0;
        tryPlay();
      }
    });

    ensureCyberVideoPlaying = () => {
      if (prefersReduced) return;
      playWanted = true;
      tryPlay();
    };

    pauseCyberVideo = () => {
      playWanted = false;
      if (!video.paused) video.pause();
    };

    // Start preloading and warming the decoder immediately on page load to eliminate black frames
    video.load();
    if (!prefersReduced) {
      playWanted = true;
      tryPlay();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else if (playWanted && activeView === "home") {
        tryPlay();
      }
    });
  }

  /* ========================================================================
     4. PROFILE, SKILLS STACK, REVIEWS MASONRY & PORTFOLIO VIEW
     ======================================================================== */
  function hydrateProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — Portfolio`;
    $("#heroLeftCaption").textContent = p.leftCaption;
    $("#heroRightCaption").textContent = p.rightCaption;
    mountPortrait($("#heroPortraitVisual"), "hero");
    mountPortrait($("#aboutPortraitVisual"), "about");

    $("#aboutHeadPrefix").textContent = p.aboutHeadingPrefix + " ";
    $("#aboutHeadAccent").textContent = p.aboutHeadingAccent;
    $("#aboutHeadSuffix").textContent = " " + p.aboutHeadingSuffix;
    $("#aboutLead").textContent = p.aboutLead;
    $("#aboutParas").innerHTML = p.aboutParagraphs.map((t) => `<p>${esc(t)}</p>`).join("");
    $("#toolsWrap").innerHTML = p.tools.map((t) => `<span class="tool-pill">${esc(t)}</span>`).join("");

    $("#contactEmail").textContent = p.email;
    $("#mailtoLink").href = `mailto:${p.email}`;
    $("#footerYear").textContent = String(new Date().getFullYear());

    $("#socialPills").innerHTML = p.socials
      .map((s) =>
        s.isPlaceholder || !s.url
          ? `<button type="button" class="social-pill" data-soc="${esc(s.id)}">${esc(s.label)} · ${esc(s.handle)}</button>`
          : `<a class="social-pill" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`
      )
      .join("");
    $$("[data-soc]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const s = p.socials.find((x) => x.id === btn.dataset.soc);
        openInfoModal(`${s.label} — Editable Placeholder`, `Set your real ${s.label} URL and isPlaceholder: false in data.js.`, `portfolio/data.js → ${s.path}`);
      })
    );

    const wireSig = (wrapId, btnId) => {
      const btn = $(btnId);
      if (!btn) return;
      btn.addEventListener("click", () => {
        replaySignature(wrapId);
        showToast("Replayed handwritten Heet signature");
      });
    };
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      loadSignatureBytes();
    }
    wireSig("#heroSigWrap", "#heroSigBtn");
    wireSig("#aboutSigWrap", "#aboutSigBtn");
  }

  let updateSkillsFrame = () => {};

  function initSkillsStack() {
    const stackEl = $("#skillsStack");
    const counterEl = $("#visualCounter");
    const labelEl = $("#visualLabel");
    const dotsEl = $("#skillsVisualDots");
    const skills = DATA.skills;

    stackEl.innerHTML = skills
      .map(
        (s, i) => `
      <article class="skill-card ${i === 0 ? "is-active" : ""}" style="--card-idx:${i}" data-skill-idx="${i}" tabindex="0" role="button" aria-label="${esc(s.title)}">
        <div class="skill-card-head">
          <span class="skill-num">${esc(s.number)}</span>
          <span class="skill-badge">${esc(s.badge)}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.summary)}</p>
        <div class="skill-tags">${s.tags.map((t) => `<span class="skill-tag">${esc(t)}</span>`).join("")}</div>
      </article>`
      )
      .join("");

    dotsEl.innerHTML = skills
      .map(
        (s, i) => `<button type="button" class="v-dot ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" aria-label="Chapter ${esc(s.number)}: ${esc(s.title)}" data-vdot="${i}"></button>`
      )
      .join("");

    const cards = $$(".skill-card", stackEl);
    const dots = $$(".v-dot", dotsEl);

    function setSkill(idx) {
      if (idx === activeSkillIdx || idx < 0 || idx >= skills.length) return;
      activeSkillIdx = idx;
      const sk = skills[idx];
      counterEl.textContent = `${sk.number} / 0${skills.length}`;
      labelEl.textContent = sk.reelLabel;
      cards.forEach((c, i) => c.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === idx);
        d.setAttribute("aria-selected", String(i === idx));
      });
    }

    cards.forEach((c) => {
      const i = Number(c.dataset.skillIdx);
      c.addEventListener("click", () => setSkill(i));
      c.addEventListener("focus", () => setSkill(i));
      c.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSkill(i); }
      });
    });
    dots.forEach((d) =>
      d.addEventListener("click", () => {
        const i = Number(d.dataset.vdot);
        setSkill(i);
        cards[i].scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      })
    );

    updateSkillsFrame = () => {
      const isDesktop = window.innerWidth > 980;
      let active = 0;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const stickyTop = 82 + Math.min(i, 5) * 14;
        if (rect.top <= stickyTop + 170) active = i;
        if (isDesktop && !prefersReduced) {
          let cover = 0;
          const next = cards[i + 1];
          if (next) {
            const gap = next.getBoundingClientRect().top - rect.top;
            cover = Math.max(0, Math.min(1, 1 - gap / 300));
          }
          card.style.transform = `translate3d(0, ${(-cover * 8).toFixed(1)}px, 0) scale(${(1 - cover * 0.055).toFixed(3)})`;
          card.style.setProperty("--cover", cover.toFixed(3));
        } else {
          card.style.transform = "";
          card.style.setProperty("--cover", "0");
        }
      });
      setSkill(active);
    };
  }

  function initReviews() {
    const filtersEl = $("#reviewFilters");
    const masonryEl = $("#reviewsMasonry");
    let activeRev = "all";

    filtersEl.innerHTML = DATA.reviewFilters
      .map((f) => `<button type="button" class="filter-tab ${f.id === activeRev ? "is-active" : ""}" style="${f.id === activeRev ? "background:var(--pill);color:#fff" : ""}" data-rf="${esc(f.id)}">${esc(f.label)}</button>`)
      .join("");

    function render(group) {
      activeRev = group;
      $$("[data-rf]", filtersEl).forEach((b) => {
        const on = b.dataset.rf === group;
        b.classList.toggle("is-active", on);
        b.style.background = on ? "var(--pill)" : "transparent";
        b.style.color = on ? "#fff" : "";
      });
      const list = group === "all" ? DATA.reviews : DATA.reviews.filter((r) => r.group === group);
      masonryEl.innerHTML = list
        .map(
          (r) => `
        <article class="review-card ${r.tall ? "is-tall" : ""}">
          <div class="review-stars" aria-label="${r.stars} out of 5 stars placeholder">${"★".repeat(r.stars)}</div>
          <p class="review-quote">“${esc(r.quote)}”</p>
          <div class="review-meta">
            <div>
              <strong>${esc(r.author)}</strong>
              <span>${esc(r.role)}</span>
            </div>
            <span class="review-tag">Editable</span>
          </div>
        </article>`
        )
        .join("");
    }
    $$("[data-rf]", filtersEl).forEach((b) => b.addEventListener("click", () => render(b.dataset.rf)));
    render("all");
  }

  /* ========================================================================
     5. GSAP SCROLLTRIGGER 3D PHOTO-TO-VIDEO CARD CHOREOGRAPHY
        One continuous card, identical dimensions/radius/shadows throughout:
        1. Centered in Hero (portrait)
        2. Moves smoothly toward right side with +10° clockwise tilt
        3. Entering Skills → realistic 180° Y-axis flip revealing muted looping video
        4. Pinned on right while 9 skills cards scroll & stack on left
        5. Leaving Skills → flips back 180° → 0° to portrait and exits cleanly
        6. Smoothly reverses when scrolling upwards
     ======================================================================== */
  function initScrollMotion() {
    const hero = $("#hero");
    const heroAnchor = $("#heroPortraitAnchor");
    const skillsSplit = $("#skillsSplit");
    const skillsVisualCol = $("#skillsVisualCol");
    const flightScene = $("#flightScene");
    const flightCard = $("#flightCard");
    const flightShadow = $("#flightShadow");
    const glareFront = $("#flightGlareFront");
    const glareBack = $("#flightGlareBack");
    const wordLeft = $(".hero-name-left .hero-word");
    const wordRight = $(".hero-name-right .hero-word");
    const topStrip = $("#topStrip");
    const progressEl = $("#scrollProgress");
    const homeDock = $("#homeDock");
    const homeSlider = $("#homeDockSlider");
    const homeLinks = $$("a[data-nav]", homeDock);

    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    if (hasGSAP) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    let activeNav = "hero";
    function syncHomeDock(id) {
      activeNav = id;
      let target = null;
      homeLinks.forEach((a) => {
        const on = a.dataset.nav === id;
        a.classList.toggle("is-active", on);
        if (on) { a.setAttribute("aria-current", "true"); target = a; }
        else a.removeAttribute("aria-current");
      });
      if (target && !target.classList.contains("pill-contact")) moveSlider(homeSlider, homeDock, target);
      else homeSlider.style.opacity = "0";
    }
    homeLinks.forEach((a) => a.addEventListener("click", () => syncHomeDock(a.dataset.nav)));

    let cardTimeline = null;
    let mainScrollTrigger = null;
    let lastResizeW = window.innerWidth;
    let lastResizeH = window.innerHeight;
    let resizeTimer = null;

    /* Measures exact non-sticky document coordinates for Hero & Skills slots */
    function measureGeometry() {
      const sy = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isDesktop = vw > 980;

      const cardW = flightCard.offsetWidth || heroAnchor.offsetWidth || 240;
      const cardH = flightCard.offsetHeight || heroAnchor.offsetHeight || 337;

      // Exact top-left position of the card at scrollY = 0 (centered inside Hero)
      const hr = heroAnchor.getBoundingClientRect();
      const heroDocTop = hr.top + sy;
      const heroLeft = hr.left;

      // Skills split non-sticky document bounds
      const sr = skillsSplit.getBoundingClientRect();
      const splitTopDoc = sr.top + sy;
      const splitBottomDoc = splitTopDoc + skillsSplit.offsetHeight;

      // Skills visual column horizontal center (right column on desktop, centered on mobile)
      const cr = skillsVisualCol.getBoundingClientRect();
      const slotCenterX = cr.left + cr.width / 2;
      const skillsLeft = Math.max(12, Math.min(vw - cardW - 12, slotCenterX - cardW / 2));

      // Pinned vertical top position inside the viewport
      const pinTop = isDesktop
        ? Math.max(76, Math.min(vh - cardH - 104, (vh - cardH) / 2))
        : 68;

      // Scroll positions for exact C0/C1 continuity between every phase
      const pinStartY = Math.max(260, splitTopDoc - pinTop);
      const pinEndY = Math.max(pinStartY + 120, splitBottomDoc - (pinTop + cardH));

      // Mobile subtle rightward drift target (kept safely inside viewport margins with 10° tilt)
      const mobileTiltOffsetX = Math.min(36, Math.max(18, (vw - cardW) * 0.34));
      const tiltTargetLeft = isDesktop
        ? skillsLeft
        : Math.max(12, Math.min(vw - cardW - 12, heroLeft + mobileTiltOffsetX));

      // Phase boundaries in scroll pixels (relative to scrollY = 0)
      const travelEndY = Math.round(pinStartY * 0.56);
      const flipInStartY = travelEndY;
      const flipInEndY = pinStartY;

      // Flip back when leaving the bottom of Skills
      const flipOutLead = isDesktop ? 260 : 200;
      const flipOutTrail = isDesktop ? 220 : 180;
      const flipOutStartY = Math.max(flipInEndY + 80, pinEndY - flipOutLead);
      const flipOutEndY = pinEndY + flipOutTrail;

      // Continue tracking smoothly off the top of the viewport with the bottom of Skills
      const exitOffscreenY = pinEndY + pinTop + cardH + 120;
      const totalEndY = Math.max(flipOutEndY + 80, exitOffscreenY);

      return {
        isDesktop,
        vh,
        vw,
        cardW,
        cardH,
        heroLeft,
        heroTop: heroDocTop,
        tiltTargetLeft,
        tiltTargetTop: isDesktop
          ? pinTop
          : Math.max(72, Math.min(vh - cardH - 80, pinTop + 34)),
        skillsLeft,
        skillsTop: pinTop,
        travelEndY,
        flipInStartY,
        flipInEndY,
        pinStartY,
        pinEndY,
        flipOutStartY,
        flipOutEndY,
        totalEndY
      };
    }

    /* Updates subtle 3D specular glare + shadow depth + video playback state */
    function updateCardEffects(rotY, yPos, geo) {
      // Normalized distance from 90deg edge-on angle (peaks at 1.0 mid-flip)
      const sinY = Math.abs(Math.sin((rotY * Math.PI) / 180));
      const facingBack = rotY >= 90;

      if (glareFront) {
        glareFront.style.opacity = facingBack ? "0" : (sinY * 0.65).toFixed(3);
      }
      if (glareBack) {
        glareBack.style.opacity = facingBack ? (sinY * 0.55).toFixed(3) : "0";
      }
      if (flightShadow) {
        // Soft shadow deepens slightly mid-flip for tactile physical realism
        const shadowScale = 1 + sinY * 0.06;
        flightShadow.style.transform = `translate3d(0, ${(sinY * 10).toFixed(1)}px, -2px) scale(${shadowScale.toFixed(3)})`;
        flightShadow.style.opacity = (1 - sinY * 0.25).toFixed(3);
      }

      // Hide only once completely scrolled above the viewport
      const completelyAbove = yPos + geo.cardH < -40;
      flightScene.classList.toggle("is-hidden", activeView !== "home" || completelyAbove);

      // Keep the video preloaded & playing seamlessly when approaching or showing the back face
      if (activeView === "home" && !prefersReduced) {
        const nearOrInSkills = window.scrollY < geo.totalEndY + 300;
        if (rotY > 8 || window.scrollY < geo.flipInEndY + 200 || nearOrInSkills) {
          ensureCyberVideoPlaying();
        } else {
          pauseCyberVideo();
        }
      }
    }

    function killCardTimeline() {
      if (mainScrollTrigger) {
        mainScrollTrigger.kill();
        mainScrollTrigger = null;
      }
      if (cardTimeline) {
        cardTimeline.kill();
        cardTimeline = null;
      }
    }

    function buildCardScrollTrigger() {
      killCardTimeline();
      if (!flightScene || !flightCard || !heroAnchor || !skillsSplit || !skillsVisualCol) return;

      if (activeView !== "home") {
        flightScene.classList.add("is-hidden");
        pauseCyberVideo();
        return;
      }

      flightScene.classList.remove("is-hidden");
      const g = measureGeometry();

      // Reduced motion: keep card cleanly seated in Hero center without scroll flights
      if (prefersReduced || !hasGSAP) {
        const sy = window.scrollY;
        const left = g.heroLeft;
        const top = g.heroTop - sy;
        flightCard.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
        flightScene.classList.toggle("is-hidden", top + g.cardH < -40);
        return;
      }

      const gsap = window.gsap;

      // Exact starting state at scrollY = 0 (centered in Hero, portrait face forward)
      gsap.set(flightCard, {
        x: g.heroLeft,
        y: g.heroTop,
        rotationZ: 0,
        rotationY: 0,
        scale: 1,
        z: 0,
        force3D: true
      });

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
        onUpdate: () => {
          const rotY = Number(gsap.getProperty(flightCard, "rotationY")) || 0;
          const yPos = Number(gsap.getProperty(flightCard, "y")) || 0;
          updateCardEffects(rotY, yPos, g);
        }
      });

      // Helper to convert scroll pixel positions into timeline positions (1s = 1000px)
      const S = (px) => Math.max(0, px) / 1000;

      // ------------------------------------------------------------------
      // PHASE 1: Hero center → Right side with subtle 10° clockwise tilt
      // ------------------------------------------------------------------
      const p1Dur = Math.max(0.08, S(g.travelEndY));
      tl.to(
        flightCard,
        {
          x: g.tiltTargetLeft,
          y: g.tiltTargetTop,
          rotationZ: 10,
          duration: p1Dur,
          ease: "power2.inOut"
        },
        0
      );

      // ------------------------------------------------------------------
      // PHASE 2: Entering Skills → Realistic 180° Y-axis flip to video
      //          (and settle gently upright to 0° Z-tilt as it pins right)
      // ------------------------------------------------------------------
      const p2Start = S(g.flipInStartY);
      const p2Dur = Math.max(0.12, S(g.flipInEndY - g.flipInStartY));
      tl.to(
        flightCard,
        {
          x: g.skillsLeft,
          y: g.skillsTop,
          rotationZ: 0,
          rotationY: 180,
          duration: p2Dur,
          ease: "power2.inOut"
        },
        p2Start
      );

      // Subtle Z-axis lift peaking mid-flip so the card feels genuinely 3D
      tl.to(
        flightCard,
        { z: 48, scale: 1.03, duration: p2Dur * 0.5, ease: "power1.out" },
        p2Start
      );
      tl.to(
        flightCard,
        { z: 0, scale: 1, duration: p2Dur * 0.5, ease: "power1.in" },
        p2Start + p2Dur * 0.5
      );

      // ------------------------------------------------------------------
      // PHASE 3: Pinned cleanly on the right while 9 skills cards stack left
      //          (Timeline holds at skillsLeft, skillsTop, rotateY: 180°)
      // ------------------------------------------------------------------

      // ------------------------------------------------------------------
      // PHASE 4A: Leaving Skills → Flip smoothly back 180° → 0° to portrait
      // ------------------------------------------------------------------
      const p4FlipStart = S(g.flipOutStartY);
      const p4FlipDur = Math.max(0.14, S(g.flipOutEndY - g.flipOutStartY));
      tl.to(
        flightCard,
        {
          rotationY: 0,
          duration: p4FlipDur,
          ease: "power2.inOut"
        },
        p4FlipStart
      );
      tl.to(
        flightCard,
        { z: 42, scale: 1.025, duration: p4FlipDur * 0.5, ease: "power1.out" },
        p4FlipStart
      );
      tl.to(
        flightCard,
        { z: 0, scale: 1, duration: p4FlipDur * 0.5, ease: "power1.in" },
        p4FlipStart + p4FlipDur * 0.5
      );

      // ------------------------------------------------------------------
      // PHASE 4B: Scroll smoothly upward offscreen in 1:1 lockstep with Skills bottom
      // ------------------------------------------------------------------
      const exitDist = Math.max(120, g.totalEndY - g.pinEndY);
      tl.to(
        flightCard,
        {
          y: g.skillsTop - exitDist,
          duration: S(exitDist),
          ease: "none"
        },
        S(g.pinEndY)
      );

      // Guarantee timeline spans the exact full scroll end distance
      if (tl.duration() < S(g.totalEndY)) {
        tl.to({}, { duration: S(g.totalEndY) - tl.duration() });
      }

      // ------------------------------------------------------------------
      // Hero typography gently parts & fades alongside the opening move
      // ------------------------------------------------------------------
      const heroWordsDur = Math.max(0.18, S((hero.offsetHeight || 600) * 0.72));
      if (wordLeft) {
        gsap.set(wordLeft, { x: 0, opacity: 1 });
        tl.to(wordLeft, { x: -56, opacity: 0.16, duration: heroWordsDur, ease: "power1.out" }, 0);
      }
      if (wordRight) {
        gsap.set(wordRight, { x: 0, opacity: 1 });
        tl.to(wordRight, { x: 56, opacity: 0.16, duration: heroWordsDur, ease: "power1.out" }, 0);
      }

      cardTimeline = tl;

      mainScrollTrigger = window.ScrollTrigger.create({
        id: "heroToSkills3DCard",
        start: 0,
        end: g.totalEndY,
        scrub: 0.65,
        animation: tl,
        invalidateOnRefresh: false
      });

      // Immediately sync to current scroll position (handles refreshes mid-page)
      const currentProgress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, g.totalEndY)));
      tl.progress(currentProgress);
      const rotY = Number(gsap.getProperty(flightCard, "rotationY")) || 0;
      const yPos = Number(gsap.getProperty(flightCard, "y")) || 0;
      updateCardEffects(rotY, yPos, g);
    }

    // Lightweight scroll handler for progress bar, header backdrop & sticky skill card scaling
    let uiRaf = false;
    function updateUI() {
      uiRaf = false;
      const sy = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.transform = `scaleX(${Math.min(1, sy / max).toFixed(4)})`;
      topStrip.classList.toggle("is-scrolled", sy > 24);
      if (activeView === "home") {
        updateSkillsFrame();
        if (prefersReduced || !hasGSAP) {
          const g = measureGeometry();
          flightCard.style.transform = `translate3d(${g.heroLeft.toFixed(1)}px, ${(g.heroTop - sy).toFixed(1)}px, 0)`;
          flightScene.classList.toggle("is-hidden", g.heroTop - sy + g.cardH < -40);
        }
      }
    }
    const scheduleUI = () => {
      if (!uiRaf) { uiRaf = true; requestAnimationFrame(updateUI); }
    };

    window.addEventListener("scroll", scheduleUI, { passive: true });
    window.addEventListener("resize", () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Ignore tiny mobile browser chrome address-bar height-only jitters while scrolling
      const significant = Math.abs(w - lastResizeW) > 1 || Math.abs(h - lastResizeH) > 80;
      if (!significant) return;
      lastResizeW = w;
      lastResizeH = h;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        syncHomeDock(activeNav);
        buildCardScrollTrigger();
        scheduleUI();
      }, 120);
    });
    window.addEventListener("orientationchange", () => {
      setTimeout(() => {
        lastResizeW = window.innerWidth;
        lastResizeH = window.innerHeight;
        buildCardScrollTrigger();
        scheduleUI();
      }, 180);
    });
    window.addEventListener("load", () => {
      buildCardScrollTrigger();
      scheduleUI();
    });

    buildCardScrollTrigger();
    scheduleUI();
    setTimeout(() => syncHomeDock(activeNav), 80);

    // Recalculate once webfonts / layout settle
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildCardScrollTrigger();
        scheduleUI();
      });
    }

    /* Scroll reveal */
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !prefersReduced) {
      const obs = new IntersectionObserver(
        (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }),
        { threshold: 0.1 }
      );
      reveals.forEach((el) => obs.observe(el));
    } else reveals.forEach((el) => el.classList.add("is-visible"));

    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => entries.forEach((en) => { if (activeView === "home" && en.isIntersecting) syncHomeDock(en.target.id); }),
        { rootMargin: "-38% 0px -48% 0px" }
      );
      ["hero", "skills", "about", "reviews", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) navObs.observe(el);
      });
    }

    $("#backToTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" }));
    window.__remeasureFlight = () => {
      buildCardScrollTrigger();
      scheduleUI();
    };
  }

  /* ========================================================================
     6. PORTFOLIO VIEW ("Welcome to my world!" Typing Transition + Filters)
     ======================================================================== */
  function initPortfolioView() {
    const homeView = $("#homeView");
    const portView = $("#portfolioView");
    const homeDock = $("#homeDock");
    const portDock = $("#portfolioDock");
    const typeCurtain = $("#typeCurtain");
    const typeText = $("#typeText");
    const typeSkip = $("#typeSkipBtn");
    const tabsEl = $("#filterTabs");
    const sliderEl = $("#filterSlider");
    const statusEl = $("#filterStatus");
    const gridEl = $("#workGrid");

    let activeFilter = "all";

    tabsEl.insertAdjacentHTML(
      "beforeend",
      DATA.filters
        .map((f) => `<button type="button" class="filter-tab ${f.id === activeFilter ? "is-active" : ""}" role="tab" aria-selected="${f.id === activeFilter}" data-filter="${esc(f.id)}">${esc(f.label)}</button>`)
        .join("")
    );
    const tabs = $$("[data-filter]", tabsEl);

    function posFilterSlider() {
      const act = tabs.find((b) => b.dataset.filter === activeFilter);
      if (act && !portView.hidden) moveSlider(sliderEl, tabsEl, act);
    }

    function isValidLiveUrl(url) {
      if (typeof url !== "string" || !url.trim()) return false;
      try {
        const parsed = new URL(url.trim());
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    }

    function populateGrid(filterId) {
      const list = filterId === "all" ? DATA.projects : DATA.projects.filter((p) => p.category === filterId);
      statusEl.textContent = list.length === 1 ? "Showing 1 project" : `Showing ${list.length} projects`;
      gridEl.innerHTML = list
        .map(
          (p, i) => {
            const liveUrl = isValidLiveUrl(p.liveUrl) ? p.liveUrl.trim() : "";
            return `
        <article class="work-card" style="--i:${i}" data-open-proj="${esc(p.id)}" tabindex="0" role="button" aria-label="Open details for ${esc(p.title)}">
          <span class="work-card-img">${art(p.art)}</span>
          <span class="work-card-meta">
            <span class="work-cat">${esc(p.categoryLabel)}</span>
            <span class="work-year">${esc(p.number)} · ${esc(p.year)}</span>
          </span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <span class="work-card-foot">
            <span class="work-card-status">${esc(p.status)}</span>
            <span class="work-card-actions">
              ${liveUrl ? `<a class="work-card-live" href="${esc(liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Visit live project ${esc(p.title)} (opens in a new tab)">Visit Live Project ↗</a>` : ""}
              <span class="work-card-cta">View details →</span>
            </span>
          </span>
        </article>`;
          }
        )
        .join("");

      $$(".work-card-live", gridEl).forEach((link) => {
        link.addEventListener("click", (e) => e.stopPropagation());
        link.addEventListener("keydown", (e) => e.stopPropagation());
      });

      $$("[data-open-proj]", gridEl).forEach((card) => {
        card.addEventListener("click", (e) => {
          if (e.target.closest(".work-card-live")) return;
          openProjectModal(card.dataset.openProj);
        });
        card.addEventListener("keydown", (e) => {
          if (e.target.closest(".work-card-live")) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(card.dataset.openProj);
          }
        });
      });
    }

    function setFilter(filterId, animate = true) {
      activeFilter = filterId;
      tabs.forEach((b) => {
        const on = b.dataset.filter === filterId;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      $$("[data-dock-filter]", portDock).forEach((b) =>
        b.classList.toggle("is-active", b.dataset.dockFilter === filterId)
      );
      posFilterSlider();
      if (animate && !prefersReduced) {
        gridEl.classList.add("is-filtering");
        setTimeout(() => { populateGrid(filterId); gridEl.classList.remove("is-filtering"); }, 150);
      } else populateGrid(filterId);
    }

    tabs.forEach((b, i) => {
      b.addEventListener("click", () => setFilter(b.dataset.filter, true));
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = tabs[(i + 1) % tabs.length]; n.focus(); setFilter(n.dataset.filter, true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); const n = tabs[(i - 1 + tabs.length) % tabs.length]; n.focus(); setFilter(n.dataset.filter, true); }
      });
    });
    $$("[data-dock-filter]", portDock).forEach((b) =>
      b.addEventListener("click", () => { setFilter(b.dataset.dockFilter, true); window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" }); })
    );
    window.addEventListener("resize", posFilterSlider);
    setFilter("all", false);

    function switchToPortfolioInstant() {
      activeView = "portfolio";
      homeView.hidden = true;
      homeDock.hidden = true;
      portView.hidden = false;
      portDock.hidden = false;
      if (window.__remeasureFlight) window.__remeasureFlight();
      window.scrollTo(0, 0);
      setTimeout(posFilterSlider, 40);
      try { history.replaceState(null, "", "#portfolio"); } catch { /* ignore */ }
    }

    function openPortfolioWithTyping() {
      if (activeView === "portfolio") return;
      if (prefersReduced) { switchToPortfolioInstant(); return; }

      const phrase = DATA.profile.portfolioTransitionText || "Welcome to my world!";
      let i = 0, cancelled = false, timer = null;
      typeText.textContent = "";
      typeCurtain.classList.remove("is-done");
      typeCurtain.hidden = false;
      document.body.classList.add("intro-active");

      const finish = () => {
        if (cancelled) return;
        cancelled = true;
        clearTimeout(timer);
        switchToPortfolioInstant();
        typeCurtain.classList.add("is-done");
        document.body.classList.remove("intro-active");
        setTimeout(() => { typeCurtain.hidden = true; }, 880);
      };

      typeSkip.onclick = finish;
      const typeStep = () => {
        if (cancelled) return;
        if (i <= phrase.length) {
          typeText.textContent = phrase.slice(0, i);
          i++;
          timer = setTimeout(typeStep, 48);
        } else {
          timer = setTimeout(finish, 420);
        }
      };
      typeStep();
    }

    function returnHome(targetId) {
      activeView = "home";
      portView.hidden = true;
      portDock.hidden = true;
      homeView.hidden = false;
      homeDock.hidden = false;
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
          if (window.__remeasureFlight) window.__remeasureFlight();
        }, 40);
      } else {
        window.scrollTo(0, 0);
        setTimeout(() => { if (window.__remeasureFlight) window.__remeasureFlight(); }, 40);
      }
      try { history.replaceState(null, "", "#hero"); } catch { /* ignore */ }
    }

    $("#openPortfolioBtn").addEventListener("click", openPortfolioWithTyping);
    $("#aboutOpenPortfolioBtn").addEventListener("click", openPortfolioWithTyping);
    $("#dockHomeBtn").addEventListener("click", () => returnHome(null));
    $("#stripHomeBtn").addEventListener("click", () => returnHome(null));
    $("#dockContactBtn").addEventListener("click", () => returnHome("contact"));

    if (location.hash === "#portfolio") switchToPortfolioInstant();
  }

  /* ========================================================================
     7. MODALS, RESUME, CONTACT & GLOBAL KEYS
     ======================================================================== */
  function openProjectModal(id) {
    const idx = DATA.projects.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const p = DATA.projects[idx];
    const prev = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const next = DATA.projects[(idx + 1) % DATA.projects.length];
    const hasLive = (() => {
      if (typeof p.liveUrl !== "string" || !p.liveUrl.trim()) return false;
      try { const u = new URL(p.liveUrl.trim()); return u.protocol === "https:" || u.protocol === "http:"; }
      catch { return false; }
    })();
    activeProjectId = id;

    $("#projModalCode").textContent = `${p.number} · ${p.categoryLabel}`;
    $("#projModalBody").innerHTML = `
      <span class="eyebrow"><span class="eyebrow-bar" aria-hidden="true"></span>${esc(p.status)}</span>
      <h2 class="proj-modal-title" id="projModalTitle">${esc(p.title)}</h2>
      <p style="margin:0;color:var(--ink-muted)">${esc(p.summary)}</p>
      <div class="proj-modal-art">${art(p.art)}</div>
      <div class="proj-modal-grid">
        <div class="proj-info-box"><h4>Context</h4><p>${esc(p.context)}</p></div>
        <div class="proj-info-box"><h4>Focus / Challenge</h4><p>${esc(p.challenge)}</p></div>
      </div>
      ${p.notes && p.notes.length ? `<div class="proj-info-box" style="margin-bottom:18px">
        <h4>Key Highlights</h4>
        <ul style="margin:6px 0 0;padding-left:18px;color:var(--ink-muted)">${p.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      </div>` : ""}
      <div class="btn-row" style="margin-top:0">
        ${hasLive ? `<a class="btn btn-orange btn-sm" href="${esc(p.liveUrl.trim())}" target="_blank" rel="noopener noreferrer">${esc(p.linkLabel || "Visit Live Project ↗")}</a>` : ""}
        <button type="button" class="btn btn-light btn-sm" id="projAllBtn">All Projects</button>
      </div>
      <div class="proj-nav-row">
        <button type="button" class="proj-nav-btn" data-jump="${esc(prev.id)}"><span>← Previous</span><strong>${esc(prev.title)}</strong></button>
        <button type="button" class="btn btn-light btn-sm" id="projMidClose">Close</button>
        <button type="button" class="proj-nav-btn is-next" data-jump="${esc(next.id)}"><span>Next →</span><strong>${esc(next.title)}</strong></button>
      </div>
    `;
    $("#projAllBtn").addEventListener("click", () => { activeProjectId = null; closeDialog($("#projectModal")); });
    $("#projMidClose").addEventListener("click", () => { activeProjectId = null; closeDialog($("#projectModal")); });
    $$("[data-jump]", $("#projModalBody")).forEach((b) => b.addEventListener("click", () => openProjectModal(b.dataset.jump)));

    $("#projModalScroll").scrollTop = 0;
    openDialog($("#projectModal"), $("#projModalClose"));
  }

  function openInfoModal(title, body, path) {
    $("#infoTitle").textContent = title;
    $("#infoBody").textContent = body;
    $("#infoPath").textContent = path;
    openDialog($("#infoModal"), $("#infoOkBtn"));
  }

  function openResumeModal() {
    const p = DATA.profile;
    $("#resumeTitle").textContent = `${p.name} — Academic Resume`;
    $("#resumeBody").innerHTML = `
      <p style="margin-top:0;color:var(--ink-muted)"><strong>${esc(p.role)}</strong> · ${esc(p.university)} (${esc(p.period)})</p>
      <h4 style="font-size:11.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--orange);margin:16px 0 10px">Education &amp; Editable Slots</h4>
      ${p.resumeEntries.map((e) => `<div class="resume-item"><strong>${esc(e.title)}</strong><span>${esc(e.org)} · ${esc(e.period)}</span><p>${esc(e.detail)}</p></div>`).join("")}
      <h4 style="font-size:11.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--orange);margin:16px 0 8px">Familiar Topics &amp; Tools</h4>
      <p style="margin:0 0 14px;color:var(--ink-muted);font-size:.92rem">${p.tools.map((t) => esc(t)).join(" · ")}</p>
      <p style="margin:0;padding:12px;border-radius:12px;background:var(--bg);font-size:.86rem;color:var(--ink-muted)">${esc(p.resumeNote)}</p>
    `;
    openDialog($("#resumeModal"), $("#resumeCloseBtn"));
  }

  function initModalsAndContact() {
    $("#projModalClose").addEventListener("click", () => { activeProjectId = null; closeDialog($("#projectModal")); });
    $("#projectModal").addEventListener("click", (e) => { if (e.target === $("#projectModal")) { activeProjectId = null; closeDialog($("#projectModal")); } });
    $("#openResumeBtn").addEventListener("click", openResumeModal);
    $("#resumeCloseBtn").addEventListener("click", () => closeDialog($("#resumeModal")));
    $("#resumeModal").addEventListener("click", (e) => { if (e.target === $("#resumeModal")) closeDialog($("#resumeModal")); });
    $("#printResumeBtn").addEventListener("click", () => window.print());
    $("#infoCloseBtn").addEventListener("click", () => closeDialog($("#infoModal")));
    $("#infoOkBtn").addEventListener("click", () => closeDialog($("#infoModal")));
    $("#infoModal").addEventListener("click", (e) => { if (e.target === $("#infoModal")) closeDialog($("#infoModal")); });

    const copyBtn = $("#copyEmailBtn");
    let copyResetTimer = null;
    copyBtn.addEventListener("click", () => {
      const email = DATA.profile.email;
      const showCopied = () => {
        copyBtn.textContent = "Copied!";
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
        showToast(`Copied ${email}`);
      };
      const fallbackCopy = () => {
        try {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showCopied();
        } catch {
          showToast(email);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });

    const contactForm = $("#contactForm");
    const submitBtn = $("#contactSubmitBtn");
    const statusBox = $("#formPreview");
    const fName = $("#fName");
    const fEmail = $("#fEmail");
    const fMsg = $("#fMsg");
    const fNameErr = $("#fNameErr");
    const fEmailErr = $("#fEmailErr");
    const fMsgErr = $("#fMsgErr");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const formEndpoint = DATA.profile.formspreeEndpoint || contactForm.getAttribute("action");
    let isSubmitting = false;

    const showStatus = (message, isError = false) => {
      statusBox.textContent = message;
      statusBox.classList.toggle("is-error", isError);
      statusBox.hidden = false;
    };

    fName.addEventListener("input", () => { if (fName.value.trim()) fNameErr.textContent = ""; });
    fEmail.addEventListener("input", () => { if (emailRe.test(fEmail.value.trim())) fEmailErr.textContent = ""; });
    fMsg.addEventListener("input", () => { if (fMsg.value.trim()) fMsgErr.textContent = ""; });

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const gotcha = contactForm.querySelector('input[name="_gotcha"]');
      if (gotcha && gotcha.value.trim() !== "") return;

      const name = fName.value.trim();
      const email = fEmail.value.trim();
      const msg = fMsg.value.trim();

      const validName = name.length > 0;
      const validEmail = emailRe.test(email);
      const validMsg = msg.length > 0;

      fNameErr.textContent = validName ? "" : "Please enter your name.";
      fEmailErr.textContent = validEmail ? "" : "Please enter a valid email address.";
      fMsgErr.textContent = validMsg ? "" : "Please enter a message.";

      if (!validName || !validEmail || !validMsg) {
        statusBox.hidden = true;
        if (!validName) fName.focus();
        else if (!validEmail) fEmail.focus();
        else fMsg.focus();
        return;
      }

      isSubmitting = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusBox.hidden = true;

      try {
        const formData = new FormData(contactForm);
        formData.set("name", name);
        formData.set("email", email);
        formData.set("message", msg);
        formData.set("_subject", "New Portfolio Enquiry | Heet Shah");
        formData.set("_replyto", email);

        const response = await fetch(formEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          contactForm.reset();
          fNameErr.textContent = "";
          fEmailErr.textContent = "";
          fMsgErr.textContent = "";
          showStatus("Thank you for reaching out! I'll get back to you soon.", false);
        } else {
          showStatus("Something went wrong. Please try again or email me directly.", true);
        }
      } catch {
        showStatus("Something went wrong. Please try again or email me directly.", true);
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!openModalEl) return;
      if (e.key === "Escape") { e.preventDefault(); activeProjectId = null; closeDialog(openModalEl); return; }
      if (e.key === "Tab") {
        const fs = getFocusable(openModalEl);
        if (!fs.length) return;
        const first = fs[0], last = fs[fs.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        return;
      }
      if (openModalEl === $("#projectModal") && activeProjectId) {
        const i = DATA.projects.findIndex((p) => p.id === activeProjectId);
        if (e.key === "ArrowLeft") openProjectModal(DATA.projects[(i - 1 + DATA.projects.length) % DATA.projects.length].id);
        if (e.key === "ArrowRight") openProjectModal(DATA.projects[(i + 1) % DATA.projects.length].id);
      }
    });
  }

  /* Boot */
  hydrateProfile();
  initIntro();
  initHexReliefCanvas();
  initSkillsStack();
  initCyberVideo();
  initReviews();
  initPortfolioView();
  initModalsAndContact();
  initScrollMotion();
})();
