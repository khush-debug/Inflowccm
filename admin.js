/**
 * =========================================================================
 * INFLOW CCM — Secret Admin Dashboard (triggered by footer logo button)
 * - Password-gated via /api/auth (HMAC-SHA256 Bearer token in sessionStorage)
 * - Live edits, photo uploads (auto-compressed WebP/JPEG), reordering, delete
 * - Publishes globally via /api/upload + /api/save backed by Vercel Blob
 * =========================================================================
 */

(function initSecretAdmin() {
  const SESSION_KEY = "inflow_admin_token_v1";
  const SESSION_EXP_KEY = "inflow_admin_exp_v1";

  const trigger = document.getElementById("secret-admin-trigger");
  if (!trigger) return;

  let overlay = null;
  let token = null;
  let workingGames = [];
  let workingStats = [];
  let workingLedger = [];
  let selectedIdx = 0;
  let searchFilter = "";
  let pendingFile = null; // { dataUrl, contentType, filename }
  let isBusy = false;

  function loadStoredToken() {
    try {
      const t = sessionStorage.getItem(SESSION_KEY);
      const exp = Number(sessionStorage.getItem(SESSION_EXP_KEY) || 0);
      if (t && Date.now() < exp) return t;
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_EXP_KEY);
    } catch {}
    return null;
  }

  function saveStoredToken(t, exp) {
    token = t;
    try {
      sessionStorage.setItem(SESSION_KEY, t);
      sessionStorage.setItem(SESSION_EXP_KEY, String(exp));
    } catch {}
  }

  function clearStoredToken() {
    token = null;
    try {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_EXP_KEY);
    } catch {}
  }

  function toast(msg) {
    if (window.INFLOW_PORTFOLIO?.showToast) {
      window.INFLOW_PORTFOLIO.showToast(msg);
    }
  }

  function escapeAttr(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Compress uploaded photo client-side so mobile photos stay sharp (<450KB) & fast
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) {
        return reject(new Error("Please select a valid image file (JPG, PNG, WebP, GIF)."));
      }
      if (file.type === "image/gif" && file.size <= 3.2 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => resolve({
          dataUrl: reader.result,
          contentType: "image/gif",
          filename: file.name.replace(/\.[^.]+$/, ""),
        });
        reader.onerror = () => reject(new Error("Could not read GIF file."));
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 820;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);

          // Try WebP first for crisp tiny uploads, fallback to JPEG
          let dataUrl = canvas.toDataURL("image/webp", 0.88);
          let contentType = "image/webp";
          if (!dataUrl.startsWith("data:image/webp")) {
            dataUrl = canvas.toDataURL("image/jpeg", 0.88);
            contentType = "image/jpeg";
          }
          resolve({
            dataUrl,
            contentType,
            filename: file.name.replace(/\.[^.]+$/, "") || "game",
          });
        };
        img.onerror = () => reject(new Error("Could not decode image."));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsDataURL(file);
    });
  }

  function openModal() {
    token = loadStoredToken();
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "inflow-admin-overlay";
      overlay.className = "adm-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });
      document.body.appendChild(overlay);
      document.addEventListener("keydown", onEsc);
    }
    overlay.hidden = false;
    document.body.style.overflow = "hidden";

    if (token) {
      initWorkspaceFromLive();
      renderDashboard();
    } else {
      renderLogin();
    }
  }

  function closeModal() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = "";
    pendingFile = null;
  }

  function onEsc(e) {
    if (e.key === "Escape" && overlay && !overlay.hidden) {
      closeModal();
    }
  }

  function getAutoLedger() {
    if (window.INFLOW_PORTFOLIO?.computeLedgerAuto) {
      return window.INFLOW_PORTFOLIO.computeLedgerAuto(workingGames);
    }
    const activeCCs = workingGames
      .filter((g) => g.status === "Active")
      .reduce((sum, g) => sum + (Number(g.ccCount) || 0), 0);
    const pastCCs = workingGames
      .filter((g) => g.status === "Retired")
      .reduce((sum, g) => sum + (Number(g.ccCount) || 0), 0);
    const biggestCC = workingGames.reduce((max, g) => Math.max(max, Number(g.ccCount) || 0), 0);
    return {
      total: (activeCCs + pastCCs).toLocaleString() + "+",
      active: activeCCs.toLocaleString(),
      past: pastCCs.toLocaleString(),
      biggest: `${biggestCC.toLocaleString()} CCs`,
    };
  }

  function refreshLedgerPlaceholders() {
    const autoLedger = getAutoLedger();
    overlay?.querySelectorAll("[data-ledger-idx]").forEach((inp) => {
      const idx = Number(inp.dataset.ledgerIdx);
      const item = workingLedger[idx];
      if (!item) return;
      const autoVal = autoLedger[item.key] || "";
      inp.placeholder = `Auto: ${autoVal}`;
      inp.title = `Leave blank to auto-calculate (${autoVal}), or enter a custom value`;
    });
  }

  function getRoleRank(role) {
    const key = String(role || "").trim().toLowerCase();
    if (key === "ccc") return 0;
    if (key === "ccm") return 1;
    if (key === "marketer") return 2;
    if (key === "marketing director") return 3;
    return 4;
  }

  function sortGames(list) {
    if (window.INFLOW_PORTFOLIO?.sortGamesByRole) {
      return window.INFLOW_PORTFOLIO.sortGamesByRole(list);
    }
    return [...(Array.isArray(list) ? list : [])].sort((a, b) => {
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

  function resortWorkingGames() {
    const activeRef = workingGames[selectedIdx] || null;
    workingGames = sortGames(workingGames);
    selectedIdx = activeRef ? Math.max(0, workingGames.indexOf(activeRef)) : 0;
  }

  function isSameSortGroup(a, b) {
    if (!a || !b) return false;
    return getRoleRank(a.role) === getRoleRank(b.role) && (a.status === "Retired") === (b.status === "Retired");
  }

  function initWorkspaceFromLive() {
    const live = window.INFLOW_PORTFOLIO?.getData?.() || { games: [], stats: [], ledger: [] };
    workingGames = sortGames(live.games || []);
    workingStats = live.stats || [];
    workingLedger = Array.isArray(live.ledger) && live.ledger.length === 4
      ? live.ledger
      : [
          { key: "total", label: "Total Creators Managed", value: "" },
          { key: "active", label: "Current Active Rosters", value: "" },
          { key: "past", label: "Past / Retired Titles", value: "" },
          { key: "biggest", label: "Biggest Single Roster", value: "" },
        ];
    if (selectedIdx >= workingGames.length) selectedIdx = Math.max(0, workingGames.length - 1);
    pendingFile = null;
  }

  // =========================================================================
  // LOGIN VIEW
  // =========================================================================
  function renderLogin(errMsg = "") {
    overlay.innerHTML = `
      <div class="adm-login-card">
        <button type="button" class="adm-close-x" id="adm-close-btn" aria-label="Close">✕</button>
        <div class="adm-login-logo">
          <img src="assets/brand/inflow-logo-v2.jpg" alt="InFlow" />
        </div>
        <div class="adm-login-kicker pixel-font">RESTRICTED</div>
        <h2 class="syne adm-login-title">Studio Access</h2>
        <p class="adm-login-sub">Enter your passcode to edit games, upload photos, and publish live.</p>
        <form id="adm-login-form" class="adm-login-form">
          <input type="password" id="adm-pass-input" class="adm-input mono" placeholder="Enter passcode" autocomplete="current-password" required autofocus />
          <button type="submit" class="b-btn b-btn-acid adm-btn-full" id="adm-login-submit">Unlock Studio</button>
        </form>
        ${errMsg ? `<div class="adm-error mono">${escapeAttr(errMsg)}</div>` : ""}
      </div>
    `;

    overlay.querySelector("#adm-close-btn").addEventListener("click", closeModal);
    const input = overlay.querySelector("#adm-pass-input");
    setTimeout(() => input?.focus(), 40);

    overlay.querySelector("#adm-login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = overlay.querySelector("#adm-login-submit");
      const password = input.value;
      btn.disabled = true;
      btn.textContent = "Checking...";
      try {
        const res = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.token) {
          renderLogin(data.error || "Incorrect passcode");
          return;
        }
        saveStoredToken(data.token, data.expiresAt || Date.now() + 24 * 60 * 60 * 1000);
        initWorkspaceFromLive();
        renderDashboard();
        toast("Studio unlocked");
      } catch (err) {
        renderLogin("Connection error — please try again.");
      }
    });
  }

  // =========================================================================
  // DASHBOARD VIEW
  // =========================================================================
  function getActiveGame() {
    return workingGames[selectedIdx] || null;
  }

  function renderDashboard(statusMsg = "", isErr = false) {
    const active = getActiveGame();
    const q = searchFilter.trim().toLowerCase();
    const listItems = workingGames
      .map((g, i) => ({ g, i }))
      .filter(({ g }) => !q || g.title.toLowerCase().includes(q) || g.role.toLowerCase().includes(q));

    const previewSrc = pendingFile ? pendingFile.dataUrl : (active?.image || "assets/brand/inflow-logo-v2.jpg");
    const autoLedger = getAutoLedger();

    overlay.innerHTML = `
      <div class="adm-shell">
        <header class="adm-header">
          <div class="adm-brand">
            <img src="assets/brand/inflow-logo-v2.jpg" alt="" />
            <div>
              <div class="pixel-font adm-brand-top">INFLOW STUDIO</div>
              <div class="mono adm-brand-sub">${workingGames.length} Games Loaded &middot; Live Sync</div>
            </div>
          </div>
          <div class="adm-header-actions">
            <button type="button" class="adm-btn" id="adm-add-btn">+ Add Game</button>
            <button type="button" class="adm-btn adm-btn-ghost" id="adm-export-btn">Export JSON</button>
            <button type="button" class="adm-btn adm-btn-danger-ghost" id="adm-reset-btn">Reset Defaults</button>
            <button type="button" class="adm-btn adm-btn-primary" id="adm-publish-btn" ${isBusy ? "disabled" : ""}>${isBusy ? "Publishing..." : "Publish Live"}</button>
            <button type="button" class="adm-btn adm-btn-ghost" id="adm-lock-btn" title="Sign out">Lock</button>
            <button type="button" class="adm-close-x adm-inline-x" id="adm-close-btn" aria-label="Close">✕</button>
          </div>
        </header>

        ${statusMsg ? `<div class="adm-status-bar mono ${isErr ? "err" : "ok"}">${escapeAttr(statusMsg)}</div>` : ""}

        <!-- Headline Stats Quick Editor -->
        <div class="adm-stats-bar">
          ${workingStats.map((s, idx) => `
            <div class="adm-stat-field">
              <label class="mono">${escapeAttr(s.label)}</label>
              <input type="text" class="adm-input mono" data-stat-idx="${idx}" value="${escapeAttr(s.value)}" />
            </div>
          `).join("")}
        </div>

        <!-- Creator Ledger Strip Editor (blank = auto-calculated) -->
        <div class="adm-ledger-bar">
          ${workingLedger.map((item, idx) => {
            const autoVal = autoLedger[item.key] || "";
            const isCustom = Boolean(String(item.value || "").trim());
            return `
              <div class="adm-stat-field">
                <div class="adm-stat-head">
                  <label class="mono">${escapeAttr(item.label)}</label>
                  <span class="adm-mode-tag mono ${isCustom ? "custom" : ""}" data-ledger-tag="${idx}">${isCustom ? "CUSTOM" : "AUTO"}</span>
                </div>
                <input
                  type="text"
                  class="adm-input mono"
                  data-ledger-idx="${idx}"
                  value="${escapeAttr(item.value)}"
                  placeholder="Auto: ${escapeAttr(autoVal)}"
                  title="Leave blank to auto-calculate (${escapeAttr(autoVal)}), or enter a custom value"
                />
              </div>
            `;
          }).join("")}
        </div>

        <div class="adm-body">
          <!-- LEFT: Game List -->
          <aside class="adm-sidebar">
            <div class="adm-sidebar-search">
              <input type="search" id="adm-search" class="adm-input mono" placeholder="Search games..." value="${escapeAttr(searchFilter)}" />
            </div>
            <div class="adm-list">
              ${listItems.map(({ g, i }) => `
                <button type="button" class="adm-list-item ${i === selectedIdx ? "active" : ""}" data-select-idx="${i}">
                  <img src="${escapeAttr(i === selectedIdx && pendingFile ? pendingFile.dataUrl : g.image)}" alt="" />
                  <div class="adm-item-info">
                    <strong>${escapeAttr(g.title || "Untitled Game")}</strong>
                    <span class="mono">${escapeAttr(g.role)} &middot; ${escapeAttr(g.metricValue || g.status)}</span>
                  </div>
                </button>
              `).join("") || `<div class="adm-empty mono">No matching games</div>`}
            </div>
          </aside>

          <!-- RIGHT: Game Editor -->
          <section class="adm-editor">
            ${active ? `
              <div class="adm-editor-top">
                <h3 class="syne adm-editor-heading">${escapeAttr(active.title || "New Game")}</h3>
                <div class="adm-order-actions">
                  <button type="button" class="adm-btn adm-btn-sm" id="adm-move-up" ${selectedIdx === 0 || !isSameSortGroup(active, workingGames[selectedIdx - 1]) ? "disabled" : ""} title="Move up within role group">↑</button>
                  <button type="button" class="adm-btn adm-btn-sm" id="adm-move-down" ${selectedIdx === workingGames.length - 1 || !isSameSortGroup(active, workingGames[selectedIdx + 1]) ? "disabled" : ""} title="Move down within role group">↓</button>
                  <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" id="adm-delete-btn">Delete</button>
                </div>
              </div>

              <div class="adm-editor-grid">
                <!-- Photo Upload Zone -->
                <div class="adm-photo-panel">
                  <div class="adm-preview-box ${active.imageFit === "contain" ? "contain" : ""}">
                    <img id="adm-preview-img" src="${escapeAttr(previewSrc)}" alt="Preview" />
                    ${pendingFile ? `<span class="adm-pending-tag pixel-font">READY TO UPLOAD</span>` : ""}
                  </div>

                  <label class="adm-dropzone" id="adm-dropzone">
                    <input type="file" id="adm-file-input" accept="image/jpeg,image/png,image/webp,image/gif" hidden />
                    <span class="mono adm-drop-title">Click or drop photo here</span>
                    <span class="mono adm-drop-sub">JPG, PNG, WebP or GIF &middot; Auto-optimized</span>
                  </label>

                  <div class="adm-field">
                    <label class="mono">Or Image URL / Path</label>
                    <input type="text" class="adm-input mono" id="adm-f-image" value="${escapeAttr(active.image)}" placeholder="https://... or assets/games/..." />
                  </div>

                  <div class="adm-field-row">
                    <div class="adm-field">
                      <label class="mono">Photo Fit</label>
                      <select class="adm-select mono" id="adm-f-fit">
                        <option value="cover" ${active.imageFit !== "contain" ? "selected" : ""}>Cover (Full)</option>
                        <option value="contain" ${active.imageFit === "contain" ? "selected" : ""}>Contain (Logo)</option>
                      </select>
                    </div>
                    <div class="adm-field">
                      <label class="mono">Badge Color</label>
                      <select class="adm-select mono" id="adm-f-badgeStyle">
                        <option value="active" ${active.badgeStyle === "active" ? "selected" : ""}>Violet (Active)</option>
                        <option value="peak" ${active.badgeStyle === "peak" ? "selected" : ""}>White (Peak CCU)</option>
                        <option value="retired" ${active.badgeStyle === "retired" ? "selected" : ""}>Dark (Retired)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Fields Form -->
                <div class="adm-fields-panel">
                  <div class="adm-field">
                    <label class="mono">Game Title</label>
                    <input type="text" class="adm-input" id="adm-f-title" value="${escapeAttr(active.title)}" placeholder="e.g. Anime Legends" />
                  </div>

                  <div class="adm-field-row">
                    <div class="adm-field">
                      <label class="mono">Role / Position</label>
                      <input type="text" class="adm-input mono" id="adm-f-role" list="adm-role-list" value="${escapeAttr(active.role)}" placeholder="CCM" />
                      <datalist id="adm-role-list">
                        <option value="CCM"></option>
                        <option value="CCC"></option>
                        <option value="Marketer"></option>
                        <option value="Marketing Director"></option>
                      </datalist>
                    </div>
                    <div class="adm-field">
                      <label class="mono">Status</label>
                      <select class="adm-select mono" id="adm-f-status">
                        <option value="Active" ${active.status === "Active" ? "selected" : ""}>Active</option>
                        <option value="Retired" ${active.status === "Retired" ? "selected" : ""}>Retired / Past</option>
                      </select>
                    </div>
                  </div>

                  <div class="adm-field-row">
                    <div class="adm-field">
                      <label class="mono">Badge Text</label>
                      <input type="text" class="adm-input mono" id="adm-f-statusLabel" value="${escapeAttr(active.statusLabel)}" placeholder="Active / Week 1 / Peak CCU" />
                    </div>
                    <div class="adm-field">
                      <label class="mono">Sort Priority (higher = first)</label>
                      <input type="number" class="adm-input mono" id="adm-f-sortWeight" value="${escapeAttr(active.sortWeight ?? 50)}" />
                    </div>
                  </div>

                  <div class="adm-field-row">
                    <div class="adm-field">
                      <label class="mono">Metric Label</label>
                      <input type="text" class="adm-input mono" id="adm-f-metricLabel" value="${escapeAttr(active.metricLabel)}" placeholder="Managing / Peak CCU / First Week" />
                    </div>
                    <div class="adm-field">
                      <label class="mono">Metric Display Value</label>
                      <input type="text" class="adm-input mono" id="adm-f-metricValue" value="${escapeAttr(active.metricValue)}" placeholder="e.g. 120 CCs or 30K CCU" />
                    </div>
                  </div>

                  <div class="adm-field">
                    <label class="mono">Creator Count (numeric, updates ledger total)</label>
                    <input type="number" min="0" class="adm-input mono" id="adm-f-ccCount" value="${escapeAttr(active.ccCount ?? 0)}" />
                  </div>

                  <div class="adm-field">
                    <label class="mono">Project Note / Description</label>
                    <textarea class="adm-textarea" id="adm-f-note" rows="4" placeholder="Short summary shown in Quick-View modal...">${escapeAttr(active.note)}</textarea>
                  </div>
                </div>
              </div>
            ` : `<div class="adm-empty mono">Click "+ Add Game" to create your first project.</div>`}
          </section>
        </div>
      </div>
    `;

    bindDashboardEvents();
  }

  function bindDashboardEvents() {
    overlay.querySelector("#adm-close-btn").addEventListener("click", closeModal);
    overlay.querySelector("#adm-lock-btn").addEventListener("click", () => {
      clearStoredToken();
      renderLogin("Signed out.");
    });

    overlay.querySelectorAll("[data-stat-idx]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const idx = Number(e.target.dataset.statIdx);
        if (workingStats[idx]) workingStats[idx].value = e.target.value;
      });
    });

    overlay.querySelectorAll("[data-ledger-idx]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const idx = Number(e.target.dataset.ledgerIdx);
        if (!workingLedger[idx]) return;
        const val = e.target.value;
        workingLedger[idx].value = val;
        const tag = overlay.querySelector(`[data-ledger-tag="${idx}"]`);
        if (tag) {
          const isCustom = Boolean(val.trim());
          tag.textContent = isCustom ? "CUSTOM" : "AUTO";
          tag.classList.toggle("custom", isCustom);
        }
      });
    });

    overlay.querySelector("#adm-search").addEventListener("input", (e) => {
      searchFilter = e.target.value;
      const pos = e.target.selectionStart;
      renderDashboard();
      const s = overlay.querySelector("#adm-search");
      if (s) { s.focus(); s.setSelectionRange(pos, pos); }
    });

    overlay.querySelectorAll("[data-select-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedIdx = Number(btn.dataset.selectIdx);
        pendingFile = null;
        renderDashboard();
      });
    });

    overlay.querySelector("#adm-add-btn").addEventListener("click", () => {
      const topWeight = workingGames.reduce((m, g) => Math.max(m, Number(g.sortWeight) || 0), 50);
      workingGames.push({
        title: "New Game",
        role: "CCM",
        status: "Active",
        statusLabel: "Active",
        metricLabel: "Managing",
        metricValue: "0 CCs",
        ccCount: 0,
        sortWeight: topWeight + 1,
        image: "assets/brand/inflow-logo-v2.jpg",
        imageFit: "cover",
        badgeStyle: "active",
        note: "",
      });
      const added = workingGames[workingGames.length - 1];
      workingGames = sortGames(workingGames);
      selectedIdx = Math.max(0, workingGames.indexOf(added));
      pendingFile = null;
      searchFilter = "";
      renderDashboard("New game added — upload a photo, fill details, and click Publish Live.");
    });

    overlay.querySelector("#adm-export-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ stats: workingStats, ledger: workingLedger, games: workingGames }, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "inflow-portfolio-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      toast("Exported backup JSON");
    });

    overlay.querySelector("#adm-reset-btn").addEventListener("click", async () => {
      if (!confirm("Reset live website back to the built-in default games list?")) return;
      try {
        const res = await fetch("/api/reset", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) {
          clearStoredToken();
          return renderLogin(data.error || "Session expired.");
        }
        if (!res.ok) throw new Error(data.error || "Reset failed");
        const defaults = window.INFLOW_PORTFOLIO.getDefaults();
        workingGames = sortGames(defaults.games);
        workingStats = defaults.stats;
        workingLedger = defaults.ledger || [];
        selectedIdx = 0;
        pendingFile = null;
        window.INFLOW_PORTFOLIO.applyLive(defaults);
        renderDashboard("Restored default portfolio live.");
        toast("Reset to defaults");
      } catch (err) {
        renderDashboard(err.message || "Reset failed", true);
      }
    });

    overlay.querySelector("#adm-publish-btn").addEventListener("click", publishLive);

    const active = getActiveGame();
    if (!active) return;

    const bindInput = (id, key, transform) => {
      const el = overlay.querySelector(id);
      if (!el) return;
      el.addEventListener("input", () => {
        active[key] = transform ? transform(el.value) : el.value;
        if (key === "title") {
          const h = overlay.querySelector(".adm-editor-heading");
          if (h) h.textContent = el.value || "Untitled Game";
          const row = overlay.querySelector(`.adm-list-item.active strong`);
          if (row) row.textContent = el.value || "Untitled Game";
        }
        if (key === "image" && !pendingFile) {
          const p = overlay.querySelector("#adm-preview-img");
          if (p && el.value.trim()) p.src = el.value.trim();
        }
        if (key === "imageFit") {
          const box = overlay.querySelector(".adm-preview-box");
          if (box) box.classList.toggle("contain", el.value === "contain");
        }
        if (key === "ccCount" || key === "status") {
          refreshLedgerPlaceholders();
        }
      });
      if (el.tagName === "SELECT") {
        el.addEventListener("change", () => el.dispatchEvent(new Event("input")));
      }
    };

    bindInput("#adm-f-title", "title");
    bindInput("#adm-f-role", "role");
    bindInput("#adm-f-status", "status");
    bindInput("#adm-f-statusLabel", "statusLabel");
    bindInput("#adm-f-sortWeight", "sortWeight", (v) => Number(v) || 0);
    bindInput("#adm-f-metricLabel", "metricLabel");
    bindInput("#adm-f-metricValue", "metricValue");
    bindInput("#adm-f-ccCount", "ccCount", (v) => Math.max(0, parseInt(v, 10) || 0));
    bindInput("#adm-f-note", "note");
    bindInput("#adm-f-image", "image");
    bindInput("#adm-f-fit", "imageFit");
    bindInput("#adm-f-badgeStyle", "badgeStyle");

    // Re-sort sidebar in canonical CCC -> CCM -> Marketer -> Marketing Director order on commit
    ["#adm-f-role", "#adm-f-status", "#adm-f-sortWeight"].forEach((sel) => {
      overlay.querySelector(sel)?.addEventListener("change", () => {
        resortWorkingGames();
        renderDashboard();
      });
    });

    // Reorder (within same role/status group) / Delete
    overlay.querySelector("#adm-move-up")?.addEventListener("click", () => {
      if (selectedIdx <= 0) return;
      const cur = workingGames[selectedIdx];
      const prev = workingGames[selectedIdx - 1];
      if (!isSameSortGroup(cur, prev)) return;
      const curW = Number(cur.sortWeight) || 0;
      const prevW = Number(prev.sortWeight) || 0;
      if (curW === prevW) {
        cur.sortWeight = prevW + 1;
      } else {
        cur.sortWeight = prevW;
        prev.sortWeight = curW;
      }
      resortWorkingGames();
      renderDashboard();
    });

    overlay.querySelector("#adm-move-down")?.addEventListener("click", () => {
      if (selectedIdx >= workingGames.length - 1) return;
      const cur = workingGames[selectedIdx];
      const next = workingGames[selectedIdx + 1];
      if (!isSameSortGroup(cur, next)) return;
      const curW = Number(cur.sortWeight) || 0;
      const nextW = Number(next.sortWeight) || 0;
      if (curW === nextW) {
        next.sortWeight = curW + 1;
      } else {
        cur.sortWeight = nextW;
        next.sortWeight = curW;
      }
      resortWorkingGames();
      renderDashboard();
    });

    overlay.querySelector("#adm-delete-btn")?.addEventListener("click", () => {
      if (!confirm(`Delete "${active.title}" from the portfolio? (Takes effect when you click Publish Live)`)) return;
      workingGames.splice(selectedIdx, 1);
      selectedIdx = Math.max(0, Math.min(selectedIdx, workingGames.length - 1));
      pendingFile = null;
      renderDashboard("Game removed — click Publish Live to save changes to the site.");
    });

    // File upload + drag & drop
    const fileInput = overlay.querySelector("#adm-file-input");
    const dropzone = overlay.querySelector("#adm-dropzone");
    const handleFile = async (file) => {
      if (!file) return;
      try {
        pendingFile = await compressImageFile(file);
        renderDashboard(`Photo "${file.name}" ready — click Publish Live to upload & save.`);
      } catch (err) {
        renderDashboard(err.message || "Could not process image.", true);
      }
    };

    fileInput.addEventListener("change", (e) => handleFile(e.target.files?.[0]));
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("drag");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("drag"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("drag");
      handleFile(e.dataTransfer?.files?.[0]);
    });
  }

  async function publishLive() {
    if (isBusy) return;
    isBusy = true;
    renderDashboard("Publishing changes live...");

    try {
      // 1. Upload pending photo (if any) directly to Vercel Blob CDN
      if (pendingFile) {
        const active = getActiveGame();
        const upRes = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            filename: active?.title || pendingFile.filename,
            contentType: pendingFile.contentType,
            base64: pendingFile.dataUrl,
          }),
        });
        const upData = await upRes.json().catch(() => ({}));
        if (upRes.status === 401) {
          isBusy = false;
          clearStoredToken();
          return renderLogin(upData.error || "Session expired — sign in again.");
        }
        if (!upRes.ok || !upData.url) {
          throw new Error(upData.error || "Photo upload failed");
        }
        if (active) active.image = upData.url;
        pendingFile = null;
      }

      // 2. Always sort games canonically (CCC -> CCM -> Marketer -> Marketing Director) before saving
      resortWorkingGames();

      // 3. Save entire games, stats & ledger state to Vercel Blob
      const saveRes = await fetch("/api/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          games: workingGames,
          stats: workingStats,
          ledger: workingLedger,
        }),
      });
      const saveData = await saveRes.json().catch(() => ({}));
      if (saveRes.status === 401) {
        isBusy = false;
        clearStoredToken();
        return renderLogin(saveData.error || "Session expired — sign in again.");
      }
      if (!saveRes.ok) {
        throw new Error(saveData.error || "Save failed");
      }

      // 4. Apply immediately to the live DOM so changes appear instantly in sorted order!
      window.INFLOW_PORTFOLIO.applyLive({
        games: sortGames(JSON.parse(JSON.stringify(workingGames))),
        stats: JSON.parse(JSON.stringify(workingStats)),
        ledger: JSON.parse(JSON.stringify(workingLedger)),
      });

      isBusy = false;
      renderDashboard(`Published live! ${saveData.count} games synced globally.`);
      toast("Published live to website!");
    } catch (err) {
      isBusy = false;
      renderDashboard(err.message || "Publish failed", true);
    }
  }

  trigger.addEventListener("click", openModal);
})();
