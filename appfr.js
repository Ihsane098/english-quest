/* =====================================================================
   LOGIQUE PRINCIPALE CURIOFUN • ENGLISHQUEST
===================================================================== */

const STORAGE_KEY_CURIOFUN =
    (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.storageKeys && APP_CONFIG.storageKeys.progress)
        ? APP_CONFIG.storageKeys.progress
        : 'curiofun_progress_v1';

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
    role: 'child',
    username: 'Lina',
    avatar: '👧🏽',
    pet: '🐉 Sparky',
    streak: 1,
    lastActiveDate: getTodayDateKey(),
    stars: 6,
    coins: 80,
    level: 'Débutant (5e • 6e)',
    recommendedStartWorldId: 1,
    weakTopics: ['animaux', 'couleurs'],
    unlockedWorldIds: [1],
    completedWorldIds: [],
    activeWorldId: 1,
    currentStoryQuestion: null,
    currentWorldQuestions: [],
    currentWorldQuestionIndex: 0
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
        targetView: 'view-story',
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
        targetView: 'view-quiz',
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
        targetView: 'view-oral',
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
        targetView: 'view-games',
        topic: 'vocabulaire complet et mini-jeux',
        summary: 'Affronte les épreuves finales et les jeux magiques au sommet des nuages.'
    }
];

function syncProgress() {
    try {
        localStorage.setItem(STORAGE_KEY_CURIOFUN, JSON.stringify(appState));

        if (
            typeof APP_CONFIG !== 'undefined' &&
            APP_CONFIG.backendBaseUrl &&
            APP_CONFIG.endpoints &&
            APP_CONFIG.endpoints.progressSync
        ) {
            const headers = { 'Content-Type': 'application/json' };
            if (typeof authState !== 'undefined' && authState.token) {
                headers['Authorization'] = `Bearer ${authState.token}`;
            }

            fetch(`${APP_CONFIG.backendBaseUrl}${APP_CONFIG.endpoints.progressSync}`, {
                method: 'POST',
                headers,
                body: JSON.stringify(appState)
            }).catch(() => {});
        }
    } catch (err) {}
}

function loadProgress() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CURIOFUN);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved && typeof saved === 'object') {
            Object.assign(appState, saved);
        }
    } catch (err) {}
}

function updateDailyStreakOnInteraction(notifyIncrease = false) {
    const today = getTodayDateKey();
    const yesterday = getYesterdayDateKey();

    if (!appState.lastActiveDate) {
        appState.streak = 1;
        appState.lastActiveDate = today;
    } else if (appState.lastActiveDate === today) {
        if (!appState.streak || appState.streak < 1) {
            appState.streak = 1;
        }
    } else if (appState.lastActiveDate === yesterday) {
        appState.streak = (appState.streak || 0) + 1;
        appState.lastActiveDate = today;
        if (notifyIncrease) {
            showBanner(`🔥 Flamme ${appState.streak} jours ! Continue comme ça !`, '🔥');
        }
    } else {
        appState.streak = 1;
        appState.lastActiveDate = today;
    }

    updateTopBar();
    syncProgress();
}

function updateTopBar() {
    const avatarEl = document.getElementById('top-avatar-display');
    const nameEl = document.getElementById('top-user-name');
    const streakEl = document.getElementById('top-streak');
    const starsEl = document.getElementById('top-stars');
    const coinsEl = document.getElementById('top-coins');

    if (avatarEl) avatarEl.innerHTML = avatarImage(appState.avatar, 'top');
    if (nameEl) nameEl.textContent = appState.username;
    if (streakEl) streakEl.textContent = appState.streak;
    if (starsEl) starsEl.textContent = appState.stars;
    if (coinsEl) coinsEl.textContent = appState.coins;
}

function selectUserRole(role) {
    appState.role = role;
    if (typeof authState !== 'undefined') {
        authState.role = role;
    }
    updateDailyStreakOnInteraction(false);
    showBanner(role === 'parent' ? 'Mode Parent 👨‍👩‍👧' : 'Mode Enfant 🧒', '✨');
}

async function startAdventureFlow() {
    updateDailyStreakOnInteraction(false);

    const nameInput = document.getElementById('input-player-name');
    const passInput = document.getElementById('input-player-pass');
    const nameVal = nameInput ? nameInput.value.trim() : '';
    const passVal = passInput ? passInput.value.trim() : '';

    if (nameVal) {
        appState.username = nameVal;
    }

    try {
        if (typeof loginUser === 'function') {
            await loginUser(appState.username, passVal);
        }
    } catch (err) {}

    updateTopBar();
    syncProgress();
    showBanner(`Bienvenue ${appState.username} ! 🚀`, '✨');
    switchView('view-avatar');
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

function setAvatar(emoji, name, vibe = '') {
    updateDailyStreakOnInteraction(false);
    appState.avatar = emoji;
    if (name) {
        appState.username = name;
    }
    updateTopBar();
    syncProgress();
    renderCharacterAvatars();
    renderInteractiveAdventureMap();
    showBanner(`${name}${vibe ? ' • ' + vibe : ''}`, '🌟');
}

function setPet(petText) {
    updateDailyStreakOnInteraction(false);
    appState.pet = petText;
    syncProgress();
    showBanner(petText, '🐾');
}

function renderInteractiveAdventureMap() {
    const mapBox = document.getElementById('avatar-adventure-map');
    if (!mapBox) return;

    const nodesHtml = mapWorldsConfig.map((world, index) => {
        const isUnlocked = appState.unlockedWorldIds.includes(world.id);
        const isCompleted = appState.completedWorldIds.includes(world.id);
        const isCurrent = appState.activeWorldId === world.id;

        return `
            <button type="button"
                onclick="${isUnlocked ? `openWorld(${world.id})` : `showBanner('🔒 Termine le test ou le chapitre précédent !', '🔒')`}"
                class="relative z-10 flex flex-col items-center p-3 rounded-2xl border-2 transition-all text-center ${
                    isUnlocked
                        ? 'bg-emerald-900/90 border-amber-300 hover:-translate-y-1 cursor-pointer shadow-lg'
                        : 'bg-slate-900/80 border-slate-600 opacity-75 cursor-not-allowed'
                }">
                ${isCurrent ? `
                    <span class="mb-1 text-xs font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-amber-950">
                        ${avatarImage(appState.avatar, 'map')} Ici
                    </span>
                ` : `
                    <span class="mb-1 text-[11px] font-bold text-emerald-200">
                        Étape ${index + 1}
                    </span>
                `}
                <div class="text-3xl mb-1">${isUnlocked ? world.icon : '🔒'}</div>
                <div class="font-game text-sm text-white leading-tight">${world.title}</div>
                <div class="text-[11px] text-amber-200 mt-0.5">
                    ${isCompleted ? '⭐ Terminé' : (isUnlocked ? '▶ Accessible' : '🔒 Verrouillé')}
                </div>
            </button>
        `;
    }).join('');

    mapBox.innerHTML = `
        <div class="relative rounded-2xl overflow-hidden bg-gradient-to-r from-emerald-900 via-teal-900 to-amber-900/70 p-3 sm:p-4 border border-amber-300/40">
            <svg viewBox="0 0 800 90" preserveAspectRatio="none" class="hidden sm:block w-full h-7 mb-1" aria-hidden="true">
                <path d="M 90 55 Q 240 10 310 50 T 510 45 T 710 55"
                    fill="none" stroke="#fbbf24" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round" />
            </svg>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                ${nodesHtml}
            </div>
        </div>
    `;
}

// Test de niveau IA avant l'entrée dans les mondes
const PLACEMENT_TEST_QUESTIONS = [
    {
        id: 'q1',
        topic: 'animaux',
        prompt: 'Comment dit-on « chat » en anglais ?',
        choices: ['Cat', 'Dog', 'Bird'],
        correct: 'Cat'
    },
    {
        id: 'q2',
        topic: 'couleurs',
        prompt: 'Quelle couleur correspond à « Green » ?',
        choices: ['Vert', 'Rouge', 'Jaune'],
        correct: 'Vert'
    },
    {
        id: 'q3',
        topic: 'phrases et actions',
        prompt: 'Que signifie « She jumps over the river » ?',
        choices: ['Elle saute au-dessus de la rivière', 'Elle dort dans la forêt', 'Elle mange une pomme'],
        correct: 'Elle saute au-dessus de la rivière'
    }
];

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
                                <input type="radio" name="placement_${item.id}" value="${choice}" ${index === 0 && choice === 'Cat' ? 'checked' : ''}>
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
function applyPlacementLevelToAdventure(correctCount, weakTopics, aiLevelLabel) {
    let startWorldId = 1;
    let normalizedLevel = 'Débutant (Monde 1 • Forêt Verte)';
    let unlocked = [1];

    if (correctCount >= 3 || (aiLevelLabel && aiLevelLabel.toLowerCase().includes('avanc'))) {
        startWorldId = 3;
        normalizedLevel = 'Avancé (Départ Monde 3 • Sommets Étoilés)';
        unlocked = [1, 2, 3];
    } else if (correctCount === 2 || (aiLevelLabel && aiLevelLabel.toLowerCase().includes('interm'))) {
        startWorldId = 2;
        normalizedLevel = 'Intermédiaire (Départ Monde 2 • Cascade Bleue)';
        unlocked = [1, 2];
    } else {
        startWorldId = 1;
        normalizedLevel = 'Débutant (Départ Monde 1 • Forêt Verte)';
        unlocked = [1];
    }

    appState.level = normalizedLevel;
    appState.recommendedStartWorldId = startWorldId;
    appState.activeWorldId = startWorldId;
    appState.unlockedWorldIds = Array.from(new Set([...appState.unlockedWorldIds, ...unlocked]));
    appState.weakTopics = weakTopics.length ? weakTopics : ['vocabulaire général'];
}

async function submitPlacementTest() {
    updateDailyStreakOnInteraction(false);

    const answers = PLACEMENT_TEST_QUESTIONS.map(q => {
        const selected = document.querySelector(`input[name="placement_${q.id}"]:checked`);
        const userAnswer = selected ? selected.value : '';
        return {
            topic: q.topic,
            prompt: q.prompt,
            userAnswer,
            expectedAnswer: q.correct,
            isCorrect: userAnswer === q.correct
        };
    });

    const correctCount = answers.filter(a => a.isCorrect).length;
    const detectedWeak = answers.filter(a => !a.isCorrect).map(a => a.topic);

    const fallbackAnalysis = {
        level: correctCount >= 3 ? 'Avancé' : (correctCount === 2 ? 'Intermédiaire' : 'Débutant'),
        weakTopics: detectedWeak.length ? detectedWeak : ['vocabulaire anglais'],
        advice: detectedWeak.length
            ? `Points faibles repérés : ${detectedWeak.join(', ')}. Le parcours va renforcer ces thèmes.`
            : 'Très bon niveau ! Tu peux démarrer plus loin sur la carte.'
    };

    const prompt = `Analyse les réponses de ${appState.username} au test d'anglais : ${JSON.stringify(answers)}.
Réponds uniquement en JSON valide : {"level":"Débutant|Intermédiaire|Avancé","weakTopics":["..."],"advice":"..."}`;

    const analysis = (typeof callAIModelJSON === 'function')
        ? await callAIModelJSON(prompt, null, fallbackAnalysis)
        : fallbackAnalysis;

    applyPlacementLevelToAdventure(
        correctCount,
        Array.isArray(analysis.weakTopics) ? analysis.weakTopics : fallbackAnalysis.weakTopics,
        analysis.level || fallbackAnalysis.level
    );

    appState.stars += correctCount;
    appState.coins += correctCount * 10;

    updateTopBar();
    syncProgress();
    renderWorldCards();
    renderInteractiveAdventureMap();

    const startWorld = mapWorldsConfig.find(w => w.id === appState.recommendedStartWorldId) || mapWorldsConfig[0];
    const feedbackEl = document.getElementById('placement-feedback');
    if (feedbackEl) {
        feedbackEl.textContent = `📊 ${appState.level} • Monde conseillé : ${startWorld.icon} ${startWorld.title} • Points faibles : ${appState.weakTopics.join(', ')}. ${analysis.advice || fallbackAnalysis.advice}`;
    }

    showBanner(`Niveau validé : ${startWorld.title} ${startWorld.icon}`, '🎯');
}

function enterAdventureAfterPlacement() {
    const targetWorldId = appState.recommendedStartWorldId || appState.activeWorldId || 1;
    openWorld(targetWorldId);
}

function renderWorldCards() {
    const grid = document.getElementById('world-cards-grid');
    if (!grid) return;

    const levelBanner = document.getElementById('map-level-banner');
    const startWorld = mapWorldsConfig.find(w => w.id === appState.recommendedStartWorldId) || mapWorldsConfig[0];
    if (levelBanner) {
        levelBanner.textContent = `Niveau : ${appState.level} • Monde assigné : ${startWorld.icon} ${startWorld.title} • À renforcer : ${appState.weakTopics.join(', ')}`;
    }

    grid.innerHTML = mapWorldsConfig.map(w => {
        const isUnlocked = appState.unlockedWorldIds.includes(w.id);
        const isCompleted = appState.completedWorldIds.includes(w.id);

        return `
            <div onclick="handleWorldCardClick(${w.id})"
                class="world-card ${isUnlocked ? 'is-unlocked cursor-pointer hover:-translate-y-1.5' : 'is-locked cursor-not-allowed'} transition-all duration-200 rounded-3xl border-4 p-5 shadow-xl flex flex-col justify-between text-center">
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="bg-amber-400 text-amber-950 font-game font-bold text-sm px-3 py-0.5 rounded-full">Monde ${w.badge}</span>
                        <span class="text-xl">${isUnlocked ? (isCompleted ? '⭐⭐⭐' : '🔓') : '🔒'}</span>
                    </div>

                    <div class="relative w-24 h-24 mx-auto my-3 rounded-3xl bg-emerald-950/50 border-3 border-amber-300 flex items-center justify-center text-6xl">
                        <span>${w.icon}</span>
                        ${!isUnlocked ? `
                            <div class="absolute inset-0 rounded-3xl bg-slate-950/70 flex items-center justify-center text-4xl">
                                🔒
                            </div>
                        ` : ''}
                    </div>

                    <h3 class="font-game font-bold text-2xl text-white">${w.title}</h3>
                    <p class="text-xs sm:text-sm text-emerald-100 mt-2 leading-snug">${w.summary}</p>
                </div>

                <div class="mt-5">
                    ${isUnlocked
                        ? `<button type="button" onclick="event.stopPropagation(); openWorld(${w.id});" class="w-full btn-3d ${w.btnClass} py-3 text-base">Jouer 🚀</button>`
                        : `<div class="w-full py-2.5 rounded-2xl bg-slate-800 text-amber-300 font-game text-sm">🔒 Verrouillé</div>`
                    }
                </div>
            </div>
        `;
    }).join('');
}

async function openWorld(worldId) {
    updateDailyStreakOnInteraction(false);

    const world = mapWorldsConfig.find(w => w.id === worldId);
    if (!world) return;

    if (!appState.unlockedWorldIds.includes(worldId)) {
        showBanner('🔒 Passe le test de niveau ou termine le chapitre précédent !', '🔒');
        return;
    }

    appState.activeWorldId = worldId;
    document.body.setAttribute('data-world', world.key);
    syncProgress();
    showBanner(`${world.icon} ${world.title} (${world.topic})`, '🌍');

    await loadWorldChapterQuestions(world);

    if (world.id === 1) {
        switchView('view-story');
        generateNewAIStory();
    } else if (world.id === 3) {
        switchView('view-oral');
        prepareOralPromptForWorld(world);
    } else if (world.id === 4) {
        switchView('view-games');
        await generateAIMiniGame();
    } else {
        switchView('view-quiz');
    }
}

function handleWorldCardClick(worldId) {
    openWorld(worldId);
}

async function loadWorldChapterQuestions(world) {
    const weakFocus = (appState.weakTopics && appState.weakTopics.length)
        ? appState.weakTopics.join(', ')
        : 'vocabulaire de base';

    const fallbackQuestions = [
        {
            question: `Dans ${world.title} (${world.topic}), que signifie « Tree » ?`,
            emoji: '🌲',
            options: [
                { label: '🌳 Arbre', isCorrect: true, topic: 'nature' },
                { label: '🌊 Rivière', isCorrect: false, topic: 'nature' },
                { label: '⭐ Étoile', isCorrect: false, topic: 'espace' }
            ]
        },
        {
            question: `Quel mot anglais correspond à « Bleu » pour ${appState.username} ?`,
            emoji: '💧',
            options: [
                { label: '💙 Blue', isCorrect: true, topic: 'couleurs' },
                { label: '💚 Green', isCorrect: false, topic: 'couleurs' },
                { label: '🧡 Orange', isCorrect: false, topic: 'couleurs' }
            ]
        }
    ];

    const prompt = `Tu es un professeur d'anglais ludique pour un enfant francophone de 10 ans (${appState.username}, niveau ${appState.level}).
Monde actuel : "${world.title}" (${world.topic}).
Points faibles à renforcer : ${weakFocus}.
Génère un objet JSON avec la clé "questions" contenant 2 questions à choix multiples adaptées :
{"questions":[{"question":"...","emoji":"...","options":[{"label":"...","isCorrect":true,"topic":"..."},{"label":"...","isCorrect":false,"topic":"..."},{"label":"...","isCorrect":false,"topic":"..."}]}]}`;

    const aiData = (typeof callAIModelJSON === 'function')
        ? await callAIModelJSON(prompt, null, { questions: fallbackQuestions })
        : { questions: fallbackQuestions };

    const list = Array.isArray(aiData.questions) && aiData.questions.length
        ? aiData.questions
        : fallbackQuestions;

    appState.currentWorldQuestions = list;
    appState.currentWorldQuestionIndex = 0;
    renderCurrentWorldQuestion();
}

function renderCurrentWorldQuestion() {
    const qEmoji = document.getElementById('quiz-emoji');
    const qTitle = document.getElementById('quiz-question');
    const qOptions = document.getElementById('quiz-options');
    const questions = appState.currentWorldQuestions;

    if (!questions || !questions.length || !qTitle || !qOptions) return;

    const current = questions[appState.currentWorldQuestionIndex % questions.length];
    if (qEmoji && current.emoji) qEmoji.textContent = current.emoji;
    qTitle.textContent = current.question;

    const btnColors = ['btn-orange', 'btn-emerald', 'btn-blue'];
    qOptions.innerHTML = (current.options || []).map((opt, idx) => `
        <button type="button"
            onclick="answerWorldChapterQuestion(${Boolean(opt.isCorrect)}, '${String(opt.topic || 'vocabulaire').replace(/'/g, "\\'")}')"
            class="btn-3d ${btnColors[idx % btnColors.length]} py-4 px-2 text-lg sm:text-xl leading-tight">
            ${opt.label}
        </button>
    `).join('');
}

function answerWorldChapterQuestion(isCorrect, topic = 'vocabulaire') {
    updateDailyStreakOnInteraction(false);

    if (isCorrect) {
        appState.stars += 2;
        appState.coins += 15;
        appState.weakTopics = (appState.weakTopics || []).filter(t => t.toLowerCase() !== topic.toLowerCase());
        updateTopBar();
        syncProgress();
        showBanner('Bravo ! +2 ⭐ +15 🪙', '🌟');
        appState.currentWorldQuestionIndex += 1;
        renderCurrentWorldQuestion();
    } else {
        if (!appState.weakTopics.includes(topic)) {
            appState.weakTopics.push(topic);
        }
        syncProgress();
        showBanner(`On renforce « ${topic} » ensemble ! 💡`, '🎯');
    }
}

function completeCurrentMapWorld() {
    updateDailyStreakOnInteraction(false);

    if (!appState.completedWorldIds.includes(appState.activeWorldId)) {
        appState.completedWorldIds.push(appState.activeWorldId);
        appState.stars += 3;
        appState.coins += 25;
        updateTopBar();
    }

    const nextWorldId = appState.activeWorldId + 1;
    if (nextWorldId <= mapWorldsConfig.length && !appState.unlockedWorldIds.includes(nextWorldId)) {
        appState.unlockedWorldIds.push(nextWorldId);
        appState.activeWorldId = nextWorldId;
        const nextWorld = mapWorldsConfig.find(w => w.id === nextWorldId);
        if (nextWorld) {
            document.body.setAttribute('data-world', nextWorld.key);
            showBanner(`🔓 ${nextWorld.title} débloqué !`, '🎉');
        }
    } else {
        showBanner('🏆 Tous les mondes ouverts !', '👑');
    }

    syncProgress();
    renderWorldCards();
    renderInteractiveAdventureMap();
}

function switchView(id) {
    updateDailyStreakOnInteraction(false);

    ['view-intro', 'view-avatar', 'view-placement', 'view-quiz', 'view-map', 'view-story', 'view-oral', 'view-games'].forEach(v => {
        const el = document.getElementById(v);
        if (el) el.classList.add('hidden');
    });
    const target = document.getElementById(id);
    if (target) target.classList.remove('hidden');

    if (id === 'view-avatar') {
        renderCharacterAvatars();
        renderInteractiveAdventureMap();
    }
    if (id === 'view-placement') {
        renderPlacementTest();
    }
    if (id === 'view-quiz' && !appState.currentWorldQuestions.length) {
        const activeWorld = mapWorldsConfig.find(w => w.id === appState.activeWorldId) || mapWorldsConfig[0];
        loadWorldChapterQuestions(activeWorld);
    }
    if (id === 'view-map') renderWorldCards();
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

function answerPreviewQuiz(isCorrect) {
    updateDailyStreakOnInteraction(false);
    if (isCorrect) {
        appState.stars += 1;
        appState.coins += 10;
        updateTopBar();
        syncProgress();
        showBanner('Cat = 🐱 +1 ⭐', '🌟');
    } else {
        if (!appState.weakTopics.includes('animaux')) {
            appState.weakTopics.push('animaux');
        }
        syncProgress();
        showBanner('Cat = 🐱 ! On renforce les animaux 💡', '💡');
    }
}

function addPreviewStreak() {
    appState.streak += 1;
    appState.lastActiveDate = getTodayDateKey();
    updateTopBar();
    syncProgress();
    showBanner(`Flamme ${appState.streak} ! 🔥`, '🔥');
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
async function generateNewAIStory() {
    updateDailyStreakOnInteraction(false);

    const weakFocus = (appState.weakTopics && appState.weakTopics.length)
        ? appState.weakTopics.join(', ')
        : 'animaux et nature';

    const fallbackStory = {
        emoji: '🦊🌲',
        english: 'A little fox jumps in the green forest!',
        words: [
            { en: 'A little fox', fr: 'Un petit renard' },
            { en: 'jumps', fr: 'saute' },
            { en: 'in the green forest!', fr: 'dans la forêt verte !' }
        ],
        comprehensionQuestion: {
            question: 'Que fait le petit renard dans l’histoire ?',
            options: [
                { label: 'Il saute dans la forêt verte', isCorrect: true },
                { label: 'Il conduit une voiture', isCorrect: false }
            ],
            topic: 'compréhension & forêt'
        }
    };

    const prompt = `Génère une courte histoire en anglais (1 à 2 phrases simples) pour ${appState.username} (${appState.level}) en renforçant : ${weakFocus}.
Réponds uniquement en JSON valide :
{"emoji":"🦊🌲","english":"...","words":[{"en":"...","fr":"..."}],"comprehensionQuestion":{"question":"...","options":[{"label":"...","isCorrect":true},{"label":"...","isCorrect":false}],"topic":"..."}}`;

    const story = (typeof callAIModelJSON === 'function')
        ? await callAIModelJSON(prompt, null, fallbackStory)
        : fallbackStory;

    const emojiEl = document.getElementById('story-visual-emoji');
    const rawEl = document.getElementById('story-english-raw');
    const lineEl = document.getElementById('story-interactive-line');

    if (emojiEl) emojiEl.textContent = story.emoji || fallbackStory.emoji;
    if (rawEl) rawEl.textContent = story.english || fallbackStory.english;

    const wordsList = Array.isArray(story.words) && story.words.length ? story.words : fallbackStory.words;
    if (lineEl) {
        lineEl.innerHTML = wordsList.map(w =>
            `<span class="vocab-word" onclick="showBanner('🇫🇷 ${String(w.fr).replace(/'/g, "\\'")}', '💡')">${w.en}</span>`
        ).join(' ');
    }

    const cq = story.comprehensionQuestion || fallbackStory.comprehensionQuestion;
    appState.currentStoryQuestion = cq;

    const qBox = document.getElementById('story-comprehension-box');
    if (qBox && cq) {
        qBox.innerHTML = `
            <div class="p-4 rounded-2xl bg-emerald-950/75 border-2 border-amber-300 text-center">
                <p class="font-game text-lg text-amber-300 mb-3">❓ ${cq.question}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${(cq.options || []).map((opt, idx) => `
                        <button type="button"
                            onclick="answerStoryComprehension(${Boolean(opt.isCorrect)}, '${String(cq.topic || 'compréhension').replace(/'/g, "\\'")}')"
                            class="btn-3d ${idx === 0 ? 'btn-emerald' : 'btn-orange'} py-3 px-4 text-base">
                            ${opt.label}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    speakPreview(story.english || fallbackStory.english);
}

function answerStoryComprehension(isCorrect, topic = 'compréhension') {
    updateDailyStreakOnInteraction(false);
    if (isCorrect) {
        appState.stars += 2;
        appState.coins += 15;
        updateTopBar();
        syncProgress();
        showBanner('Super compréhension ! +2 ⭐', '📖');
    } else {
        if (!appState.weakTopics.includes(topic)) {
            appState.weakTopics.push(topic);
        }
        syncProgress();
        showBanner('Relis bien l’histoire et réessaie ! 💡', '🔍');
    }
}

const lumiConversationHistory = [];

function prepareOralPromptForWorld(world) {
    const promptEl = document.getElementById('oral-prompt');
    const mascotEl = document.getElementById('lumi-mascot-large');
    if (mascotEl) mascotEl.classList.add('text-9xl', 'scale-110', 'transition-transform');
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
    if (bubbleEl) bubbleEl.textContent = `🗣️ ${appState.username} : "${spokenText}"`;
    if (promptEl) promptEl.textContent = lumiReply;
}

async function requestLumiGroqReply(message) {
    if (typeof APP_CONFIG === 'undefined' || !APP_CONFIG.backendBaseUrl || !APP_CONFIG.endpoints?.lumiChat) {
        throw new Error("Backend Lumi non configuré. Lance le backend local.");
    }

    const headers = { 'Content-Type': 'application/json' };
    if (typeof authState !== 'undefined' && authState.token) {
        headers.Authorization = `Bearer ${authState.token}`;
    }

    const response = await fetch(`${APP_CONFIG.backendBaseUrl}${APP_CONFIG.endpoints.lumiChat}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            message,
            history: lumiConversationHistory.slice(-8)
        })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.message || `Erreur Lumi API (${response.status})`);
    }
    if (typeof data.reply !== 'string' || !data.reply.trim()) {
        throw new Error("Lumi a envoyé une réponse vide.");
    }

    lumiConversationHistory.push(
        { role: 'user', content: message },
        { role: 'assistant', content: data.reply.trim() }
    );
    if (lumiConversationHistory.length > 8) {
        lumiConversationHistory.splice(0, lumiConversationHistory.length - 8);
    }
    return data.reply.trim();
}

function startOralVoiceExchange() {
    updateDailyStreakOnInteraction(false);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const promptEl = document.getElementById('oral-prompt');
    const mascotEl = document.getElementById('lumi-mascot-large');
    if (mascotEl) mascotEl.classList.add('text-9xl', 'scale-110', 'transition-transform');

    if (!SpeechRecognition) {
        if (promptEl) promptEl.textContent = "La reconnaissance vocale n'est pas disponible. Utilise Google Chrome et autorise le microphone.";
        showBanner("Microphone non pris en charge", "🎙️");
        return;
    }

    try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            if (promptEl) promptEl.textContent = "I'm listening... Speak in English!";
            showBanner("Lumi t'écoute !", "🎙️");
        };

        recognition.onresult = async (event) => {
            const spoken = event.results?.[0]?.[0]?.transcript?.trim();
            if (!spoken) {
                if (promptEl) promptEl.textContent = "I didn't hear you. Please try again!";
                return;
            }

            updateSpeechBubbleNearLumi(spoken, "Lumi réfléchit... ✨");
            try {
                const reply = await requestLumiGroqReply(spoken);
                updateSpeechBubbleNearLumi(spoken, reply);
                speakPreview(reply);
            } catch (error) {
                if (promptEl) promptEl.textContent = "Je n'arrive pas à joindre Lumi pour le moment. Vérifie que le backend et Groq fonctionnent.";
                showBanner(error.message || "Lumi est momentanément indisponible.", "⚠️");
            }
        };

        recognition.onerror = (event) => {
            const message = event.error === 'not-allowed'
                ? "Autorise le microphone dans les paramètres du navigateur."
                : "Je n'ai pas bien entendu. Réessaie, s'il te plaît.";
            if (promptEl) promptEl.textContent = message;
            showBanner(message, "🎙️");
        };

        recognition.start();
    } catch (error) {
        if (promptEl) promptEl.textContent = "Impossible de démarrer le microphone. Réessaie.";
        showBanner("Microphone indisponible", "⚠️");
    }
}

async function generateAIMiniGame() {
    const grid = document.getElementById('mini-memory-grid');
    if (!grid) return;

    const weakFocus = (appState.weakTopics && appState.weakTopics.length)
        ? appState.weakTopics.join(', ')
        : 'vocabulaire anglais';

    const fallbackPairs = [
        ['🐱', 'Cat'],
        ['🐶', 'Dog'],
        ['🌲', 'Tree'],
        ['⭐', 'Star']
    ];

    const prompt = `Génère 4 paires de cartes mémoire en anglais pour ${appState.username} (${appState.level}) autour de : ${weakFocus}.
Réponds uniquement en JSON valide : {"pairs":[["🐱","Cat"],["🐶","Dog"],["🌲","Tree"],["⭐","Star"]]}`;

    const aiGame = (typeof callAIModelJSON === 'function')
        ? await callAIModelJSON(prompt, null, { pairs: fallbackPairs })
        : { pairs: fallbackPairs };

    const pairs = Array.isArray(aiGame.pairs) && aiGame.pairs.length >= 4
        ? aiGame.pairs.slice(0, 4)
        : fallbackPairs;

    const cards = pairs.flat().sort(() => Math.random() - 0.5);
    grid.className = 'grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto';

    grid.innerHTML = cards.map((label, idx) => {
        const themes = [
            'from-amber-400 to-orange-500 border-amber-200 text-slate-950',
            'from-emerald-400 to-teal-600 border-emerald-200 text-white',
            'from-sky-400 to-indigo-600 border-sky-200 text-white',
            'from-fuchsia-400 to-rose-500 border-fuchsia-200 text-white'
        ];
        const cardStyle = themes[idx % themes.length];

        return `
            <button type="button"
                onclick="updateDailyStreakOnInteraction(false); this.textContent='${String(label).replace(/'/g, "\\'")}'; this.className='rounded-3xl border-3 bg-gradient-to-br ${cardStyle} h-24 px-2 font-game font-bold text-xl shadow-xl transition-transform duration-200 scale-105'; showBanner('${String(label).replace(/'/g, "\\'")}', '✨')"
                class="rounded-3xl border-3 border-amber-300 bg-gradient-to-br from-emerald-900 to-slate-900 hover:from-amber-500 hover:to-orange-600 text-amber-300 hover:text-white h-24 px-2 font-game font-bold text-2xl shadow-xl transition-all duration-200 flex items-center justify-center">
                ✦
            </button>
        `;
    }).join('');
}

function initMiniMemoryGame() {
    generateAIMiniGame();
}

document.addEventListener('DOMContentLoaded', function () {
    if (typeof loadAuthSession === 'function') {
        loadAuthSession();
    }
    loadProgress();

    if (typeof authState !== 'undefined' && authState.isAuthenticated && authState.username) {
        appState.username = authState.username;
    }

    updateDailyStreakOnInteraction(false);
    const activeWorld = mapWorldsConfig.find(w => w.id === appState.activeWorldId) || mapWorldsConfig[0];
    document.body.setAttribute('data-world', activeWorld.key);
    renderCharacterAvatars();
    renderInteractiveAdventureMap();
    renderPlacementTest();
    renderWorldCards();
    initMiniMemoryGame();
});