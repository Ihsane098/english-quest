(() => {
  const gate = document.getElementById('entry-gate');
  const app = document.getElementById('curiofun-app');
  const content = document.getElementById('entry-content');
  const title = document.getElementById('entry-title');
  const subtitle = document.getElementById('entry-subtitle');
  const feedback = document.getElementById('auth-feedback');
  let parentToken = null;
  let parentAccount = null;
  const API = (window.CURIOFUN_CONFIG?.API_BASE_URL || '').replace(/\/$/, '');

  function message(text, success = false) {
    feedback.textContent = text || '';
    feedback.classList.toggle('success', success);
  }

  function goBack() {
    message('');
    title.textContent = 'Play & Explore';
    subtitle.textContent = 'Choose your space';
    content.innerHTML = `
      <div class="role-grid">
        <button class="role-card role-parent" type="button" data-role="parent">
          <span class="role-icon">👨‍👩‍👧</span>
          <strong>Parent</strong>
          <small>Profiles &amp; PIN</small>
          <span class="role-arrow">↗</span>
        </button>
        <button class="role-card role-child" type="button" data-role="child">
          <span class="role-icon">🧒</span>
          <strong>Explorer</strong>
          <small>Start Quest</small>
          <span class="role-arrow">↗</span>
        </button>
      </div>
      <p class="entry-privacy">🔒 Safe Space</p>
    `;
  }

  function panel(markup) {
    content.innerHTML = `<div class="auth-panel">${markup}</div>`;
  }

  function backButton() {
    return `<button class="auth-back" type="button" data-action="back">←</button>`;
  }

  function apiReady() {
    if (!API || API.includes('YOUR-CURIOFUN-BACKEND')) {
      message('⚙️ API URL not set (config.js)');
      return false;
    }
    return true;
  }

  async function request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (options.token) headers.Authorization = `Bearer ${options.token}`;
    const response = await fetch(`${API}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || data.message || `Error ${response.status}`);
    return data;
  }

  function showParentForm(mode = 'login') {
    message('');
    title.textContent = mode === 'signup' ? '✨ Sign Up' : '👨‍👩‍👧 Parent';
    subtitle.textContent = mode === 'signup' ? 'New account' : 'Sign in';
    panel(`
      <form id="parent-auth-form" class="auth-form">
        ${mode === 'signup' ? `<label>Name<input name="name" autocomplete="name" required maxlength="80"></label>` : ''}
        <label>Email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
        <label>Password<input name="password" type="password" autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" required minlength="8"></label>
        <button class="auth-primary" type="submit">${mode === 'signup' ? 'Create →' : 'Log in →'}</button>
      </form>
      <button class="auth-link" type="button" data-action="switch-${mode}">
        ${mode === 'signup' ? 'Have account? Log in' : 'New? Create account'}
      </button>
      ${backButton()}
    `);

    document.getElementById('parent-auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!apiReady()) return;
      const form = new FormData(e.currentTarget);
      const btn = e.currentTarget.querySelector('button[type=submit]');
      btn.disabled = true;
      message('⏳...');
      try {
        const payload = { email: String(form.get('email')).trim(), password: form.get('password') };
        let data;
        if (mode === 'signup') {
          payload.name = String(form.get('name')).trim();
          data = await request('/auth/register', { method: 'POST', body: payload });
        } else {
          data = await request('/auth/login', { method: 'POST', body: payload });
        }
        parentToken = data.access_token || data.token;
        parentAccount = data.parent || data.user || { email: payload.email };
        if (!parentToken) throw new Error('Missing token');
        showParentDashboard();
      } catch (err) {
        message(err.message);
        btn.disabled = false;
      }
    });
  }

  async function showParentDashboard() {
    title.textContent = '👨‍👩‍👧 Family';
    subtitle.textContent = escapeHtml(parentAccount?.email || 'Parent');
    panel(`
      <form id="child-create-form" class="auth-form">
        <label>Nickname<input name="nickname" required maxlength="24"></label>
        <label>Avatar
          <select name="avatar">
            <option value="🦊">🦊</option>
            <option value="🐼">🐼</option>
            <option value="🐯">🐯</option>
            <option value="🐸">🐸</option>
          </select>
        </label>
        <label>Grade
          <select name="schoolYear" required>
            <option value="5">5e</option>
            <option value="6">6e</option>
          </select>
        </label>
        <label>PIN<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" required></label>
        <button class="auth-primary" type="submit">＋ Add</button>
      </form>
      <div id="child-list" class="child-list">⏳...</div>
      <button class="auth-back" data-action="logout-parent" type="button">⏏ Logout</button>
    `);

    document.getElementById('child-create-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const btn = e.currentTarget.querySelector('button');
      btn.disabled = true;
      try {
        await request('/children', {
          method: 'POST',
          token: parentToken,
          body: {
            nickname: String(f.get('nickname')).trim(),
            avatar: f.get('avatar'),
            pin: f.get('pin'),
            schoolYear: Number(f.get('schoolYear'))
          }
        });
        message('✓ Added', true);
        await loadChildren();
        e.currentTarget.reset();
      } catch (err) {
        message(err.message);
      } finally {
        btn.disabled = false;
      }
    });

    await loadChildren();
  }

  async function loadChildren() {
    const list = document.getElementById('child-list');
    if (!list) return;
    try {
      const data = await request('/children', { token: parentToken });
      const children = Array.isArray(data) ? data : (data.children || []);
      list.innerHTML = children.length
        ? children
            .map(
              (c) => `
              <button class="child-choice" type="button" data-child-id="${escapeAttr(c.id)}">
                <span class="child-avatar">${escapeHtml(c.avatar || '🦊')}</span>
                <span>
                  <strong>${escapeHtml(c.nickname || 'Explorer')}</strong>
                  <small>${escapeHtml(c.level || 'A1')}</small>
                </span>
                <span>→</span>
              </button>`
            )
            .join('')
        : '—';
      list.querySelectorAll('[data-child-id]').forEach((btn) =>
        btn.addEventListener('click', () => enterChild(btn.dataset.childId))
      );
    } catch (err) {
      list.textContent = err.message;
    }
  }

  async function enterChild(id) {
    try {
      const data = await request(`/children/${encodeURIComponent(id)}/session`, {
        method: 'POST',
        token: parentToken,
        body: {}
      });
      launchApp(data);
    } catch (err) {
      message(err.message);
    }
  }

  function showChildLogin() {
    message('');
    title.textContent = '🧒 Explorer';
    subtitle.textContent = 'Nickname + PIN';
    panel(`
      <form id="child-login-form" class="auth-form">
        <label>Nickname<input name="nickname" required maxlength="24" autocomplete="username"></label>
        <label>PIN<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" required></label>
        <button class="auth-primary" type="submit">▶ Play</button>
      </form>
      ${backButton()}
    `);

    document.getElementById('child-login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!apiReady()) return;
      const f = new FormData(e.currentTarget);
      const btn = e.currentTarget.querySelector('button');
      btn.disabled = true;
      message('⏳...');
      try {
        const data = await request('/children/login', {
          method: 'POST',
          body: { nickname: String(f.get('nickname')).trim(), pin: f.get('pin') }
        });
        launchApp(data);
      } catch (err) {
        message(err.message);
        btn.disabled = false;
      }
    });
  }

  function launchApp(data) {
    window.CURIOFUN_SESSION = {
      accessToken: data.access_token || data.token || null,
      profile: data.child || data.profile || data
    };
    gate.hidden = true;
    app.hidden = false;
    document.body.classList.remove('cf-entry-active');
    const profile = window.CURIOFUN_SESSION.profile;
    if (!profile.has_taken_test && typeof window.startLevelTest === 'function') {
      window.startLevelTest();
    }
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/`/g, '&#96;');
  }

  document.addEventListener('click', (e) => {
    const roleBtn = e.target.closest('[data-role]');
    if (roleBtn) {
      if (roleBtn.dataset.role === 'parent') showParentForm('login');
      else showChildLogin();
      return;
    }
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'back') goBack();
    else if (action === 'switch-login') showParentForm('signup');
    else if (action === 'switch-signup') showParentForm('login');
    else if (action === 'logout-parent') {
      parentToken = null;
      parentAccount = null;
      goBack();
    }
  });
})();