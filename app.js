/**
 * =========================================================================
 * INFLOW CCM — PORTFOLIO DATA, INTERACTIVE PARTICLE HERO & UI
 * =========================================================================
 */

const PORTFOLIO_CONFIG = {
  brand: "InFlow CCM",
  handle: "inflowccm",
  discordId: "1259525314015662080",
  discordUrl: "https://discord.com/users/1259525314015662080",
  bio: "I'm InFlow — a Frontpage Marketer & Content Creator Manager with experience across 34 Roblox titles. Passionate about building powerful creator partnerships, developing impactful marketing strategies, and turning creative visions into campaigns players never forget.",
  stats: [
    { value: "34", label: "Games in Portfolio", highlight: false },
    { value: "263,634", label: "Discord Members", highlight: true },
    { value: "89,750,433", label: "Combined Visits", highlight: false },
    { value: "30K", label: "Peak CCU Reached", highlight: false },
  ],
  ledger: [
    { key: "total", label: "Total Creators Managed", value: "2182" },
    { key: "active", label: "Current Active Rosters", value: "1455" },
    { key: "past", label: "Past / Retired Titles", value: "" },
    { key: "biggest", label: "Biggest Single Roster", value: "300+" },
  ],
  marquee: [
    "Frontpage Marketer",
    "CCM / CCC For Hire",
    "34 Roblox Titles",
    "263,634 Discord Members",
    "89,750,433 Combined Visits",
    "30K Peak CCU",
    "1,881+ Creators Managed",
    "Flowstate Marketing",
    "Escadia Marketing",
    "Discord: inflowccm",
  ],
  ownedAgencies: [
    {
      name: "Flowstate Marketing",
      badge: "OWNER // FOUNDER",
      desc: "Flagship Roblox marketing agency built for frontpage launches, viral creator waves, and high-retention community scaling.",
      image: "assets/agencies/flowstate-mark.png",
      contain: true,
    },
    {
      name: "Escadia Marketing",
      badge: "OWNER // AGENCY",
      desc: "Full-stack creator coordination, update rollout campaigns, and strategic partner management across anime & frontpage titles.",
      image: "assets/agencies/escadia-marketing.jpg",
      contain: false,
    },
  ],
  // EXACT ORDER SPECIFIED BY USER (1-5)
  agencies: [
    {
      num: "01",
      name: "Escadia Marketing",
      role: "Marketing Agency",
      image: "assets/agencies/escadia-marketing.jpg",
      contain: false,
    },
    {
      num: "02",
      name: "Waved Marketing",
      role: "Marketing Agency",
      image: "assets/agencies/waved-marketing.jpg",
      contain: false,
    },
    {
      num: "03",
      name: "Budget Growth Marketing",
      role: "Marketing Agency",
      image: "assets/agencies/budget-growth-marketing.jpg",
      contain: false,
    },
    {
      num: "04",
      name: "Motion",
      role: "Marketing Agency",
      image: "assets/agencies/motion.png",
      contain: true,
      spin3d: true,
    },
    {
      num: "05",
      name: "Gryph CC Hub",
      role: "Creator Hub",
      image: "assets/agencies/gryph-cc-hub.jpg",
      contain: false,
    },
  ],
  games: [
    // --- ACTIVE CCM / MARKETER / EVENTS (16) ---
    {
      title: "Anime Pixel Strike",
      role: "CCC",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "2nd place",
      ccCount: 0,
      sortWeight: 50,
      image: "assets/games/anime-pixel-strike.jpg",
      imageFit: "contain",
      badgeStyle: "active",
      note: ""
    },
    {
      title: "Limitless area",
      role: "Marketing Director",
      status: "Active",
      statusLabel: "Week 1",
      metricLabel: "First Week",
      metricValue: "50 CCs",
      ccCount: 0,
      sortWeight: 87,
      image: "assets/games/limitless-area.jpg",
      badgeStyle: "active",
      note: ""
    },
    {
      title: "Tokyo High",
      role: "Marketing Director",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "220 CCs",
      ccCount: 0,
      sortWeight: 86,
      image: "assets/games/tokyo-high.jpg",
      badgeStyle: "active",
      note: "Tokyo High is a high school infested with ghouls, CCG investigators, and ordinary students caught in the middle.\nWield powerful Kagunes or Quinques and hide your identity as a ghoul from the world.\n\nUnder the school lies an illegal underground arena run by ghouls, where bloodshed is just another form of entertainment.\nIn Tokyo High, You are either the hunter or the Hunted."
    },
    {
      title: "Anime Pixel Defense",
      role: "CCM",
      status: "Active",
      statusLabel: "Peak CCU",
      metricLabel: "Peak CCU",
      metricValue: "30K CCU",
      ccCount: 0,
      sortWeight: 103,
      image: "assets/games/anime-pixel-defense-v2.jpg",
      badgeStyle: "peak",
      note: "High-velocity launch and update cycle hitting 30K peak concurrent players as Content Creator Manager."
    },
    {
      title: "Bounty",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "273 CCs",
      ccCount: 273,
      sortWeight: 98,
      image: "assets/games/bounty.jpg",
      badgeStyle: "active",
      note: "Leading a creator roster of 273 content creators with coordinated showcase drops and launch coverage."
    },
    {
      title: "Clover Legends",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "194 CCs",
      ccCount: 194,
      sortWeight: 84,
      image: "assets/games/clover-legends.jpg",
      badgeStyle: "active",
      note: "Scaling and managing 194 active Roblox creators across trailers, sneaks, and release waves."
    },
    {
      title: "SpiritVerse",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "120 CCs",
      ccCount: 120,
      sortWeight: 83,
      image: "assets/games/spiritverse.jpg",
      badgeStyle: "active",
      note: "Managing a 120-creator roster focused on consistent video momentum and update visibility."
    },
    {
      title: "Keimusho",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "104 CCs",
      ccCount: 104,
      sortWeight: 88,
      image: "assets/games/keimusho.jpg",
      badgeStyle: "active",
      note: "Coordinating 104 creators to build awareness and sustain community hype across major updates."
    },
    {
      title: "Dodge",
      role: "Marketer",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "103 CCs",
      ccCount: 103,
      sortWeight: 83,
      image: "assets/games/dodge.jpg",
      badgeStyle: "active",
      note: "Serving as Marketer managing 103 content creators, campaign pacing, and promotional rollout."
    },
    {
      title: "Curseborn",
      role: "Marketing Director",
      status: "Active",
      statusLabel: "Week 1",
      metricLabel: "First Week",
      metricValue: "70 CCs",
      ccCount: 70,
      sortWeight: 86,
      image: "assets/games/curseborn-v2.jpg",
      badgeStyle: "active",
      note: "Serving as Marketing Director — recruited and onboarded 70 content creators within the very first week."
    },
    {
      title: "Anime Conquest",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "74 CCs",
      ccCount: 74,
      sortWeight: 82,
      image: "assets/games/anime-conquest.jpg",
      badgeStyle: "active",
      note: "Managing 74 content creators covering anime action gameplay, codes, and feature reveals."
    },
    {
      title: "Blade Bound",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "58 CCs",
      ccCount: 58,
      sortWeight: 80,
      image: "assets/games/blade-bound.jpg",
      badgeStyle: "active",
      note: "Directing 58 content creators on combat showcases, update hype, and short-form video hooks."
    },
    {
      title: "Fruit Piece",
      role: "CCM",
      status: "Active",
      statusLabel: "Week 1",
      metricLabel: "First Week",
      metricValue: "60 CCs",
      ccCount: 60,
      sortWeight: 78,
      image: "assets/games/fruit-piece-v2.jpg",
      imageFit: "contain",
      badgeStyle: "active",
      note: "Rapidly recruited and managed 60 content creators within the very first week of campaign outreach."
    },
    {
      title: "Whack a Pet",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "54 CCs",
      ccCount: 54,
      sortWeight: 76,
      image: "assets/games/whack-a-pet.jpg",
      badgeStyle: "active",
      note: "Managing 54 creators tailored to simulator/pet-genre audiences and high-retention clips."
    },
    {
      title: "Deadfall",
      role: "CCM",
      status: "Active",
      statusLabel: "Active",
      metricLabel: "Managing",
      metricValue: "45 CCs",
      ccCount: 45,
      sortWeight: 74,
      image: "assets/games/deadfall.jpg",
      badgeStyle: "active",
      note: "Managing 45 creators producing gameplay tension clips, survival runs, and launch pushes."
    },
    {
      title: "Anime Legends",
      role: "CCM",
      status: "Active",
      statusLabel: "Peak CCU",
      metricLabel: "Peak CCU",
      metricValue: "15K CCU",
      ccCount: 0,
      sortWeight: 73,
      image: "assets/games/anime-legends.jpg",
      badgeStyle: "peak",
      note: "Content Creator Management supporting a launch campaign reaching 5,000 concurrent players."
    },

    // --- RETIRED / PAST CCM (6) ---
    {
      title: "Grimoire Era",
      role: "CCM",
      status: "Retired",
      statusLabel: "Retired",
      metricLabel: "Managed",
      metricValue: "174 CCs",
      ccCount: 174,
      sortWeight: 68,
      image: "assets/games/grimoire-era.jpg",
      badgeStyle: "retired",
      note: "Previously managed a team of 174 content creators driving sustained coverage for Grimoire Era."
    },
    {
      title: "Anime Mania",
      role: "CCM",
      status: "Retired",
      statusLabel: "Retired",
      metricLabel: "Managed",
      metricValue: "156 CCs",
      ccCount: 156,
      sortWeight: 66,
      image: "assets/games/anime-mania.jpg",
      badgeStyle: "retired",
      note: "Previously managed 156 content creators coordinating update coverage and community engagement."
    },
    {
      title: "Clover Origins",
      role: "CCM",
      status: "Retired",
      statusLabel: "Retired",
      metricLabel: "Managed",
      metricValue: "132 CCs",
      ccCount: 132,
      sortWeight: 64,
      image: "assets/games/clover-origins.jpg",
      badgeStyle: "retired",
      note: "Previously managed 132 content creators supporting anime RPG launches and patch milestones."
    },
    {
      title: "Anime vs Anime",
      role: "CCM",
      status: "Retired",
      statusLabel: "Retired",
      metricLabel: "Managed",
      metricValue: "104 CCs",
      ccCount: 104,
      sortWeight: 62,
      image: "assets/games/anime-vs-anime.jpg",
      badgeStyle: "retired",
      note: "Previously managed 104 content creators across crossover battle showcases and shorts."
    },
    {
      title: "Anime Summoner",
      role: "CCM",
      status: "Retired",
      statusLabel: "Past",
      metricLabel: "Managed",
      metricValue: "84 CCs",
      ccCount: 84,
      sortWeight: 60,
      image: "assets/games/anime-summoner.jpg",
      badgeStyle: "retired",
      note: "Managed 84 content creators covering summoning mechanics, tier lists, and major drops."
    },
    {
      title: "Animon Odyssey",
      role: "CCM",
      status: "Retired",
      statusLabel: "Past",
      metricLabel: "Managed",
      metricValue: "76 CCs",
      ccCount: 76,
      sortWeight: 58,
      image: "assets/games/animon-odyssey.jpg",
      badgeStyle: "retired",
      note: "Managed 76 content creators focused on early growth and creature-collector video series."
    },

    // --- CONTENT CREATOR COORDINATOR / CCC (9) ---
    {
      title: "Anime Requiem",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 49,
      image: "assets/games/anime-requiem.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator supporting creator recruitment, briefs, and update coverage for Anime Requiem."
    },
    {
      title: "Meme Rush",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 48,
      image: "assets/games/meme-rush.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator supporting creator onboarding, briefs, and update announcements."
    },
    {
      title: "Aniforce",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 46,
      image: "assets/games/aniforce.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator aligning creator content calendars with patch releases."
    },
    {
      title: "Build a Blue Lock Squad",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 44,
      image: "assets/games/build-a-blue-lock-squad.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator facilitating creator campaigns and community reach."
    },
    {
      title: "Uma Tower Defense",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 42,
      image: "assets/games/uma-tower-defense.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator guiding tower-defense creator showcases and updates."
    },
    {
      title: "Legends of Anime",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 40,
      image: "assets/games/legends-of-anime.jpg",
      imageFit: "contain",
      badgeStyle: "active",
      note: "Content Creator Coordinator supporting launch momentum and creator communications."
    },
    {
      title: "Anime Chronicles",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 38,
      image: "assets/games/anime-chronicles.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator organizing creator access, sneak peeks, and release coverage."
    },
    {
      title: "Anime CardVerse",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 36,
      image: "assets/games/anime-cardverse.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator supporting creator partnerships and drop-day visibility."
    },
    {
      title: "Anime Frontlines",
      role: "CCC",
      status: "Active",
      statusLabel: "CCC",
      metricLabel: "Position",
      metricValue: "Coordinator",
      ccCount: 0,
      sortWeight: 34,
      image: "assets/games/anime-frontlines.jpg",
      badgeStyle: "active",
      note: "Content Creator Coordinator helping scale creator participation around game milestones."
    },
  ],
  services: [
    {
      num: "01",
      title: "Find the right creators",
      desc: "Recruit Roblox creators who already perform in your game's exact genre — from anime defense and fighters to simulators and viral meme releases."
    },
    {
      num: "02",
      title: "Coordinate update coverage",
      desc: "Share patch notes, sneaks, codes, and release windows ahead of time so your entire creator roster drops high-energy videos right on launch."
    },
    {
      num: "03",
      title: "Run promotions & events",
      desc: "Plan launch campaigns, agency-backed promotional waves, and creator-driven community events that convert hype directly into concurrent players."
    },
    {
      num: "04",
      title: "Manage the creator team",
      desc: "Scale and oversee active rosters from 45 to 270+ creators — tracking video activity, reviewing content quality, and maintaining reliable turnaround."
    },
  ],
  contactPills: [
    "Open for partnerships",
    "Creator recruitment",
    "Launch campaigns",
    "Agency collaborations",
  ],
};

// =========================================================================
// Toast & Copy Handle
// =========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("tpl-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function openDiscordDM() {
  const url = PORTFOLIO_CONFIG.discordUrl;
  const handle = PORTFOLIO_CONFIG.handle;
  window.open(url, "_blank", "noopener,noreferrer");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(handle).catch(() => {});
  }
  showToast("Opening Discord DM with " + handle + "...");
}

function copyContactHandle() {
  openDiscordDM();
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  showToast("Copied Discord: " + text);
}

// =========================================================================
// INTERACTIVE PURPLE & BLACK HERO BANNER + ROUND PARTICLE PHYSICS ENGINE
// - Composes recolored cyber-graffiti character + wireframe spec strip
//   + monumental double-outlined "INFLOW" block typography on offscreen canvas
// - Cursor moving over the banner turns the surrounding small radius into
//   hundreds/thousands of round physics particles sampled from real pixels,
//   with radial repulsion, velocity wake, swirl turbulence, damping & spring
//   snap-back! Clicking triggers a radial particle shockwave burst.
// =========================================================================
(function initHeroParticleBanner() {
  const canvas = document.getElementById("hero-particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });

  // Offscreen static poster layer (drawn once per resize / asset load)
  const posterCanvas = document.createElement("canvas");
  const pCtx = posterCanvas.getContext("2d", { willReadFrequently: true });

  const charImg = new Image();
  charImg.src = "assets/brand/inflow-hero-action-v1.jpg";
  let charReady = false;

  let vw = 0, vh = 0, dpr = 1;
  let particles = []; // Sparse grid of sampleable hero points
  let activeCount = 0;

  // Physics pointer state
  const pointer = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    radius: 108,
  };

  function composePoster() {
    if (!vw || !vh) return;
    posterCanvas.width = vw;
    posterCanvas.height = vh;

    // Seamless pure obsidian black canvas (matches hero poster edges 1:1!)
    pCtx.fillStyle = "#030105";
    pCtx.fillRect(0, 0, vw, vh);

    if (charReady) {
      // Fit cleanly uncropped (contain) so the entire bike, horns, sparks & INFLOW letters stay razor-sharp!
      const imgRatio = charImg.width / charImg.height;
      const viewRatio = vw / vh;
      let drawW, drawH;
      if (viewRatio > imgRatio) {
        drawH = vh;
        drawW = drawH * imgRatio;
      } else {
        drawW = vw;
        drawH = drawW / imgRatio;
      }
      const dx = (vw - drawW) / 2;
      const dy = (vh - drawH) / 2;
      pCtx.drawImage(charImg, dx, dy, drawW, drawH);
    }

    // Sample pixels into dense round particle pool!
    buildParticlePool();
  }

  function buildParticlePool() {
    const imgData = pCtx.getImageData(0, 0, vw, vh).data;
    // Dense grid: ~5-6px step on desktop yields thousands of crisp small round dots!
    const step = vw > 1100 ? 6 : vw > 700 ? 6 : 7;
    const pool = [];
    for (let y = step >> 1; y < vh; y += step) {
      for (let x = step >> 1; x < vw; x += step) {
        const i = (y * vw + x) * 4;
        const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
        const lum = r * 0.299 + g * 0.587 + b * 0.114;
        // Skip near-pure-black empty void pixels so particle bursts are vivid purple/lilac/white!
        if (lum < 22 && b < 32) continue;
        pool.push({
          hx: x,
          hy: y,
          x: x,
          y: y,
          vx: 0,
          vy: 0,
          r: (step * 0.44) + (lum > 180 ? 0.55 : 0.12),
          color: `rgb(${r},${g},${b})`,
          active: false,
          seed: Math.random() * Math.PI * 2,
        });
      }
    }
    particles = pool;
    activeCount = 0;
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    vw = Math.max(320, Math.round(rect.width));
    vh = Math.max(420, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + "px";
    canvas.style.height = vh + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pointer.radius = vw < 680 ? 78 : 108;
    composePoster();
  }

  function triggerShockwave(cx, cy, radius = 210, power = 18) {
    const r2 = radius * radius;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.hx - cx;
      const dy = p.hy - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 < r2) {
        const d = Math.sqrt(d2) || 1;
        const f = (1 - d / radius) * power * (0.75 + Math.random() * 0.7);
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.55;
        p.vx += Math.cos(angle) * f;
        p.vy += Math.sin(angle) * f;
        if (!p.active) { p.active = true; activeCount++; }
      }
    }
  }

  // Pointer & Touch events + demand-driven rAF (0% CPU when idle or off-screen!)
  const hero = canvas.parentElement;
  let lastMoveX = null, lastMoveY = null;
  let rafId = null;
  let heroInView = true;

  function drawStaticPoster() {
    if (!vw || !vh) return;
    ctx.drawImage(posterCanvas, 0, 0);
  }

  function requestTick() {
    if (!rafId && heroInView) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function onMove(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const nx = clientX - rect.left;
    const ny = clientY - rect.top;
    if (lastMoveX !== null) {
      pointer.vx = (nx - lastMoveX) * 0.48;
      pointer.vy = (ny - lastMoveY) * 0.48;
    }
    lastMoveX = nx;
    lastMoveY = ny;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;
    requestTick();
  }

  hero.addEventListener("pointermove", (e) => {
    onMove(e.clientX, e.clientY);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
    lastMoveX = lastMoveY = null;
    if (activeCount > 0) requestTick();
    else drawStaticPoster();
  });
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    const rect = canvas.getBoundingClientRect();
    triggerShockwave(e.clientX - rect.left, e.clientY - rect.top, pointer.radius * 2.1, 20);
    requestTick();
  });

  // Pause hero canvas completely when scrolled out of view
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      heroInView = entries[0].isIntersecting;
      if (!heroInView && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (heroInView && (pointer.active || activeCount > 0)) {
        requestTick();
      }
    }, { threshold: 0 }).observe(hero);
  }

  // Demand-driven animation loop — stops automatically when settled & unhovered!
  let time = 0;
  function tick() {
    rafId = null;
    time += 0.04;
    ctx.drawImage(posterCanvas, 0, 0);

    const R = pointer.radius;
    const R2 = R * R;

    if (pointer.active) {
      const holeGrad = ctx.createRadialGradient(pointer.x, pointer.y, R * 0.25, pointer.x, pointer.y, R * 1.04);
      holeGrad.addColorStop(0, "rgba(3, 1, 5, 0.96)");
      holeGrad.addColorStop(0.72, "rgba(3, 1, 5, 0.74)");
      holeGrad.addColorStop(1, "rgba(3, 1, 5, 0)");
      ctx.fillStyle = holeGrad;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, R * 1.04, 0, Math.PI * 2);
      ctx.fill();
    }

    const speedBoost = Math.min(2.2, 1 + Math.hypot(pointer.vx, pointer.vy) * 0.06);
    const hasActive = pointer.active || activeCount > 0;

    if (hasActive) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            if (!p.active) { p.active = true; activeCount++; }
            const d = Math.sqrt(d2) || 1;
            const norm = 1 - d / R;
            const push = norm * norm * 6.8 * speedBoost;
            const invD = 1 / d;
            const swirl = Math.sin(time + p.seed) * 0.9 * norm;
            p.vx += (dx * invD * push) - (dy * invD * swirl) + pointer.vx * norm * 0.26;
            p.vy += (dy * invD * push) + (dx * invD * swirl) + pointer.vy * norm * 0.26;
          }
        }

        if (!p.active) continue;

        const hx = p.hx - p.x;
        const hy = p.hy - p.y;
        p.vx += hx * 0.075;
        p.vy += hy * 0.075;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.hypot(hx, hy);
        const radius = p.r * (1 + Math.min(0.65, disp * 0.012));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (!pointer.active || ((p.x - pointer.x) ** 2 + (p.y - pointer.y) ** 2) > R2) {
          if (disp < 0.35 && Math.abs(p.vx) < 0.08 && Math.abs(p.vy) < 0.08) {
            p.x = p.hx;
            p.y = p.hy;
            p.vx = 0;
            p.vy = 0;
            p.active = false;
            activeCount--;
          }
        }
      }
    }

    pointer.vx *= 0.72;
    pointer.vy *= 0.72;

    if (pointer.active) {
      ctx.save();
      ctx.strokeStyle = "rgba(207, 125, 255, 0.38)";
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Only schedule next frame while actively hovering or particles are still moving home!
    if ((pointer.active || activeCount > 0) && heroInView) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // Wait for custom webfont & character image so canvas samples crisp typography!
  charImg.onload = () => { charReady = true; composePoster(); drawStaticPoster(); };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { composePoster(); drawStaticPoster(); });
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); drawStaticPoster(); }, 120);
  });

  resize();
  drawStaticPoster();
})();

// =========================================================================
// Render Portfolio Sections
// =========================================================================
(function initPortfolio() {
  const d = PORTFOLIO_CONFIG;

  const heroBioEl = document.getElementById("hero-bio");
  if (heroBioEl) heroBioEl.textContent = d.bio;
  const stampEl = document.getElementById("stamp-handle");
  if (stampEl) stampEl.textContent = d.handle;
  const ctaEl = document.getElementById("contact-cta");
  if (ctaEl) ctaEl.textContent = "DM on Discord (" + d.handle + ")";

  const DEFAULT_LEDGER_ITEMS = [
    { key: "total", label: "Total Creators Managed", value: "" },
    { key: "active", label: "Current Active Rosters", value: "" },
    { key: "past", label: "Past / Retired Titles", value: "" },
    { key: "biggest", label: "Biggest Single Roster", value: "" },
  ];

  function normalizeLedger(ledger) {
    const src = Array.isArray(ledger) ? ledger : [];
    return DEFAULT_LEDGER_ITEMS.map((def, i) => {
      const match = src.find((item) => item?.key === def.key) || src[i] || {};
      return {
        key: def.key,
        label: String(match?.label || def.label).trim() || def.label,
        value: String(match?.value ?? "").trim(),
      };
    });
  }

  function computeLedgerAuto(games) {
    const list = Array.isArray(games) ? games : [];
    const activeCCs = list
      .filter((g) => g.status === "Active")
      .reduce((sum, g) => sum + (Number(g.ccCount) || 0), 0);
    const pastCCs = list
      .filter((g) => g.status === "Retired")
      .reduce((sum, g) => sum + (Number(g.ccCount) || 0), 0);
    const biggestCC = list.reduce((max, g) => Math.max(max, Number(g.ccCount) || 0), 0);
    return {
      total: (activeCCs + pastCCs).toLocaleString() + "+",
      active: activeCCs.toLocaleString(),
      past: pastCCs.toLocaleString(),
      biggest: `${biggestCC.toLocaleString()} CCs`,
    };
  }

  function getRoleRank(role) {
    const key = String(role || "").trim().toLowerCase();
    if (key === "ccc") return 0;
    if (key === "ccm") return 1;
    if (key === "marketer") return 2;
    if (key === "marketing director") return 3;
    return 4;
  }

  function sortGamesByRole(games) {
    return [...(Array.isArray(games) ? games : [])].sort((a, b) => {
      const rDiff = getRoleRank(a?.role) - getRoleRank(b?.role);
      if (rDiff !== 0) return rDiff;
      const sA = a?.status === "Retired" ? 1 : 0;
      const sB = b?.status === "Retired" ? 1 : 0;
      if (sA !== sB) return sA - sB;
      const wDiff = (Number(b?.sortWeight) || 0) - (Number(a?.sortWeight) || 0);
      if (wDiff !== 0) return wDiff;
      const cDiff = (Number(b?.ccCount) || 0) - (Number(a?.ccCount) || 0);
      if (cDiff !== 0) return cDiff;
      return String(a?.title || "").localeCompare(String(b?.title || ""));
    });
  }

  d.games = sortGamesByRole(d.games);
  d.ledger = normalizeLedger(d.ledger);

  const renderMarquee = (totalCreatorsDisplay) => {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const gamesCount = d.stats[0]?.value || String(d.games.length);
    const discordCount = d.stats[1]?.value || "";
    const visitsCount = d.stats[2]?.value || "";
    const peakCcu = d.stats[3]?.value || "";
    const items = [
      "Frontpage Marketer",
      "CCM / CCC For Hire",
      `${gamesCount} Roblox Titles`,
      `${discordCount} Discord Members`,
      `${visitsCount} Combined Visits`,
      `${peakCcu} Peak CCU`,
      `${totalCreatorsDisplay} Creators Managed`,
      "Flowstate Marketing",
      "Escadia Marketing",
      `Discord: ${d.handle}`,
    ];
    const tickerHtml = items
      .map((item) => `<span class="mq-item">${item}</span><span class="mq-sep" aria-hidden="true">✦</span>`)
      .join("");
    track.innerHTML = tickerHtml.repeat(4);
  };

  const renderStatsAndLedger = () => {
    document.getElementById("stats-grid").innerHTML = d.stats.map(s => `
      <div class="b-box stat-card ${s.highlight ? "highlight" : ""}">
        <div class="stat-val">${s.value}</div>
        <div class="stat-lbl mono">${s.label}</div>
      </div>
    `).join("");

    const autoVals = computeLedgerAuto(d.games);
    function getRoleRank(role) {
    const key = String(role || "").trim().toLowerCase();
    if (key === "ccc") return 0;
    if (key === "ccm") return 1;
    if (key === "marketer") return 2;
    if (key === "marketing director") return 3;
    return 4;
  }

  function sortGamesByRole(games) {
    return [...(Array.isArray(games) ? games : [])].sort((a, b) => {
      const rDiff = getRoleRank(a?.role) - getRoleRank(b?.role);
      if (rDiff !== 0) return rDiff;
      const sA = a?.status === "Retired" ? 1 : 0;
      const sB = b?.status === "Retired" ? 1 : 0;
      if (sA !== sB) return sA - sB;
      const wDiff = (Number(b?.sortWeight) || 0) - (Number(a?.sortWeight) || 0);
      if (wDiff !== 0) return wDiff;
      const cDiff = (Number(b?.ccCount) || 0) - (Number(a?.ccCount) || 0);
      if (cDiff !== 0) return cDiff;
      return String(a?.title || "").localeCompare(String(b?.title || ""));
    });
  }

  d.games = sortGamesByRole(d.games);
  d.ledger = normalizeLedger(d.ledger);
    const ledgerByKey = Object.fromEntries(d.ledger.map((item) => [item.key, item]));
    const resolved = {
      total: ledgerByKey.total.value || autoVals.total,
      active: ledgerByKey.active.value || autoVals.active,
      past: ledgerByKey.past.value || autoVals.past,
      biggest: ledgerByKey.biggest.value || autoVals.biggest,
    };

    const ledgerEl = document.getElementById("creator-ledger");
    if (ledgerEl) {
      ledgerEl.innerHTML = d.ledger.map((item, idx) => `
        ${idx > 0 ? `<div class="ledger-sep" aria-hidden="true"></div>` : ""}
        <div class="ledger-item">
          <span class="ledger-label mono" id="ledger-lbl-${item.key}">${item.label}</span>
          <strong class="ledger-val syne" id="ledger-${item.key}">${resolved[item.key]}</strong>
        </div>
      `).join("");
    }

    const gamesStat = d.stats[0]?.value;
    if (gamesStat) {
      const exploreLabel = document.getElementById("explore-games-label");
      if (exploreLabel) exploreLabel.textContent = `Explore ${gamesStat} Games`;
      const kicker = document.querySelector(".work-fullscreen .sec-kicker");
      if (kicker) kicker.textContent = `SELECTED ROSTER // ${gamesStat} TITLES`;
      const bioEl = document.getElementById("hero-bio");
      if (bioEl) bioEl.textContent = d.bio.replace(/\d+\s+Roblox titles/i, `${gamesStat} Roblox titles`);
    }

    renderMarquee(resolved.total);
  };

  renderStatsAndLedger();

  // Filters & Games
  const filterDefs = [
    { key: "All", label: "All" },
    { key: "CCM", label: "CCM Active" },
    { key: "Marketer", label: "Marketing" },
    { key: "CCC", label: "CCC" },
    { key: "Retired", label: "Retired / Past" },
  ];

  let activeFilter = "All";
  let searchQuery = "";
  let sortMode = "featured";

  function filterMatch(game, key) {
    if (key === "All") return true;
    if (key === "CCM") return game.role === "CCM" && game.status === "Active";
    if (key === "Marketer") return game.role === "Marketer" || game.role === "Marketing Director";
    if (key === "CCC") return game.role === "CCC";
    if (key === "Retired") return game.status === "Retired";
    return true;
  }

  function renderFilters() {
    document.getElementById("filter-bar").innerHTML = filterDefs.map(f => {
      const count = d.games.filter(g => filterMatch(g, f.key)).length;
      return `<button type="button" role="tab" aria-selected="${f.key === activeFilter}" class="filter-btn ${f.key === activeFilter ? "active" : ""}" data-filter="${f.key}">${f.label} (${count})</button>`;
    }).join("");
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderGames();
      });
    });
  }

  function getFilteredGames() {
    const q = searchQuery.trim().toLowerCase();
    const list = d.games.filter(g => {
      if (!filterMatch(g, activeFilter)) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.role.toLowerCase().includes(q) ||
        g.statusLabel.toLowerCase().includes(q) ||
        g.metricValue.toLowerCase().includes(q)
      );
    });
    if (sortMode === "cc-desc") {
      return [...list].sort((a, b) => (b.ccCount - a.ccCount) || (b.sortWeight - a.sortWeight));
    }
    if (sortMode === "az") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return sortGamesByRole(list);
  }

  function renderGames() {
    const list = getFilteredGames();
    const grid = document.getElementById("projects-grid");
    const empty = document.getElementById("empty-state");
    document.getElementById("results-count").textContent = `Showing ${list.length} of ${d.games.length}`;

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    grid.innerHTML = list.map((g) => {
      const idx = d.games.indexOf(g);
      const badgeCls = g.badgeStyle === "retired" ? "retired" : g.badgeStyle === "peak" ? "peak" : "";
      const valCls = (g.badgeStyle === "peak" || g.ccCount >= 100) ? "green" : "";
      return `
        <button type="button" class="b-box proj-card" data-game-idx="${idx}" aria-label="View details for ${g.title}">
          <div class="proj-art" style="${g.imageFit === 'contain' ? 'background:#3d2f4d;padding:12px;' : ''}">
            <img src="${g.image}" alt="${g.title}" loading="lazy" style="${g.imageFit === 'contain' ? 'object-fit:contain;object-position:center;' : ''}" />
            <span class="proj-badge pixel-font ${badgeCls}">${g.statusLabel}</span>
            <span class="proj-role mono">${g.role}</span>
          </div>
          <div class="proj-body">
            <h3 class="proj-title">${g.title}</h3>
            <div class="proj-metrics mono">
              <span class="proj-metric-lbl">${g.metricLabel}</span>
              <span class="proj-metric-val ${valCls}">${g.metricValue}</span>
            </div>
          </div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".proj-card").forEach(card => {
      card.addEventListener("click", () => openModal(Number(card.dataset.gameIdx)));
    });
  }

  document.querySelectorAll("[data-jump-filter]").forEach(el => {
    el.addEventListener("click", () => {
      activeFilter = el.dataset.jumpFilter;
      renderFilters();
      renderGames();
    });
  });

  document.getElementById("game-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGames();
  });
  document.getElementById("game-sort").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderGames();
  });
  document.getElementById("reset-filters").addEventListener("click", () => {
    activeFilter = "All";
    searchQuery = "";
    sortMode = "featured";
    document.getElementById("game-search").value = "";
    document.getElementById("game-sort").value = "featured";
    renderFilters();
    renderGames();
  });

  renderFilters();
  renderGames();

  // Expose live state updater so the secret admin dashboard refreshes the public page instantly
  const DEFAULT_GAMES = JSON.parse(JSON.stringify(d.games));
  const DEFAULT_STATS = JSON.parse(JSON.stringify(d.stats));
  const DEFAULT_LEDGER = JSON.parse(JSON.stringify(d.ledger));

  function applyLivePortfolio(data) {
    if (Array.isArray(data?.games) && data.games.length > 0) {
      d.games = sortGamesByRole(data.games);
    }
    if (Array.isArray(data?.stats) && data.stats.length === 4) {
      d.stats = data.stats;
    }
    if (Array.isArray(data?.ledger) && data.ledger.length === 4) {
      d.ledger = normalizeLedger(data.ledger);
    }
    renderStatsAndLedger();
    renderFilters();
    renderGames();
  }

  window.INFLOW_PORTFOLIO = {
    getData: () => ({
      games: sortGamesByRole(JSON.parse(JSON.stringify(d.games))),
      stats: JSON.parse(JSON.stringify(d.stats)),
      ledger: JSON.parse(JSON.stringify(d.ledger)),
    }),
    getDefaults: () => ({
      games: sortGamesByRole(JSON.parse(JSON.stringify(DEFAULT_GAMES))),
      stats: JSON.parse(JSON.stringify(DEFAULT_STATS)),
      ledger: JSON.parse(JSON.stringify(DEFAULT_LEDGER)),
    }),
    computeLedgerAuto,
    sortGamesByRole,
    applyLive: applyLivePortfolio,
    showToast,
  };

  // Silently hydrate latest published games/stats from Vercel Blob (falls back to bundled defaults)
  if (location.protocol === "http:" || location.protocol === "https:") {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.custom) {
          applyLivePortfolio(data);
        }
      })
      .catch(() => {});
  }

  // OWNED AGENCIES (Flowstate Marketing + Escadia Marketing)
  document.getElementById("owned-agency-grid").innerHTML = d.ownedAgencies.map(a => `
    <article class="owned-card">
      <div class="owned-card-art ${a.contain ? "contain" : ""}">
        <img src="${a.image}" alt="${a.name}" loading="lazy" />
      </div>
      <div class="owned-card-body">
        <span class="owned-badge pixel-font">${a.badge}</span>
        <h3 class="owned-name">${a.name}</h3>
        <p class="owned-role">${a.desc}</p>
      </div>
    </article>
  `).join("");

  // WORK-FOR AGENCIES (EXACT 1-5 ORDER — hover-only highlight)
  document.getElementById("agency-grid").innerHTML = d.agencies.map((a) => `
      <div class="agency-card" tabindex="0" aria-label="${a.num} ${a.name}">
        <div class="agency-card-img ${a.contain ? "contain" : ""} ${a.spin3d ? "spin-stage" : ""}">
          <img src="${a.image}" alt="${a.name}" loading="lazy" class="${a.spin3d ? "motion-spin-star" : ""}" />
          <span class="agency-num pixel-font">${a.num}</span>
        </div>
        <div class="agency-card-meta mono">
          <span>${a.name}</span>
          <small>${a.role}</small>
        </div>
      </div>
    `).join("");

  // Services 2x2
  document.getElementById("services-grid").innerHTML = d.services.map(s => `
    <div class="b-box srv-card">
      <div class="srv-num pixel-font">${s.num}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `).join("");

  // Contact pills
  document.getElementById("contact-pills").innerHTML = d.contactPills
    .map(p => `<span class="contact-pill">${p}</span>`)
    .join("");

  // Modal quick-view
  const modal = document.getElementById("game-modal");
  function openModal(idx) {
    const g = d.games[idx];
    if (!g) return;
    const modalImg = document.getElementById("modal-img");
    modalImg.src = g.image;
    modalImg.alt = g.title;
    modalImg.style.objectFit = g.imageFit === "contain" ? "contain" : "cover";
    modalImg.style.objectPosition = g.imageFit === "contain" ? "center" : "center top";
    modalImg.parentElement.style.background = g.imageFit === "contain" ? "#3d2f4d" : "#140D1B";
    modalImg.parentElement.style.padding = g.imageFit === "contain" ? "18px" : "0";
    const statusEl = document.getElementById("modal-status");
    statusEl.textContent = g.statusLabel;
    statusEl.className = "proj-badge pixel-font " + (g.badgeStyle === "retired" ? "retired" : g.badgeStyle === "peak" ? "peak" : "");
    document.getElementById("modal-role").textContent = g.role;
    document.getElementById("modal-index").textContent = `TITLE // ${String(idx + 1).padStart(2, "0")}`;
    document.getElementById("modal-title").textContent = g.title;
    document.getElementById("modal-metrics").innerHTML = `
      <div class="modal-metric-box">
        <span>Role</span>
        <strong>${g.role}</strong>
      </div>
      <div class="modal-metric-box">
        <span>${g.metricLabel}</span>
        <strong>${g.metricValue}</strong>
      </div>
    `;
    document.getElementById("modal-note").textContent = g.note;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-close-secondary").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();
