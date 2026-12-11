/* =====================================================================
   LOGIQUE PRINCIPALE CURIOFUN • ENGLISHQUEST
===================================================================== */

function getTodayDateKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getYesterdayDateKey() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.getFullYear();
    const m = String(yesterday.getMonth() + 1).padStart(2, '0');
    const d = String(yesterday.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

const appState = {
    role: 'child', username: 'Explorer', avatar: '👧🏽', pet: '🐉 Sparky',
    streak: 0, stars: 0, coins: 0, level: 'Starter', cefr: 'A1',
    recommendedStartWorldId: 1, weakTopics: [], unlockedWorldIds: [1],
    completedWorldIds: [], activeWorldId: 1, currentStoryQuestion: null,
    currentWorldQuestions: [], currentWorldQuestionIndex: 0,
    worlds: [], currentLesson: null, currentExerciseSet: null,
    attemptKey: null, currentStory: null, currentPlacementResult: null
};

// Les anciens identifiants sont conservés pour les profils déjà enregistrés.
const AVATAR_CHARACTERS = [
    {
        "emoji": "👧🏽",
        "name": "Maya",
        "vibe": "Curieuse • Aventurière",
        "image": "avatar-3.webp"
    },
    {
        "emoji": "👦🏻",
        "name": "Léo",
        "vibe": "Blond • Énergique",
        "image": "avatar-1.webp"
    },
    {
        "emoji": "👧🏻",
        "name": "Chloé",
        "vibe": "Créative • Rêveuse",
        "image": "avatar-2.webp"
    },
    {
        "emoji": "👦🏾",
        "name": "Adam",
        "vibe": "Bouclé • Courageux",
        "image": "avatar-4.webp"
    },
    {
        "emoji": "🧒🏼",
        "name": "Sam",
        "vibe": "Malin • Joueur",
        "image": "avatar-6.webp"
    },
    {
        "emoji": "👧🏾",
        "name": "Noor",
        "vibe": "Souriante • Exploratrice",
        "image": "avatar-7.webp"
    },
    {
        "emoji": "👧🏼",
        "name": "Zoé",
        "vibe": "Joyeuse • Astucieuse",
        "image": "avatar-5.webp"
    }
];

function resolveAvatar(value) {
    const legacy = value === '🧒🏽' ? '🧒🏼' : value;
    return AVATAR_CHARACTERS.find(char => char.emoji === legacy || char.image === legacy || char.image.replace('.webp', '') === legacy) || AVATAR_CHARACTERS[0];
}

function avatarImage(value, size) {
    const character = resolveAvatar(value);
    return `<img class="character-image character-image--${size}" src="./assets/avatars/${character.image}" alt="" decoding="async">`;
}


const mapWorldsConfig = [
    {
        id: 1,
        key: 'prairie-soleil',
        badge: '1',
        title: 'Forêt Verte',
        icon: '🌲',
        btnClass: 'btn-emerald',
        targetView: 'view-world-hub',
        theme: 'forest',
        topic: 'animaux et nature',
        summary: 'Explore les arbres magiques, rencontre les animaux et découvre leurs noms en anglais.'
    },
    {
        id: 2,
        key: 'cascade-cristal',
        badge: '2',
        title: 'Cascade Bleue',
        icon: '💧',
        btnClass: 'btn-blue',
        targetView: 'view-world-hub',
        theme: 'waterfall',
        topic: 'couleurs et météo',
        summary: 'Traverse la rivière scintillante en répondant aux défis de couleurs et d’eau.'
    },
    {
        id: 3,
        key: 'sommets-etoiles',
        badge: '3',
        title: 'Sommets Étoilés',
        icon: '🌙',
        btnClass: 'btn-pink',
        targetView: 'view-world-hub',
        theme: 'mountains',
        topic: 'expressions orales et émotions',
        summary: 'Grimpe sous les étoiles et discute à voix haute avec Lumi.'
    },
    {
        id: 4,
        key: 'chateau-nuages',
        badge: '4',
        title: 'Château Soleil',
        icon: '👑',
        btnClass: 'btn-gold',
        targetView: 'view-world-hub',
        theme: 'castle',
        topic: 'vocabulaire complet et mini-jeux',
        summary: 'Affronte les épreuves finales et les jeux magiques au sommet des nuages.'
    }
];

async function syncProgress() {
    if (!authState.isAuthenticated || authState.role !== 'child') return null;
    try {
        const data = await learningApi.getProgress();
        applyServerDashboard(data);
        updateTopBar();
        renderWorldCards();
        renderInteractiveAdventureMap();
        return data;
    } catch (error) {
        showBanner(error.message, '⚠️');
        return null;
    }
}

function loadProgress() {
    // La progression officielle n'est jamais chargée depuis localStorage.
}

function applyServerDashboard(data = {}) {
    const stats = data.stats || {};
    appState.level = stats.englishLevel || authState.child?.englishLevel || appState.level;
    appState.streak = Number(stats.streak || 0);
    appState.stars = Number(stats.stars || 0);
    appState.coins = Number(stats.gems || 0);
    const rows = Array.isArray(data.progress) ? data.progress : [];
    appState.completedWorldIds = mapWorldsConfig
        .filter(world => rows.some(row => row.worldId === world.key && row.status === 'completed'))
        .map(world => world.id);
    if (Array.isArray(data.rewards)) appState.rewards = data.rewards;
}

function updateDailyStreakOnInteraction() {
    // Le streak est calculé et persisté par le backend, jamais par le navigateur.
    updateTopBar();
}


function updateTopBar() {
    const avatarEl = document.getElementById('top-avatar-display');
    const nameEl = document.getElementById('top-user-name');
    const streakEl = document.getElementById('top-streak');
    const starsEl = document.getElementById('top-stars');
    const coinsEl = document.getElementById('top-coins');
    if (avatarEl) avatarEl.innerHTML = avatarImage(appState.avatar, 'top');
    if (nameEl) nameEl.textContent = appState.username;
    if (streakEl) streakEl.textContent = String(appState.streak || 0);
    if (starsEl) starsEl.textContent = String(appState.stars || 0);
    if (coinsEl) coinsEl.textContent = String(appState.coins || 0);
}


function selectUserRole(role) {
    appState.role = role;
    if (typeof authState !== 'undefined') {
        authState.role = role;
    }
    updateDailyStreakOnInteraction(false);
    showBanner(role === 'parent' ? 'Mode Parent 👨‍👩‍👧' : 'Mode Enfant 🧒', '✨');
}

function showParentRegistration() {
    appState.role = 'parent';
    authState.role = 'parent';
    const box = document.getElementById('auth-extra');
    if (!box) return;

    box.innerHTML = `
        <div class="mt-4 p-5 rounded-2xl border-2 border-sky-200 bg-white/90 shadow-sm text-left">
            <div class="flex items-center justify-between gap-2 mb-3">
                <h3 class="font-game text-2xl text-sky-900">✨ Créer un compte parent</h3>
                <button type="button" class="text-sky-700 font-bold underline text-sm" onclick="document.getElementById('auth-extra').innerHTML = ''">Fermer</button>
            </div>
            <label for="register-parent-name" class="block text-sm font-bold text-slate-700 mb-1">Nom complet</label>
            <input id="register-parent-name" type="text" maxlength="80" autocomplete="name" placeholder="Votre nom"
                class="w-full p-3 rounded-xl border-2 border-sky-200 mb-3 text-slate-900">
            <label for="register-parent-email" class="block text-sm font-bold text-slate-700 mb-1">Adresse e-mail</label>
            <input id="register-parent-email" type="email" autocomplete="email" placeholder="exemple@email.com"
                class="w-full p-3 rounded-xl border-2 border-sky-200 mb-3 text-slate-900">
            <label for="register-parent-password" class="block text-sm font-bold text-slate-700 mb-1">Mot de passe</label>
            <input id="register-parent-password" type="password" minlength="8" autocomplete="new-password" placeholder="8 caractères minimum"
                class="w-full p-3 rounded-xl border-2 border-sky-200 mb-3 text-slate-900">
            <label for="register-parent-confirm" class="block text-sm font-bold text-slate-700 mb-1">Confirmer le mot de passe</label>
            <input id="register-parent-confirm" type="password" minlength="8" autocomplete="new-password" placeholder="Répéter le mot de passe"
                class="w-full p-3 rounded-xl border-2 border-sky-200 mb-4 text-slate-900">
            <p id="register-parent-feedback" class="text-sm font-bold text-rose-600 mb-3" role="alert"></p>
            <button type="button" onclick="submitParentRegistration()" class="cta-primary w-full p-3 rounded-xl font-game text-lg">
                Créer mon compte 🚀
            </button>
        </div>`;
}

async function submitParentRegistration() {
    const name = document.getElementById('register-parent-name')?.value.trim() || '';
    const email = document.getElementById('register-parent-email')?.value.trim() || '';
    const password = document.getElementById('register-parent-password')?.value || '';
    const confirmation = document.getElementById('register-parent-confirm')?.value || '';
    const feedback = document.getElementById('register-parent-feedback');

    const showError = message => {
        if (feedback) feedback.textContent = message;
        else showBanner(message, '⚠️');
    };

    if (!name || !email || !password || !confirmation) return showError('Remplis tous les champs.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('Saisis une adresse e-mail valide.');
    if (password.length < 8) return showError('Le mot de passe doit contenir au moins 8 caractères.');
    if (new TextEncoder().encode(password).length > 72) return showError('Le mot de passe est trop long.');
    if (password !== confirmation) return showError('Les deux mots de passe ne correspondent pas.');

    const submitButton = document.querySelector('#auth-extra button.cta-primary');
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = 'Création en cours…'; }

    try {
        await registerParent({ name, email, password });
        showBanner('Compte parent créé avec succès ! 🎉', '✅');
        const box = document.getElementById('auth-extra');
        if (box) box.innerHTML = '<div class="mt-4 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-900"><strong>Bienvenue sur CurioFun !</strong><p class="text-sm mt-1">Ton compte parent est prêt. Crée maintenant le profil de ton enfant.</p></div>';
        showParentChildCreation();
    } catch (error) {
        showError(error.message || 'La création du compte a échoué.');
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = 'Créer mon compte 🚀'; }
    }
}

async function startAdventureFlow() {
    const nickname = document.getElementById('input-player-name')?.value.trim() || '';
    const pin = document.getElementById('input-player-pin')?.value.trim() || '';
    try {
        if (authState.role === 'parent') {
            const email = document.getElementById('input-player-email')?.value.trim() || nickname;
            const password = document.getElementById('input-player-pass')?.value || pin;
            if (!email || !password) throw new Error('Saisis ton email et ton mot de passe.');
            await loginParent({ email, password });
            const children = await getChildren();
            if (!children.length) {
                showParentChildCreation();
                return;
            }
            showChildPicker(children);
            return;
        }
        if (!nickname || !pin) throw new Error('Saisis ton pseudo et ton PIN.');
        const session = await loginChild(nickname, pin);
        await continueChildJourney(session);
    } catch (error) {
        showBanner(error.message, '⚠️');
    }
}

async function continueChildJourney(sessionData = {}) {
    const child = sessionData.child || authState.child || {};
    appState.username = child.nickname || authState.username || 'Explorer';
    appState.avatar = child.avatar || '👧🏽';
    appState.level = child.englishLevel || 'Starter';
    authState.hasTakenTest = Boolean(child.has_taken_test);
    updateTopBar();
    // Parcours obligatoire : avatar d'abord, puis test de niveau.
    if (!child.avatar || child.avatar === 'lumi') {
        switchView('view-avatar');
        return;
    }
    if (!authState.hasTakenTest) {
        await loadPlacementQuestions();
        switchView('view-placement');
        return;
    }
    await loadExistingPlacementResult();
    await refreshWorldsFromServer();
    switchView('view-map');
}

function showChildPicker(children) {
    const box = document.getElementById('auth-extra');
    if (!box) return;
    box.innerHTML = '<h3 class="font-game text-xl mb-3">Choisis ton profil enfant</h3>' +
        children.map(child => '<button class="tile-choice tile-mint w-full mb-2" onclick="openChildSession(' + Number(child.id) + ').then(continueChildJourney).catch(e=>showBanner(e.message,\'⚠️\'))">' +
        escapeHtml(child.nickname) + ' — ' + Number(child.schoolYear) + 'e année</button>').join('');
}

function showParentChildCreation() {
    const box = document.getElementById('auth-extra');
    if (!box) return;
    box.innerHTML = '<h3 class="font-game text-xl mb-3">Créer un profil enfant</h3>' +
        '<input id="new-child-nickname" class="w-full p-3 rounded-xl border mb-2" placeholder="Pseudo enfant">' +
        '<input id="new-child-pin" class="w-full p-3 rounded-xl border mb-2" inputmode="numeric" maxlength="8" placeholder="PIN (4 à 8 chiffres)">' +
        '<select id="new-child-year" class="w-full p-3 rounded-xl border mb-3"><option value="5">5e année primaire</option><option value="6">6e année primaire</option></select>' +
        '<button class="cta-primary w-full p-3 rounded-xl" onclick="createChildFromForm()">Créer le profil</button>';
}

async function createChildFromForm() {
    try {
        const result = await createChildProfile({
            nickname: document.getElementById('new-child-nickname').value,
            pin: document.getElementById('new-child-pin').value,
            schoolYear: Number(document.getElementById('new-child-year').value),
            avatar: 'lumi', helperLanguage: 'fr'
        });
        const child = result.child || result;
        await openChildSession(child.id).then(continueChildJourney);
    } catch (error) { showBanner(error.message, '⚠️'); }
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[char]);
}


function renderCharacterAvatars() {
    const container = document.getElementById('avatar-characters-grid');
    if (!container) return;

    const colors = ['btn-orange', 'btn-emerald', 'btn-gold', 'btn-pink'];

    container.innerHTML = AVATAR_CHARACTERS.map((char, idx) => {
        const isSelected = resolveAvatar(appState.avatar).emoji === char.emoji;
        const activeRing = isSelected ? 'ring-4 ring-white scale-[1.03]' : 'opacity-95 hover:opacity-100';

        return `
            <button type="button"
                onclick="setAvatar('${char.emoji}', '${char.name}', '${char.vibe.replace(/'/g, "\\'")}')"
                aria-pressed="${isSelected}" class="btn-3d ${colors[idx % colors.length]} ${activeRing} p-3.5 flex flex-col items-center transition-all">
                <div class="character-portrait">${avatarImage(char.emoji, 'card')}</div>
                <div class="text-base font-bold mt-2">${char.name}</div>
                <div class="text-[11px] opacity-95 mt-0.5">${char.vibe}</div>
            </button>
        `;
    }).join('');
}

async function setAvatar(emoji, name, vibe = '') {
    appState.avatar = emoji;
    const avatarRecord = AVATAR_CHARACTERS.find(item => item.emoji === emoji);
    try {
        if (authState.role === 'child' && authState.child?.id) {
            await updateChildProfile(authState.child.id, { avatar: avatarRecord?.image || 'lumi' });
            authState.child.avatar = avatarRecord?.image || 'lumi';
            saveAuthSession();
        }
        updateTopBar(); renderCharacterAvatars(); renderInteractiveAdventureMap();
        showBanner('Avatar enregistré ! ' + (name || ''), '🌟');
        // Une fois l'avatar choisi, lancer immédiatement le test obligatoire.
        if (authState.role === 'child' && authState.isAuthenticated && !authState.hasTakenTest) {
            await loadPlacementQuestions();
            switchView('view-placement');
        }
    } catch (error) { showBanner(error.message, '⚠️'); }
}


function setPet(petText) {
    appState.pet = petText;
    APP_CONFIG.storageKeys.preferences && localStorage.setItem(APP_CONFIG.storageKeys.preferences, JSON.stringify({ pet: petText }));
    showBanner(petText, '🐾');
}


function renderInteractiveAdventureMap() {
    const mapBox = document.getElementById('avatar-adventure-map');
    if (!mapBox) return;
    const nodesHtml = mapWorldsConfig.map((world, index) => {
        const serverWorld = (appState.worlds || []).find(item => item.id === world.key);
        const status = serverWorld?.status || 'locked';
        const isUnlocked = status === 'unlocked' || status === 'completed';
        const isCompleted = status === 'completed';
        return '<button type="button" ' + (isUnlocked ? 'onclick="openWorld(' + world.id + ')"' : 'disabled') +
            ' class="relative z-10 flex flex-col items-center p-3 rounded-2xl border-2 text-center ' +
            (isUnlocked ? 'bg-emerald-900/90 border-amber-300' : 'bg-slate-900/80 border-slate-600 opacity-75') + '">' +
            '<span class="mb-1 text-[11px] font-bold text-emerald-200">Étape ' + (index + 1) + '</span>' +
            '<div class="text-3xl mb-1">' + (isUnlocked ? world.icon : '🔒') + '</div>' +
            '<div class="font-game text-sm text-white">' + world.title + '</div>' +
            '<div class="text-[11px] text-amber-200 mt-1">' + (isCompleted ? '⭐ Terminé' : isUnlocked ? '▶ Accessible' : '🔒 Verrouillé') + '</div></button>';
    }).join('');
    mapBox.innerHTML = '<div class="relative rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-amber-900/70 p-3 border border-amber-300/40">' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + nodesHtml + '</div></div>';
}


let PLACEMENT_TEST_QUESTIONS = [];

async function loadPlacementQuestions() {
    const container = document.getElementById('placement-test-box');
    if (container) container.textContent = 'Lumi prépare ton test de niveau…';
    try {
        const data = await learningApi.getPlacementQuestions();
        const questions = Array.isArray(data) ? data : (data.questions || []);
        PLACEMENT_TEST_QUESTIONS = questions.map((q,index) => ({
            id: q.id ?? q.questionId ?? String(index + 1),
            prompt: q.prompt || q.question || q.text || '',
            choices: (q.options || q.choices || []).map(option => typeof option === 'string' ? option : (option.label || option.text || option.value || option.id)),
            topic: q.topic || ''
        }));
        if (!PLACEMENT_TEST_QUESTIONS.length) throw new Error('Le serveur n’a renvoyé aucune question.');
        renderPlacementTest();
    } catch (error) {
        if (container) container.textContent = error.message;
        showBanner(error.message, '⚠️');
    }
}

async function loadExistingPlacementResult() {
    try {
        const data = await learningApi.getPlacementResult();
        const result = data.result || data;
        appState.currentPlacementResult = result;
        appState.level = result.level || appState.level;
        appState.cefr = result.cefr || appState.cefr;
        appState.weakTopics = Array.isArray(result.weaknesses) ? result.weaknesses : [];
        return result;
    } catch (error) {
        showBanner(error.message, '⚠️');
        return null;
    }
}

function renderPlacementTest() {
    const container = document.getElementById('placement-test-box');
    if (!container) return;

    container.innerHTML = `
        <div class="bg-emerald-950/75 border-2 border-amber-400 rounded-3xl p-5 mb-5 text-left space-y-4">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <h3 class="font-game text-xl text-amber-300">🎯 Test de Placement IA</h3>
                <span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-400 text-amber-950">
                    Niveau détecté : ${appState.level}
                </span>
            </div>
            ${PLACEMENT_TEST_QUESTIONS.map((item, index) => `
                <div class="p-3 rounded-2xl bg-emerald-900/60">
                    <p class="font-bold text-white mb-2">${index + 1}. ${item.prompt}</p>
                    <div class="flex flex-wrap gap-2">
                        ${item.choices.map(choice => `
                            <label class="inline-flex items-center gap-1.5 bg-emerald-950 px-3 py-1.5 rounded-xl cursor-pointer text-sm text-amber-100">
                                <input type="radio" name="placement_${item.id}" value="${escapeHtml(choice)}">
                                <span>${choice}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
            <button type="button" onclick="submitPlacementTest()" class="w-full btn-3d btn-gold py-3 text-lg">
                ✨ Analyser mon Niveau avec l'IA
            </button>
            <div id="placement-feedback" class="text-sm font-bold text-amber-200"></div>
        </div>
    `;
}

// Choisit le niveau et le monde de départ / déblocage à partir de l'analyse IA
async function submitPlacementTest() {
    const submitButton = document.querySelector('#placement-test-box button[onclick="submitPlacementTest()"]');
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = 'Lumi analyse tes réponses…'; }
    try {
        const answers = PLACEMENT_TEST_QUESTIONS.map(q => ({
            questionId: q.id,
            studentAnswer: document.querySelector('input[name="placement_' + CSS.escape(String(q.id)) + '"]:checked')?.value || ''
        }));
        if (answers.length !== 11 || answers.some(answer => !answer.studentAnswer)) {
            throw new Error('Réponds aux 11 questions avant de valider.');
        }
        const response = await learningApi.evaluatePlacement(answers);
        const result = response.result || response;
        appState.currentPlacementResult = result;
        appState.level = result.level || appState.level;
        appState.cefr = result.cefr || appState.cefr;
        appState.weakTopics = Array.isArray(result.weaknesses) ? result.weaknesses : [];
        authState.hasTakenTest = Boolean(result.has_taken_test ?? true);
        const feedback = document.getElementById('placement-feedback');
        if (feedback) feedback.textContent = (result.feedback || 'Ton niveau est enregistré !') + ' Tu commenceras dans la Forêt Verte.';
        await loadExistingPlacementResult();
        await refreshWorldsFromServer();
        showBanner('Test terminé ! Bienvenue dans la Forêt Verte 🌲', '🎯');
        // Le premier monde est le point de départ commun ; le niveau IA
        // déterminera la difficulté du cours généré à l'intérieur du monde.
        const firstWorld = mapWorldsConfig.find(item => item.id === 1);
        if (firstWorld && !(appState.worlds || []).some(item => item.id === firstWorld.key)) {
            appState.worlds = [...(appState.worlds || []), { id: firstWorld.key, status: 'unlocked', mastery: 0 }];
        }
        openWorld(1);
    } catch (error) {
        showBanner(error.message, '⚠️');
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = '✨ Analyser mon Niveau avec Lumi'; }
    }
}
function enterAdventureAfterPlacement() {
    const targetWorldId = 1;
    openWorld(targetWorldId);
}

function renderWorldCards() {
    const grid = document.getElementById('world-cards-grid');
    if (!grid) return;
    const resultLevel = appState.currentPlacementResult;
    const levelBanner = document.getElementById('map-level-banner');
    if (levelBanner) levelBanner.textContent = 'Niveau : ' + (appState.level || 'Starter') + ' (' + (appState.cefr || 'A1') + ') • progression synchronisée';
    grid.innerHTML = mapWorldsConfig.map((world, index) => {
        const serverWorld = (appState.worlds || []).find(item => item.id === world.key);
        const status = serverWorld?.status || 'locked';
        const unlocked = status === 'unlocked' || status === 'completed';
        const completed = status === 'completed';
        const mastery = Number(serverWorld?.mastery || 0);
        return '<article class="world-card rounded-3xl border-4 p-5 shadow-xl text-center ' + (unlocked ? 'is-unlocked' : 'is-locked opacity-70') + '">' +
            '<div class="flex justify-between"><span class="bg-amber-400 text-amber-950 font-bold px-3 py-1 rounded-full">Monde ' + world.badge + '</span><span>' + (completed ? '⭐' : unlocked ? '🔓' : '🔒') + '</span></div>' +
            '<div class="text-6xl my-4">' + (unlocked ? world.icon : '🔒') + '</div>' +
            '<h3 class="font-game font-bold text-2xl text-white">' + world.title + '</h3>' +
            '<p class="text-sm mt-2">' + world.summary + '</p>' +
            '<p class="text-xs mt-3 font-bold">' + (completed ? 'Terminé' : unlocked ? 'Accessible' : 'Verrouillé') + (serverWorld ? ' • Maîtrise : ' + mastery + '%' : '') + '</p>' +
            (unlocked ? '<button class="w-full btn-3d ' + world.btnClass + ' py-3 mt-4" onclick="openWorld(' + world.id + ')">Explorer 🚀</button>' : '') +
            '</article>';
    }).join('');
}


async function refreshWorldsFromServer() {
    if (!authState.isAuthenticated || authState.role !== 'child') return;
    try {
        const data = await learningApi.getWorlds();
        appState.worlds = Array.isArray(data.worlds) ? data.worlds : [];
        const current = appState.worlds.find(world => world.id === data.currentWorldId);
        if (current) appState.activeWorldId = mapWorldsConfig.find(world => world.key === current.id)?.id || 1;
        renderWorldCards(); renderInteractiveAdventureMap();
    } catch (error) { showBanner(error.message, '⚠️'); }
}

async function openWorld(worldId) {
    if (!authState.isAuthenticated || authState.role !== 'child') return showBanner('Connecte-toi avec ton profil enfant.', '🔐');
    if (!authState.hasTakenTest) return showBanner('Le test de niveau est obligatoire.', '🎯');
    const world = mapWorldsConfig.find(item => item.id === worldId);
    if (!world) return;
    let state = (appState.worlds || []).find(item => item.id === world.key);
    // Le monde 1 est toujours ouvert après la validation du test initial.
    if (!state && worldId === 1 && authState.hasTakenTest) {
        state = { id: world.key, status: 'unlocked', mastery: 0 };
        appState.worlds = [...(appState.worlds || []), state];
    }
    if (!state || !['unlocked', 'completed'].includes(state.status)) return showBanner('Ce monde est verrouillé par ta progression.', '🔒');
    appState.activeWorldId = worldId;
    document.body.setAttribute('data-world', world.key);
    renderWorldHub(world);
    switchView('view-world-hub');
}

function renderWorldHub(world) {
    const state = (appState.worlds || []).find(item => item.id === world.key);
    const title = document.getElementById('hub-world-title');
    const description = document.getElementById('hub-world-description');
    const kicker = document.getElementById('hub-world-kicker');
    const progress = document.getElementById('hub-world-progress');
    if (title) title.textContent = world.icon + ' ' + world.title;
    if (description) description.textContent = world.summary + ' Choisis ton activité !';
    if (kicker) kicker.textContent = 'Monde ' + world.badge + ' • ' + world.topic;
    if (progress) {
        const mastery = Math.max(0, Math.min(100, Number(state?.mastery || 0)));
        progress.innerHTML = '<div class="flex justify-between text-sm font-bold mb-2"><span>Maîtrise du monde</span><span>' + mastery + '%</span></div><div class="h-3 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full bg-emerald-500" style="width:' + mastery + '%"></div></div>';
    }
    const lumi = document.getElementById('hub-lumi-card');
    if (lumi) lumi.innerHTML = '<div class="rounded-2xl bg-amber-50 border-2 border-amber-200 p-4 flex items-center gap-3"><span class="text-4xl">🐉</span><p class="text-slate-800"><strong>Lumi :</strong> Prêt(e) à explorer ' + escapeHtml(world.title) + ' ? Tu peux apprendre, lire, parler et jouer !</p></div>';
}

async function openWorldActivity(activity) {
    const world = mapWorldsConfig.find(item => item.id === appState.activeWorldId);
    if (!world) return;
    if (activity === 'story') { switchView('view-story'); return; }
    if (activity === 'speaking') { prepareOralPromptForWorld(world); switchView('view-oral'); return; }
    if (activity === 'games') { switchView('view-games'); return; }
    switchView('view-lesson');
    if (!appState.currentLesson || appState.currentLesson.worldId !== world.key) await loadLessonForWorld(world);
    if (activity === 'practice' && appState.currentLesson?.contentId) await loadExercisesForLesson();
}
function handleWorldCardClick(worldId) {
    openWorld(worldId);
}

async function loadLessonForWorld(world) {
    const panel = document.getElementById('lesson-content');
    if (panel) panel.textContent = 'Lumi prépare ton cours personnalisé…';
    try {
        const lesson = await learningApi.getLesson(world.key);
        appState.currentLesson = lesson;
        renderLesson(lesson);
    } catch (error) {
        if (panel) panel.textContent = error.message;
    }
}

function renderLesson(lesson) {
    const panel = document.getElementById('lesson-content');
    if (!panel) return;
    const vocab = Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];
    panel.innerHTML = '<div class="text-left space-y-4"><div><span class="text-xs font-bold uppercase">Niveau ' + escapeHtml(lesson.level || appState.level) + '</span>' +
        '<h2 class="font-game text-3xl text-slate-900">' + escapeHtml(lesson.title || 'Ton cours') + '</h2></div>' +
        '<p class="text-slate-800 text-lg">' + escapeHtml(lesson.explanation || '') + '</p>' +
        '<div class="grid sm:grid-cols-2 gap-3">' + vocab.map(item => '<div class="p-3 bg-sky-50 rounded-xl"><b>' + escapeHtml(item.en) + '</b><span class="block text-sm">' + escapeHtml(item.translation) + '</span></div>').join('') + '</div>' +
        '<div><h3 class="font-bold text-xl">Exemples</h3><ul class="list-disc pl-6">' + (lesson.examples || []).map(example => '<li>' + escapeHtml(example) + '</li>').join('') + '</ul></div>' +
        '<button class="cta-primary w-full p-4 rounded-xl font-bold" onclick="loadExercisesForLesson()">Passer aux exercices ✨</button></div>';
}

async function loadExercisesForLesson() {
    const lesson = appState.currentLesson;
    if (!lesson?.contentId) return showBanner('Cours invalide. Recharge le monde.', '⚠️');
    const panel = document.getElementById('lesson-content');
    if (panel) panel.textContent = 'Lumi prépare les exercices…';
    try {
        const exercises = await learningApi.getExercises(lesson.worldId || mapWorldsConfig.find(w => w.id === appState.activeWorldId).key, lesson.contentId);
        appState.currentExerciseSet = exercises;
        appState.attemptKey = (crypto.randomUUID ? crypto.randomUUID() : 'attempt-' + Date.now() + '-' + Math.random().toString(16).slice(2));
        renderExercises(exercises);
    } catch (error) { if (panel) panel.textContent = error.message; }
}

function renderExercises(exercises) {
    const panel = document.getElementById('lesson-content');
    if (!panel) return;
    panel.innerHTML = '<div class="space-y-4 text-left"><h2 class="font-game text-2xl">🧩 À toi de jouer !</h2>' +
        (exercises.questions || []).map((q,index) => '<fieldset class="p-4 rounded-xl bg-sky-50"><legend class="font-bold">' + (index+1) + '. ' + escapeHtml(q.question) + '</legend>' +
            (q.options || []).map(opt => '<label class="block p-2 bg-white rounded-lg my-2"><input type="radio" name="exercise_' + escapeHtml(q.id) + '" value="' + escapeHtml(opt.id) + '"> ' + escapeHtml(opt.label) + '</label>').join('') +
        '</fieldset>').join('') +
        '<button class="cta-primary w-full p-4 rounded-xl" onclick="submitCurrentExercises()">Valider mes réponses</button></div>';
}

async function submitCurrentExercises() {
    const exercise = appState.currentExerciseSet;
    if (!exercise?.contentId) return;
    const answers = (exercise.questions || []).map(q => ({
        questionId: q.id,
        selectedOptionId: document.querySelector('input[name="exercise_' + CSS.escape(q.id) + '"]:checked')?.value || ''
    }));
    if (answers.some(answer => !answer.selectedOptionId)) return showBanner('Réponds à toutes les questions.', '📝');
    try {
        const result = await learningApi.submit({ contentId: exercise.contentId, attemptKey: appState.attemptKey, answers });
        const panel = document.getElementById('lesson-content');
        if (panel) panel.innerHTML = '<h2 class="font-game text-2xl">Résultat : ' + Number(result.score ?? 0) + '</h2><p>' + escapeHtml(result.feedback || 'Bravo pour tes efforts !') + '</p>' +
            (result.lumiIntervention ? '<aside class="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 mt-4"><div class="font-game text-xl">🐉 Lumi te donne un conseil</div><p>' + escapeHtml(result.lumiIntervention.message || '') + '</p><p class="font-bold mt-2">' + escapeHtml(result.lumiIntervention.example || '') + '</p></aside>' : '') +
            '<button class="cta-primary p-3 rounded-xl mt-4" onclick="completeCurrentMapWorld()">Vérifier la progression du monde</button>';
        await syncProgress(); await refreshWorldsFromServer();
    } catch (error) { showBanner(error.message, '⚠️'); }
}


function renderCurrentWorldQuestion() {
    // Les questions évaluées sont générées et affichées par renderExercises().
}


function answerWorldChapterQuestion() {
    showBanner('Les réponses sont maintenant évaluées par le serveur.', '🔐');
}


async function completeCurrentMapWorld() {
    const world = mapWorldsConfig.find(item => item.id === appState.activeWorldId);
    if (!world) return;
    try {
        const result = await learningApi.completeWorld(world.key);
        await refreshWorldsFromServer();
        if (result.nextWorldId) showBanner('Nouveau monde débloqué ! 🎉', '🌟');
        else showBanner(result.message || 'Le serveur a vérifié ta progression.', '🏆');
    } catch (error) { showBanner(error.message, '⚠️'); }
}


function switchView(id) {
    ['view-intro','view-avatar','view-placement','view-quiz','view-map','view-world-hub','view-story','view-oral','view-games','view-lesson'].forEach(view => {
        document.getElementById(view)?.classList.add('hidden');
    });
    document.getElementById(id)?.classList.remove('hidden');
    if (id === 'view-avatar') { renderCharacterAvatars(); renderInteractiveAdventureMap(); }
    if (id === 'view-placement') {
        if (authState.hasTakenTest) loadExistingPlacementResult();
        else if (!PLACEMENT_TEST_QUESTIONS.length) loadPlacementQuestions();
    }
    if (id === 'view-map') refreshWorldsFromServer();
    if (id === 'view-story') generateNewAIStory();
    if (id === 'view-games') generateAIMiniGame();
}


function showBanner(text, icon = '✨') {
    const box = document.getElementById('ui-banner-msg');
    const textEl = document.getElementById('ui-banner-text');
    const iconEl = document.getElementById('ui-banner-icon');
    if (!box || !textEl || !iconEl) return;

    textEl.textContent = text;
    iconEl.textContent = icon;
    box.classList.remove('hidden');
    clearTimeout(window.bannerTimer);
    window.bannerTimer = setTimeout(() => box.classList.add('hidden'), 2200);
}

function answerPreviewQuiz() {
    showBanner('Termine une activité pour enregistrer ta progression avec Lumi.', '📚');
}

function addPreviewStreak() {
    showBanner('Ton streak est calculé automatiquement par le serveur.', '🔥');
}


function speakPreview(text) {
    if (typeof speakEnglish === 'function') {
        speakEnglish(text);
    } else if ('speechSynthesis' in window) {
        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = 'en-US';
            utter.rate = 0.9;
            window.speechSynthesis.speak(utter);
        } catch (err) {}
    }
    showBanner(`🔊 ${text}`, '🔊');
}

// Short story générée par Groq + question de compréhension cohérente avec l'histoire
async function renderInteractiveStoryText(storyText, vocabulary) {
    const words = Array.isArray(vocabulary) ? vocabulary : [];
    const parts = String(storyText || '').split(/(\s+)/);
    return parts.map(part => {
        if (!part || /^\s+$/.test(part)) return part;
        const normalized = part.toLowerCase().replace(/^[^a-z]+|[^a-z']+$/gi, '');
        const index = words.findIndex(item => String(item.en || item.word || '').toLowerCase() === normalized);
        if (index < 0) return escapeHtml(part);
        return '<button type="button" class="story-word" onclick="showStoryWordTranslation(' + index + ')">' + escapeHtml(part) + '</button>';
    }).join('');
}

async function generateNewAIStory() {
    const rawEl = document.getElementById('story-english-raw');
    const box = document.getElementById('story-comprehension-box');
    const vocabularyBox = document.getElementById('story-vocabulary');
    const world = mapWorldsConfig.find(item => item.id === appState.activeWorldId);
    if (!world) return;
    if (rawEl) rawEl.textContent = 'Lumi prépare une histoire adaptée à ce monde…';
    if (box) box.textContent = '';
    if (vocabularyBox) vocabularyBox.textContent = '';
    try {
        const result = await learningApi.getStory(world.key);
        appState.currentStory = result;
        appState.storyAttemptKey = (crypto.randomUUID ? crypto.randomUUID() : 'story-' + Date.now());
        const storyText = result.story || result.content || result.text || result.english || '';
        const title = document.getElementById('story-title');
        const emoji = document.getElementById('story-visual-emoji');
        if (title) title.textContent = result.title || ('Une aventure dans ' + world.title);
        if (emoji) emoji.textContent = world.icon;
        if (rawEl) rawEl.innerHTML = renderInteractiveStoryText(storyText || 'L’histoire arrive bientôt !', Array.isArray(result.vocabulary) ? result.vocabulary : []);
        const vocab = Array.isArray(result.vocabulary) ? result.vocabulary : [];
        if (vocabularyBox) vocabularyBox.innerHTML = vocab.map((item,index) =>
            '<button type="button" class="story-word px-3 py-1 rounded-full bg-white/80" onclick="showStoryWordTranslation(' + index + ')">' + escapeHtml(item.en || item.word || '') + '</button>'
        ).join('');
        if (box) {
            const questions = Array.isArray(result.questions) ? result.questions.slice(0,3) : [];
            box.innerHTML = questions.map((q,index) =>
                '<fieldset class="p-4 rounded-xl bg-white/90 border border-sky-200 text-left my-3"><legend class="font-bold">' + (index+1) + '. ' + escapeHtml(q.question || '') + '</legend>' +
                (q.options || []).map(option => '<label class="block p-2 rounded-lg my-1 bg-sky-50"><input type="radio" name="story_' + escapeHtml(q.id) + '" value="' + escapeHtml(option.id || option.label) + '"> ' + escapeHtml(option.label) + '</label>').join('') + '</fieldset>'
            ).join('') + (questions.length ? '<button type="button" onclick="submitStoryComprehension()" class="cta-primary w-full p-3 rounded-xl font-bold">Valider mes réponses</button>' : '<p class="text-sm text-slate-600">Les questions de compréhension seront bientôt disponibles.</p>');
        }
        if (storyText) speakPreview(storyText);
    } catch (error) {
        if (rawEl) rawEl.textContent = error.message;
        showBanner(error.message, '⚠️');
    }
}

function showStoryWordTranslation(index) {
    const item = appState.currentStory?.vocabulary?.[index];
    if (!item) return;
    showBanner((item.en || item.word || '') + ' : ' + (item.translation || item.fr || 'Traduction indisponible'), '💡');
}

async function submitStoryComprehension() {
    const story = appState.currentStory;
    if (!story?.contentId) return showBanner('Cette histoire ne permet pas encore de soumettre les réponses.', 'ℹ️');
    const questions = (story.questions || []).slice(0,3);
    const answers = questions.map(q => ({
        questionId: q.id,
        selectedOptionId: document.querySelector('input[name="story_' + CSS.escape(q.id) + '"]:checked')?.value || ''
    }));
    if (questions.length !== 3 || answers.some(answer => !answer.selectedOptionId)) return showBanner('Réponds aux trois questions avant de valider.', '📝');
    try {
        const result = await learningApi.submit({ contentId: story.contentId, attemptKey: appState.storyAttemptKey, answers });
        const box = document.getElementById('story-comprehension-box');
        if (box) box.insertAdjacentHTML('beforeend', '<div class="rounded-xl bg-emerald-50 p-4 mt-3"><strong>Résultat : ' + Number(result.score ?? 0) + '</strong><p>' + escapeHtml(result.feedback || result.explanation || 'Bravo pour tes efforts !') + '</p></div>');
        await syncProgress();
        await refreshWorldsFromServer();
    } catch (error) { showBanner(error.message, '⚠️'); }
}

function answerStoryComprehension() { submitStoryComprehension(); }

function prepareOralPromptForWorld(world) {
    const promptEl = document.getElementById('oral-prompt');
    const mascotEl = document.getElementById('lumi-mascot-large');
    if (mascotEl) {
        mascotEl.classList.add('text-9xl', 'scale-110', 'transition-transform');
    }
    if (promptEl && world) {
        promptEl.textContent = `"Welcome to ${world.title}! Let's speak in English!"`;
    }
}

function updateSpeechBubbleNearLumi(spokenText, lumiReply) {
    const promptEl = document.getElementById('oral-prompt');
    let bubbleEl = document.getElementById('lumi-speech-bubble');

    if (!bubbleEl && promptEl && promptEl.parentElement) {
        bubbleEl = document.createElement('div');
        bubbleEl.id = 'lumi-speech-bubble';
        bubbleEl.className = 'mt-3 inline-block px-5 py-2.5 rounded-3xl bg-amber-100 text-emerald-950 font-game font-bold text-lg border-3 border-amber-400 shadow-lg';
        promptEl.parentElement.appendChild(bubbleEl);
    }

    if (bubbleEl) {
        bubbleEl.textContent = `🗣️ ${appState.username} : "${spokenText}"`;
    }
    if (promptEl) {
        promptEl.textContent = `"${lumiReply}"`;
    }
}

function startOralVoiceExchange() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return showBanner('La reconnaissance vocale n’est pas disponible sur ce navigateur.', '⚠️');
    try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.onresult = async event => {
            const transcript = event.results?.[0]?.[0]?.transcript?.trim();
            if (!transcript) return showBanner('Aucune parole reconnue. Réessaie.', '🎙️');
            try {
                const world = mapWorldsConfig.find(item => item.id === appState.activeWorldId);
                const result = await learningApi.practice(world.key, transcript);
                const reply = result.reply || 'Good try! Keep speaking English.';
                updateSpeechBubbleNearLumi(transcript, reply);
                speakPreview(reply);
            } catch (error) { showBanner(error.message, '⚠️'); }
        };
        recognition.onerror = () => showBanner('Le microphone n’a pas pu reconnaître ta voix. Vérifie les autorisations et réessaie.', '🎙️');
        recognition.start();
        showBanner('Écoute en cours… parle en anglais !', '🎙️');
    } catch (_) { showBanner('Impossible de démarrer le microphone.', '⚠️'); }
}


async function generateAIMiniGame() {
    const grid = document.getElementById('mini-memory-grid');
    if (grid) grid.textContent = 'Les mini-jeux adaptatifs seront proposés par le contenu du monde.';
}


function initMiniMemoryGame() {
    generateAIMiniGame();
}

document.addEventListener('DOMContentLoaded', async function () {
    loadAuthSession();
    renderCharacterAvatars();
    renderInteractiveAdventureMap();
    renderWorldCards();
    if (authState.isAuthenticated && authState.role === 'child') {
        appState.username = authState.username;
        appState.avatar = authState.child?.avatar || appState.avatar;
        appState.level = authState.child?.englishLevel || appState.level;
        authState.hasTakenTest = Boolean(authState.child?.has_taken_test);
        updateTopBar();
        if (authState.hasTakenTest) {
            await syncProgress();
            await refreshWorldsFromServer();
            switchView('view-map');
        } else {
            await loadPlacementQuestions();
            switchView('view-placement');
        }
    }
});