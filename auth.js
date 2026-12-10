/* =====================================================================
   AUTHENTIFICATION & SESSION UTILISATEUR (ENFANT / PARENT)
===================================================================== */
const authState = {
    isAuthenticated: false,
    userId: null,
    role: 'child',
    username: 'Lina',
    token: ''
};

function loadAuthSession() {
    try {
        const raw = localStorage.getItem(APP_CONFIG.storageKeys.auth);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved && saved.username) {
            Object.assign(authState, saved);
        }
    } catch (err) {}
}

function saveAuthSession() {
    try {
        localStorage.setItem(APP_CONFIG.storageKeys.auth, JSON.stringify(authState));
    } catch (err) {}
}

function selectUserRole(role) {
    authState.role = role;
    if (typeof appState !== 'undefined') appState.role = role;
    showBanner(role === 'parent' ? 'Profil Parent 👨‍👩‍👧' : 'Profil Enfant 🧒', '✨');
}

async function loginUser(usernameInput, passwordInput = '') {
    const cleanName = (usernameInput || '').trim() || 'Lina';
    authState.isAuthenticated = true;
    authState.username = cleanName;
    authState.userId = 'user_' + cleanName.toLowerCase().replace(/\s+/g, '_');

    // Connexion au backend si configuré dans config.js
    if (APP_CONFIG.backendBaseUrl && APP_CONFIG.endpoints.authLogin) {
        try {
            const res = await fetch(`${APP_CONFIG.backendBaseUrl}${APP_CONFIG.endpoints.authLogin}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: cleanName,
                    password: passwordInput,
                    role: authState.role
                })
            });
            if (res.ok) {
                const data = await res.json();
                if (data.token) authState.token = data.token;
                if (data.userId) authState.userId = data.userId;
            }
        } catch (err) {
            // Repli local automatique si le serveur n'est pas encore démarré
        }
    }

    if (typeof appState !== 'undefined') {
        appState.username = authState.username;
        appState.role = authState.role;
    }

    saveAuthSession();
    return authState;
}

function logoutUser() {
    authState.isAuthenticated = false;
    authState.token = '';
    try {
        localStorage.removeItem(APP_CONFIG.storageKeys.auth);
    } catch (err) {}
    showBanner('Déconnecté 👋', '🔐');
    if (typeof switchView === 'function') switchView('view-intro');
}