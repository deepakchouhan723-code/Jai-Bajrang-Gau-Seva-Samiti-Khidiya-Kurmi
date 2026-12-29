/* ==========================================================================
   Secure Admin Panel Client — जय बजरंग गौ-सेवा समिति
   Uses HttpOnly signed session cookie (no credentials stored in localStorage)
   ========================================================================== */

(() => {
  "use strict";

  const state = {
    status: "all",
    q: "",
    messages: []
  };

  const loginScreen = document.getElementById("login-screen");
  const dashboard = document.getElementById("dashboard");
  const loginForm = document.getElementById("login-form");
  const loginBtn = document.getElementById("login-btn");
  const loginError = document.getElementById("login-error");
  const dashboardError = document.getElementById("dashboard-error");
  const dbBadge = document.getElementById("db-status-badge");
  const userLabel = document.getElementById("admin-user-label");
  const messagesList = document.getElementById("messages-list");
  const emptyState = document.getElementById("empty-state");

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function statusLabel(st) {
    if (st === "reviewed") return "देखे गए / Reviewed";
    if (st === "resolved") return "पूर्ण / Resolved";
    return "नया / New";
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  async function checkHealth() {
    try {
      const res = await api("/api/health");
      if (res.ok && res.data.dbState === "connected") {
        dbBadge.textContent = "DB: Connected";
        dbBadge.className = "db-badge ok";
      } else {
        dbBadge.textContent = "DB: Disconnected";
        dbBadge.className = "db-badge err";
      }
    } catch {
      dbBadge.textContent = "DB: Offline";
      dbBadge.className = "db-badge err";
    }
  }

  function showLogin() {
    dashboard.hidden = true;
    loginScreen.hidden = false;
  }

  function showDashboard(username) {
    loginScreen.hidden = true;
    dashboard.hidden = false;
    userLabel.textContent = `👤 ${username}`;
    checkHealth();
    loadMessages();
  }

  async function checkSession() {
    try {
      const res = await api("/api/admin/me");
      if (res.ok && res.data.ok) {
        showDashboard(res.data.username);
      } else {
        showLogin();
      }
    } catch {
      showLogin();
    }
  }

  async function loadMessages() {
    dashboardError.hidden = true;
    const params = new URLSearchParams();
    if (state.status !== "all") params.set("status", state.status);
    if (state.q.trim()) params.set("q", state.q.trim());

    try {
      const res = await api(`/api/admin/messages?${params.toString()}`);
      if (res.status === 401) {
        showLogin();
        return;
      }
      if (!res.ok) {
        dashboardError.textContent = res.data.error || "Failed to load messages.";
        dashboardError.hidden = false;
        return;
      }

      const stats = res.data.stats || { total: 0, new: 0, reviewed: 0, resolved: 0 };
      document.getElementById("stat-total").textContent = stats.total;
      document.getElementById("stat-new").textContent = stats.new;
      document.getElementById("stat-reviewed").textContent = stats.reviewed;
      document.getElementById("stat-resolved").textContent = stats.resolved;

      state.messages = res.data.messages || [];
      renderMessages();
    } catch {
      dashboardError.textContent = "सर्वर से संपर्क नहीं हो सका। / Cannot reach backend server.";
      dashboardError.hidden = false;
    }
  }

  function renderMessages() {
    if (state.messages.length === 0) {
      messagesList.innerHTML = "";
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    messagesList.innerHTML = state.messages
      .map((m) => {
        const ref = String(m._id || "").slice(-6).toUpperCase();
        return `
          <article class="msg-card status-${escapeHtml(m.status)}" data-id="${escapeHtml(m._id)}">
            <div class="msg-head">
              <div class="msg-sender">
                <h3>${escapeHtml(m.name)}</h3>
                <div class="msg-meta">
                  ${m.village ? `<span>📍 ${escapeHtml(m.village)}</span>` : ""}
                  ${m.phone ? `<span>📞 <a href="tel:${escapeHtml(m.phone)}">${escapeHtml(m.phone)}</a></span>` : ""}
                  <span>ID: #${escapeHtml(ref)}</span>
                </div>
              </div>
              <span class="msg-status-badge ${escapeHtml(m.status)}">${escapeHtml(statusLabel(m.status))}</span>
            </div>
            <p class="msg-body">${escapeHtml(m.message)}</p>
            <div class="msg-footer">
              <span class="msg-time">${escapeHtml(formatDate(m.createdAt))}</span>
              <div class="msg-actions">
                <select class="msg-status-select" data-action="status" aria-label="Change status">
                  <option value="new"${m.status === "new" ? " selected" : ""}>नया / New</option>
                  <option value="reviewed"${m.status === "reviewed" ? " selected" : ""}>देखे गए / Reviewed</option>
                  <option value="resolved"${m.status === "resolved" ? " selected" : ""}>पूर्ण / Resolved</option>
                </select>
                <button type="button" class="btn btn-danger btn-sm" data-action="delete">हटाएँ / Delete</button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function exportCSV() {
    if (!state.messages.length) return;
    const header = ["Ref ID", "Date", "Name", "Village", "Phone", "Status", "Message"];
    const cell = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const rows = [header.map(cell).join(",")];
    state.messages.forEach((m) => {
      rows.push(
        [
          String(m._id || "").slice(-6).toUpperCase(),
          formatDate(m.createdAt),
          m.name,
          m.village,
          m.phone,
          m.status,
          m.message
        ]
          .map(cell)
          .join(",")
      );
    });
    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gaushala-contact-messages.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Event Listeners
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    loginBtn.disabled = true;

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    try {
      const res = await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) {
        loginError.textContent = res.data.error || "Invalid username or password.";
        loginError.hidden = false;
      } else {
        loginForm.reset();
        showDashboard(res.data.username);
      }
    } catch {
      loginError.textContent = "सर्वर उपलब्ध नहीं है। / Backend server unreachable.";
      loginError.hidden = false;
    } finally {
      loginBtn.disabled = false;
    }
  });

  document.getElementById("logout-btn").addEventListener("click", async () => {
    await api("/api/admin/logout", { method: "POST" }).catch(() => {});
    showLogin();
  });

  document.getElementById("refresh-btn").addEventListener("click", () => {
    checkHealth();
    loadMessages();
  });

  document.getElementById("export-csv-btn").addEventListener("click", exportCSV);

  let searchTimer = null;
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.q = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(loadMessages, 250);
  });

  document.querySelectorAll(".chip[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.status = btn.dataset.status;
      document.querySelectorAll(".chip[data-status]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      loadMessages();
    });
  });

  messagesList.addEventListener("change", async (e) => {
    if (e.target.dataset.action !== "status") return;
    const card = e.target.closest(".msg-card");
    if (!card) return;
    const id = card.dataset.id;
    const res = await api(`/api/admin/messages/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: e.target.value })
    });
    if (res.status === 401) {
      showLogin();
      return;
    }
    if (res.ok) loadMessages();
  });

  messagesList.addEventListener("click", async (e) => {
    if (e.target.dataset.action !== "delete") return;
    const card = e.target.closest(".msg-card");
    if (!card) return;
    if (!window.confirm("क्या आप वाकई यह संदेश हटाना चाहते हैं? / Delete this message permanently?")) {
      return;
    }
    const res = await api(`/api/admin/messages/${card.dataset.id}`, { method: "DELETE" });
    if (res.status === 401) {
      showLogin();
      return;
    }
    if (res.ok) loadMessages();
  });

  checkSession();
})();
