/* CurioFun — authentification réelle parent / enfant */
const authState = {
    isAuthenticated: false,
    userId: null,
    role: null,
    username: '',
    accessToken: '',
    parent: null,
    child: null,
    hasTakenTest: false
};

function loadAuthSession() {
    try {
        const saved = JSON.parse(sessionStorage.getItem(APP_CONFIG.storageKeys.auth) || 'null');
        if (saved && saved.accessToken && saved.role) Object.assign(authState, saved, { isAuthenticated: true });
    } catch (_) {
        sessionStorage.removeItem(APP_CONFIG.storageKeys.auth);
    }
}

function saveAuthSession() {
    const { accessToken, role, userId, username, parent, child, hasTakenTest } = authState;
    sessionStorage.setItem(APP_CONFIG.storageKeys.auth, JSON.stringify({
        accessToken, role, userId, username, parent, child, hasTakenTest
    }));
}

function clearAuthSession() {
    Object.assign(authState, {
        isAuthenticated: false, userId: null, role: null, username: '',
        accessToken: '', parent: null, child: null, hasTakenTest: false
    });
    sessionStorage.removeItem(APP_CONFIG.storageKeys.auth);
}

function setAccessSession(data, role) {
    if (!data || typeof data.accessToken !== 'string' || !data.accessToken) {
        throw new Error('Le serveur n’a pas retourné accessToken. Connexion refusée.');
    }
    authState.accessToken = data.accessToken;
    authState.role = role;
    authState.isAuthenticated = true;
    if (role === 'parent') {
        authState.parent = data.parent || data;
        authState.userId = authState.parent.id || null;
        authState.username = authState.parent.name || '';
    } else {
        authState.child = data.child || data;
        authState.userId = authState.child.id || null;
        authState.username = authState.child.nickname || '';
        authState.hasTakenTest = Boolean(authState.child.has_taken_test);
    }
    saveAuthSession();
    return authState;
}

async function registerParent({ name, email, password }) {
    const data = await apiRequest(APP_CONFIG.endpoints.register, {
        method: 'POST', auth: false, body: { name, email, password }
    });
    setAccessSession(data, 'parent');
    return data;
}

async function loginParent({ email, password }) {
    const data = await apiRequest(APP_CONFIG.endpoints.login, {
        method: 'POST', auth: false, body: { email, password }
    });
    setAccessSession(data, 'parent');
    return data;
}

async function getParentProfile() {
    return apiRequest(APP_CONFIG.endpoints.parentProfile);
}

async function updateParentProfile(name) {
    return apiRequest(APP_CONFIG.endpoints.parentProfile, { method: 'PATCH', body: { name } });
}

async function changeParentPassword(currentPassword, newPassword) {
    return apiRequest(APP_CONFIG.endpoints.parentPassword, {
        method: 'PATCH', body: { currentPassword, newPassword }
    });
}

async function getChildren() {
    const data = await apiRequest(APP_CONFIG.endpoints.children);
    return Array.isArray(data.children) ? data.children : [];
}

async function createChildProfile({ nickname, pin, schoolYear, avatar = 'lumi', helperLanguage = 'fr' }) {
    if (!/^\d{4,8}$/.test(String(pin))) throw new Error('Le PIN doit contenir entre 4 et 8 chiffres.');
    if (![5, 6].includes(Number(schoolYear))) throw new Error('Choisis la 5e ou la 6e année primaire.');
    return apiRequest(APP_CONFIG.endpoints.children, {
        method: 'POST',
        body: { nickname: String(nickname).trim(), pin: String(pin), schoolYear: Number(schoolYear), avatar, helperLanguage }
    });
}

async function loginChild(nickname, pin) {
    if (!/^\d{4,8}$/.test(String(pin))) throw new Error('Le PIN doit contenir entre 4 et 8 chiffres.');
    const data = await apiRequest(APP_CONFIG.endpoints.childLogin, {
        method: 'POST', auth: false, body: { nickname: String(nickname).trim(), pin: String(pin) }
    });
    setAccessSession(data, 'child');
    return data;
}

async function openChildSession(childId) {
    const data = await apiRequest(APP_CONFIG.endpoints.childSession(childId), { method: 'POST' });
    setAccessSession(data, 'child');
    return data;
}

async function updateChildProfile(childId, changes) {
    return apiRequest(APP_CONFIG.endpoints.child(childId), { method: 'PATCH', body: changes });
}

async function updateChildPin(childId, newPin) {
    if (!/^\d{4,8}$/.test(String(newPin))) throw new Error('Le PIN doit contenir entre 4 et 8 chiffres.');
    return apiRequest(APP_CONFIG.endpoints.childPin(childId), { method: 'PATCH', body: { newPin: String(newPin) } });
}

/* Compatibilité avec les anciens boutons : aucun mode local de secours. */
async function loginUser(username, password = '') {
    if (authState.role === 'parent') return loginParent({ email: username, password });
    return loginChild(username, password);
}

function logoutUser() {
    clearAuthSession();
    showBanner('Déconnecté 👋', '🔐');
    if (typeof switchView === 'function') switchView('view-intro');
}
