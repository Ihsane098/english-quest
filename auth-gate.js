// CurioFun - Parent / Child sign-in gateway
(() => {
  "use strict";

  const API_BASE = (window.CURIOFUN_API_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
  const state = { parentToken: null };

  const style = document.createElement("style");
  style.textContent = `
    #cf-auth-gate{position:fixed;inset:0;z-index:20000;overflow:auto;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 15% 10%,#4b2fb8 0,transparent 38%),radial-gradient(circle at 90% 85%,#7a2fa8 0,transparent 35%),linear-gradient(145deg,#1b1050,#120a38);font-family:Arial,sans-serif;color:#fff}
    #cf-auth-gate *{box-sizing:border-box}
    #cf-auth-gate .auth-card{width:min(100%,520px);padding:30px;border:1px solid rgba(255,255,255,.22);border-radius:28px;background:rgba(255,255,255,.11);box-shadow:0 24px 70px rgba(0,0,0,.3);backdrop-filter:blur(12px)}
    #cf-auth-gate .auth-brand{text-align:center;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#b8f7e7;font-weight:800}
    #cf-auth-gate h1{text-align:center;margin:8px 0 8px;font-size:clamp(30px,6vw,42px);line-height:1.1}
    #cf-auth-gate .auth-subtitle{text-align:center;color:#e7e0ff;margin:0 0 24px;line-height:1.5}
    #cf-auth-gate .auth-choice{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    #cf-auth-gate button{font:inherit;cursor:pointer}
    #cf-auth-gate .choice-btn{min-height:112px;border:0;border-radius:20px;background:#fff;color:#24145e;font-weight:800;font-size:19px;padding:18px}
    #cf-auth-gate .choice-btn span{display:block;font-size:34px;margin-bottom:8px}
    #cf-auth-gate .auth-panel[hidden]{display:none!important}
    #cf-auth-gate .auth-panel h2{font-size:24px;margin:0 0 14px}
    #cf-auth-gate label{display:block;margin:12px 0 6px;font-size:13px;font-weight:700;color:#f0ebff}
    #cf-auth-gate input,#cf-auth-gate select{width:100%;min-height:46px;border:1px solid #d6d0ef;border-radius:12px;padding:10px 13px;font:inherit;color:#20154c;background:#fff}
    #cf-auth-gate .primary-btn,#cf-auth-gate .secondary-btn,#cf-auth-gate .link-btn{width:100%;min-height:46px;border:0;border-radius:999px;padding:12px 16px;font-weight:800;margin-top:14px}
    #cf-auth-gate .primary-btn{background:#ffd35c;color:#21134f;box-shadow:0 4px 0 #c99a1d}
    #cf-auth-gate .secondary-btn{background:#5df2c8;color:#17234a}
    #cf-auth-gate .link-btn{background:transparent;color:#e7e0ff;text-decoration:underline;margin-top:8px}
    #cf-auth-gate .back-btn{border:0;background:transparent;color:#e7e0ff;font-weight:700;margin:0 0 14px;padding:4px 0}
    #cf-auth-gate .auth-message{min-height:22px;margin:12px 0 0;color:#ffe7a3;font-size:13px;line-height:1.4}
    #cf-auth-gate .auth-message.error{color:#ffd0d0}
    #cf-auth-gate .child-entry{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0;padding:13px 15px;border:1px solid rgba(255,255,255,.3);border-radius:14px;background:rgba(255,255,255,.12);color:#fff;font-weight:700;text-align:left}
    #cf-auth-gate .child-entry small{color:#c9f7eb}
    #cf-auth-gate .auth-divider{height:1px;background:rgba(255,255,255,.2);margin:20px 0}
    #cf-auth-gate .demo-note{text-align:center;color:#d8d0f4;font-size:12px;line-height:1.45;margin-top:16px}
    @media(max-width:480px){#cf-auth-gate{padding:14px}#cf-auth-gate .auth-card{padding:22px 18px}#cf-auth-gate .auth-choice{grid-template-columns:1fr}}
  `;

  document.head.appendChild(style);

  const gate = document.createElement("section");
  gate.id = "cf-auth-gate";
  gate.setAttribute("aria-label", "CurioFun sign in");
  gate.innerHTML = `
    <div class="auth-card">
      <div class="auth-brand">🧭 CurioFun</div>
      <h1>Welcome to CurioFun!</h1>
      <p class="auth-subtitle">Choose how you want to enter your English adventure.</p>

      <div class="auth-panel" data-panel="home">
        <div class="auth-choice">
          <button class="choice-btn" type="button" data-action="open-parent"><span>👨‍👩‍👧</span>Parent</button>
          <button class="choice-btn" type="button" data-action="open-child"><span>🧒</span>Child</button>
        </div>
        <div class="auth-divider"></div>
        <button class="secondary-btn" type="button" data-action="demo">Continue in demo mode</button>
        <p class="demo-note">Demo mode opens the learning activities without signing in. It does not create or save an account.</p>
      </div>

      <div class="auth-panel" data-panel="parent" hidden>
        <button class="back-btn" type="button" data-action="home">← Back</button>
        <h2>Parent access</h2>
        <form id="cf-parent-login">
          <label for="cf-parent-email">Email</label>
          <input id="cf-parent-email" name="email" type="email" autocomplete="username" required>
          <label for="cf-parent-password">Password</label>
          <input id="cf-parent-password" name="password" type="password" autocomplete="current-password" minlength="8" required>
          <button class="primary-btn" type="submit">Sign in</button>
        </form>
        <button class="link-btn" type="button" data-action="show-register">Create a parent account</button>
        <p class="auth-message" id="cf-parent-message" role="status"></p>
      </div>

      <div class="auth-panel" data-panel="register" hidden>
        <button class="back-btn" type="button" data-action="open-parent">← Back to parent access</button>
        <h2>Create parent account</h2>
        <form id="cf-parent-register">
          <label for="cf-parent-name">Parent name</label>
          <input id="cf-parent-name" name="name" autocomplete="name" maxlength="80" required>
          <label for="cf-register-email">Email</label>
          <input id="cf-register-email" name="email" type="email" autocomplete="email" required>
          <label for="cf-register-password">Password (8 characters minimum)</label>
          <input id="cf-register-password" name="password" type="password" autocomplete="new-password" minlength="8" required>
          <button class="primary-btn" type="submit">Create account</button>
        </form>
        <p class="auth-message" id="cf-register-message" role="status"></p>
      </div>

      <div class="auth-panel" data-panel="children" hidden>
        <button class="back-btn" type="button" data-action="home">← Back</button>
        <h2>Choose a child profile</h2>
        <p class="auth-subtitle">Select a profile or create one for this parent account.</p>
        <div id="cf-child-list"></div>
        <div class="auth-divider"></div>
        <h2 style="font-size:19px">Add a child profile</h2>
        <form id="cf-create-child">
          <label for="cf-child-nickname">Child nickname</label>
          <input id="cf-child-nickname" name="nickname" maxlength="24" required>
          <label for="cf-child-pin">Child PIN (4 to 8 digits)</label>
          <input id="cf-child-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" required>
          <label for="cf-child-year">School year</label>
          <select id="cf-child-year" name="schoolYear" required><option value="5">Year 5</option><option value="6">Year 6</option></select>
          <button class="primary-btn" type="submit">Create profile and enter</button>
        </form>
        <p class="auth-message" id="cf-children-message" role="status"></p>
      </div>

      <div class="auth-panel" data-panel="child" hidden>
        <button class="back-btn" type="button" data-action="home">← Back</button>
        <h2>Child access</h2>
        <form id="cf-child-login">
          <label for="cf-login-nickname">Nickname</label>
          <input id="cf-login-nickname" name="nickname" autocomplete="username" required>
          <label for="cf-login-pin">PIN (4 to 8 digits)</label>
          <input id="cf-login-pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" autocomplete="current-password" required>
          <button class="primary-btn" type="submit">Enter CurioFun</button>
        </form>
        <p class="auth-message" id="cf-child-message" role="status"></p>
      </div>
    </div>
  `;
  document.body.appendChild(gate);

  function panel(name) {
    gate.querySelectorAll("[data-panel]").forEach((item) => {
      item.hidden = item.dataset.panel !== name;
    });
  }

  function message(id, text, isError = false) {
    const element = gate.querySelector("#" + id);
    if (!element) return;
    element.textContent = text || "";
    element.classList.toggle("error", Boolean(isError));
  }

  async function api(path, options = {}) {
    const headers = { Accept: "application/json" };
    if (options.body) headers["Content-Type"] = "application/json";
    if (options.token) headers.Authorization = "Bearer " + options.token;
    const response = await fetch(API_BASE + path, {
      method: options.method || "POST",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || ("Request failed (HTTP " + response.status + ")"));
    return data;
  }

  function enterApplication(session) {
    window.CURIOFUN_AUTH = session || { mode: "demo" };
    gate.remove();
    document.querySelector("#lumi-floating-mic-btn")?.focus();
  }

  async function loadChildren() {
    const data = await api("/children", { method: "GET", token: state.parentToken });
    const list = gate.querySelector("#cf-child-list");
    list.innerHTML = "";
    if (!data.children || data.children.length === 0) {
      list.innerHTML = '<p class="demo-note">No child profile yet. Create one below.</p>';
      return;
    }
    data.children.forEach((child) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "child-entry";
      button.dataset.childId = child.id;
      button.innerHTML = "<span>🧒 " + escapeHtml(child.nickname) + "</span><small>Year " + escapeHtml(String(child.schoolYear)) + " · Enter →</small>";
      list.appendChild(button);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  gate.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action], [data-child-id]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "home") panel("home");
    if (action === "open-parent") panel("parent");
    if (action === "open-child") panel("child");
    if (action === "show-register") panel("register");
    if (action === "demo") enterApplication({ mode: "demo" });
    if (button.dataset.childId) {
      try {
        message("cf-children-message", "Opening child profile...");
        const data = await api("/children/" + encodeURIComponent(button.dataset.childId) + "/session", {
          method: "POST", token: state.parentToken
        });
        enterApplication({ role: "child", accessToken: data.accessToken, child: data.child });
      } catch (error) {
        message("cf-children-message", error.message, true);
      }
    }
  });

  gate.querySelector("#cf-parent-login").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    message("cf-parent-message", "Signing in...");
    try {
      const data = await api("/auth/login", {
        body: { email: form.get("email"), password: form.get("password") }
      });
      state.parentToken = data.accessToken;
      await loadChildren();
      panel("children");
      message("cf-children-message", "Parent signed in successfully.");
    } catch (error) {
      message("cf-parent-message", error.message, true);
    }
  });

  gate.querySelector("#cf-parent-register").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    message("cf-register-message", "Creating parent account...");
    try {
      const data = await api("/auth/register", {
        body: {
          name: form.get("name"),
          email: form.get("email"),
          password: form.get("password")
        }
      });
      state.parentToken = data.accessToken;
      await loadChildren();
      panel("children");
      message("cf-children-message", "Parent account created. Now create a child profile.");
    } catch (error) {
      message("cf-register-message", error.message, true);
    }
  });

  gate.querySelector("#cf-create-child").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nickname = String(form.get("nickname") || "").trim();
    const pin = String(form.get("pin") || "");
    message("cf-children-message", "Creating child profile...");
    try {
      await api("/children", {
        method: "POST",
        token: state.parentToken,
        body: {
          nickname,
          pin,
          schoolYear: Number(form.get("schoolYear")),
          avatar: "lumi",
          helperLanguage: "en"
        }
      });
      const login = await api("/children/login", { body: { nickname, pin } });
      enterApplication({ role: "child", accessToken: login.accessToken, child: login.child });
    } catch (error) {
      message("cf-children-message", error.message, true);
    }
  });

  gate.querySelector("#cf-child-login").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    message("cf-child-message", "Checking child profile...");
    try {
      const data = await api("/children/login", {
        body: { nickname: form.get("nickname"), pin: form.get("pin") }
      });
      enterApplication({ role: "child", accessToken: data.accessToken, child: data.child });
    } catch (error) {
      message("cf-child-message", error.message, true);
    }
  });

  panel("home");
})();