const HELPER_TRANSLATIONS = {
  fr: {
    nav_home: 'Accueil',
    nav_test: 'Niveau',
    nav_adventure: 'Mondes',
    nav_drills: 'Express',
    nav_trophies: 'Trophées',
    nav_style: 'Style',
    step1: '🌐 Langue',
    step2: '📝 Test',
    step3: '🚪 Portes',
    praise_words: ['Bravo !', 'Super !', 'Génial !', 'Top !', 'Champion !'],
    translate_btn: '🌐 Indice'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_test: 'المستوى',
    nav_adventure: 'العوالم',
    nav_drills: 'سريع',
    nav_trophies: 'الأوسمة',
    nav_style: 'المظهر',
    step1: '🌐 اللغة',
    step2: '📝 اختبار',
    step3: '🚪 الأبواب',
    praise_words: ['برافو!', 'أحسنت!', 'رائع!', 'ممتاز!', 'بطل!'],
    translate_btn: '🌐 تلميح'
  },
  es: {
    nav_home: 'Inicio',
    nav_test: 'Nivel',
    nav_adventure: 'Mundos',
    nav_drills: 'Exprés',
    nav_trophies: 'Trofeos',
    nav_style: 'Estilo',
    step1: '🌐 Idioma',
    step2: '📝 Test',
    step3: '🚪 Puertas',
    praise_words: ['¡Bravo!', '¡Genial!', '¡Súper!', '¡Top!', '¡Crack!'],
    translate_btn: '🌐 Pista'
  },
  en: {
    nav_home: 'Home',
    nav_test: 'Level',
    nav_adventure: 'Worlds',
    nav_drills: 'Drills',
    nav_trophies: 'Trophies',
    nav_style: 'Style',
    step1: '🌐 Lang',
    step2: '📝 Test',
    step3: '🚪 Gates',
    praise_words: ['Bravo!', 'Awesome!', 'Super!', 'Great!', 'Star!'],
    translate_btn: '🌐 Hint'
  }
};

const LEVEL_PROFILES = {
  starter: { id: 'starter', label: 'A1', badge: '🌱', color: '#10B981', xpMultiplier: 1 },
  explorer: { id: 'explorer', label: 'A1+', badge: '🧭', color: '#00A8CC', xpMultiplier: 1.25 },
  adventurer: { id: 'adventurer', label: 'A2', badge: '⚡', color: '#F97316', xpMultiplier: 1.5 }
};

const PLACEMENT_QUESTIONS = [
  {
    id: 'p1',
    skill: '👋 Greet',
    question: '"Good ______, teacher!"',
    hint: {
      fr: 'morning = matin',
      ar: 'morning = الصباح',
      es: 'morning = mañana',
      en: 'Morning time'
    },
    choices: ['morning', 'elephant', 'quickly'],
    answer: 0,
    points: 1
  },
  {
    id: 'p2',
    skill: '🌊 Nature',
    question: 'Salt water giant?',
    hint: {
      fr: 'Ocean = océan',
      ar: 'Ocean = محيط',
      es: 'Ocean = océano',
      en: 'Deep blue water'
    },
    choices: ['Forest', 'Ocean', 'Mountain'],
    answer: 1,
    points: 1
  },
  {
    id: 'p3',
    skill: '⏳ Past',
    question: '"Yesterday, Leo ______ home."',
    hint: {
      fr: 'go → went',
      ar: 'go → went',
      es: 'go → went',
      en: 'Past of go'
    },
    choices: ['go', 'goes', 'went'],
    answer: 2,
    points: 2
  },
  {
    id: 'p4',
    skill: '📍 Place',
    question: '"Key is ______ the tree."',
    hint: {
      fr: 'under = sous',
      ar: 'under = تحت',
      es: 'under = bajo',
      en: 'Below position'
    },
    choices: ['under', 'brightly', 'happy'],
    answer: 0,
    points: 2
  }
];

const WORLDS_DATA = [
  {
    id: 1,
    slug: 'whispering-woods',
    name: 'Whispering Woods',
    theme: 'valley',
    badge: '🌿',
    sceneArt: ['🌲', '🍄', '🦋', '🌻', '🐿️'],
    doorName: 'Oceanic Gate',
    requiredGems: 2,
    unlocked: true,
    challengesByLevel: {
      starter: [
        {
          id: 'w1-s1',
          icon: '🐶',
          title: 'Pet Sound',
          prompt: '"Woof!" 🐾',
          hint: { fr: 'A dog = chien', ar: 'A dog = كلب', es: 'A dog = perro', en: 'Barks' },
          choices: ['A dog', 'A fish', 'A bird'],
          answer: 0,
          gems: 1,
          xp: 50
        },
        {
          id: 'w1-s2',
          icon: '🍃',
          title: 'Spring Leaf',
          prompt: 'Leaf color? 🌿',
          hint: { fr: 'Green = vert', ar: 'Green = أخضر', es: 'Green = verde', en: 'Emerald' },
          choices: ['Blue', 'Green', 'Red'],
          answer: 1,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-s3',
          icon: '🏃',
          title: 'Fast Move',
          prompt: 'Fast feet? 💨',
          hint: { fr: 'Run = courir', ar: 'Run = يركض', es: 'Run = correr', en: 'Sprint' },
          choices: ['Sleep', 'Run', 'Read'],
          answer: 1,
          gems: 1,
          xp: 70
        }
      ],
      explorer: [
        {
          id: 'w1-e1',
          icon: '🐿️',
          title: 'Tree Leap',
          prompt: 'Squirrel can ______.',
          hint: { fr: 'jump = sauter', ar: 'jump = يقفز', es: 'jump = saltar', en: 'Leap' },
          choices: ['jump', 'swim', 'drive'],
          answer: 0,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-e2',
          icon: '🌅',
          title: 'Daytime',
          prompt: '"______ the morning"',
          hint: { fr: 'in the morning', ar: 'in the morning', es: 'in the morning', en: 'Use "in"' },
          choices: ['in', 'on', 'at'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w1-e3',
          icon: '🔔',
          title: 'Opposite',
          prompt: 'Quiet ↔ ______',
          hint: { fr: 'noisy = bruyant', ar: 'noisy = صاخب', es: 'noisy = ruidoso', en: 'Loud' },
          choices: ['noisy', 'soft', 'tiny'],
          answer: 0,
          gems: 1,
          xp: 80
        }
      ],
      adventurer: [
        {
          id: 'w1-a1',
          icon: '🗺️',
          title: 'Treasure Map',
          prompt: '"She ______ a map."',
          hint: { fr: 'find → found', ar: 'find → found', es: 'find → found', en: 'Past of find' },
          choices: ['found', 'finded', 'finding'],
          answer: 0,
          gems: 1,
          xp: 75
        },
        {
          id: 'w1-a2',
          icon: '✨',
          title: 'Word Clue',
          prompt: '"Curious" = ?',
          hint: { fr: 'curieux', ar: 'فضولي', es: 'curioso', en: 'Eager to know' },
          choices: ['Eager to know', 'Sleepy', 'Hungry'],
          answer: 0,
          gems: 1,
          xp: 85
        },
        {
          id: 'w1-a3',
          icon: '🌉',
          title: 'River Path',
          prompt: '"Walk ______ the bridge"',
          hint: { fr: 'across = à travers', ar: 'across = عبر', es: 'across = a través', en: 'Cross over' },
          choices: ['across', 'underneath', 'inside'],
          answer: 0,
          gems: 1,
          xp: 95
        }
      ]
    }
  },
  {
    id: 2,
    slug: 'coral-sea',
    name: 'Coral Sea',
    theme: 'ocean',
    badge: '🌊',
    sceneArt: ['🐠', '🐙', '🪸', '🐚', '🐬'],
    doorName: 'Ember Gate',
    requiredGems: 2,
    unlocked: false,
    challengesByLevel: {
      starter: [
        {
          id: 'w2-s1',
          icon: '🐬',
          title: 'Sea Friend',
          prompt: 'Ocean + fins? 🌊',
          hint: { fr: 'A dolphin = dauphin', ar: 'A dolphin = دولفين', es: 'A dolphin = delfín', en: 'Ocean mammal' },
          choices: ['A dolphin', 'A horse', 'A cat'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w2-s2',
          icon: '🌧️',
          title: 'Weather',
          prompt: 'Rain drops = ______',
          hint: { fr: 'rainy = pluvieux', ar: 'rainy = ممطر', es: 'rainy = lluvioso', en: 'Umbrella weather' },
          choices: ['rainy', 'sunny', 'snowy'],
          answer: 0,
          gems: 1,
          xp: 80
        }
      ],
      explorer: [
        {
          id: 'w2-e1',
          icon: '🗼',
          title: 'Lighthouse',
          prompt: '"Look ______ the light!"',
          hint: { fr: 'Look at', ar: 'Look at', es: 'Look at', en: 'Look + at' },
          choices: ['at', 'to', 'with'],
          answer: 0,
          gems: 1,
          xp: 80
        },
        {
          id: 'w2-e2',
          icon: '🐋',
          title: 'Whale Size',
          prompt: 'Big whale = ______',
          hint: { fr: 'Huge = immense', ar: 'Huge = ضخم', es: 'Huge = enorme', en: 'Giant' },
          choices: ['Huge', 'Small', 'Quiet'],
          answer: 0,
          gems: 1,
          xp: 90
        }
      ],
      adventurer: [
        {
          id: 'w2-a1',
          icon: '⛵',
          title: 'Sail Boat',
          prompt: '"While we ______..."',
          hint: { fr: 'were sailing', ar: 'were sailing', es: 'were sailing', en: 'Past continuous' },
          choices: ['were sailing', 'sail', 'sails'],
          answer: 0,
          gems: 1,
          xp: 95
        },
        {
          id: 'w2-a2',
          icon: '💡',
          title: 'Night Light',
          prompt: '"Beacon" = ?',
          hint: { fr: 'lumière guide', ar: 'ضوء إرشادي', es: 'luz guía', en: 'Guiding light' },
          choices: ['Guiding light', 'Barrel', 'Sand'],
          answer: 0,
          gems: 1,
          xp: 105
        }
      ]
    }
  },
  {
    id: 3,
    slug: 'ember-peak',
    name: 'Ember Peak',
    theme: 'summit',
    badge: '☀️',
    sceneArt: ['☀️', '💎', '⭐', '🦅', '🏔️'],
    doorName: 'Grand Summit',
    requiredGems: 0,
    unlocked: false,
    challengesByLevel: {
      starter: [
        {
          id: 'w3-s1',
          icon: '⭐',
          title: 'Night Sky',
          prompt: 'Moon + ______ 🌙',
          hint: { fr: 'stars = étoiles', ar: 'stars = نجوم', es: 'stars = estrellas', en: 'Twinkling lights' },
          choices: ['stars', 'shoes', 'tables'],
          answer: 0,
          gems: 1,
          xp: 90
        }
      ],
      explorer: [
        {
          id: 'w3-e1',
          icon: '🦊',
          title: 'Plural',
          prompt: '2 ______ 🦊🦊',
          hint: { fr: 'fox → foxes', ar: 'fox → foxes', es: 'fox → foxes', en: 'Add -es' },
          choices: ['foxes', 'foxs', 'foxies'],
          answer: 0,
          gems: 1,
          xp: 100
        }
      ],
      adventurer: [
        {
          id: 'w3-a1',
          icon: '💎',
          title: 'Crystal Key',
          prompt: '"If you ______ it..."',
          hint: { fr: 'bring (présent)', ar: 'bring', es: 'bring (presente)', en: 'Present simple' },
          choices: ['bring', 'brought', 'bringing'],
          answer: 0,
          gems: 1,
          xp: 120
        }
      ]
    }
  }
];

const EXPRESS_ENGLISH_DRILLS = [
  {
    id: 'ex-en-1',
    icon: '🔑',
    tag: 'VOCAB',
    title: 'Door Key',
    prompt: 'Unlock door? 🚪',
    hint: { fr: 'A key = clé', ar: 'A key = مفتاح', es: 'A key = llave', en: 'In the lock' },
    choices: ['A key', 'A spoon', 'A pillow'],
    answer: 0,
    xp: 45,
    gems: 1
  },
  {
    id: 'ex-en-2',
    icon: '💬',
    tag: 'GRAMMAR',
    title: 'Team Pronoun',
    prompt: '"Mia & I" → ______',
    hint: { fr: 'We = nous', ar: 'We = نحن', es: 'We = nosotros', en: 'Group + me' },
    choices: ['We', 'He', 'It'],
    answer: 0,
    xp: 50,
    gems: 1
  },
  {
    id: 'ex-en-3',
    icon: '⚖️',
    tag: 'MEANING',
    title: 'Ancient ↔ ?',
    prompt: 'Opposite of "ancient"?',
    hint: { fr: 'Modern = moderne', ar: 'Modern = حديث', es: 'Modern = moderno', en: 'New era' },
    choices: ['Modern', 'Heavy', 'Loud'],
    answer: 0,
    xp: 55,
    gems: 1
  }
];

const FOX_STYLES = [
  { id: 'turquoise', name: 'Turquoise', capColor: '#00B4D8', bandColor: '#FFBE0B' },
  { id: 'coral', name: 'Coral', capColor: '#FF6B35', bandColor: '#FFFBEB' },
  { id: 'emerald', name: 'Emerald', capColor: '#10B981', bandColor: '#FDE047' },
  { id: 'violet', name: 'Berry', capColor: '#8B5CF6', bandColor: '#F472B6' }
];

const state = {
  page: 'accueil',
  selectedWorldId: 1,
  helperLang: 'fr',
  englishLevel: 'starter',
  hasTakenTest: false,
  testIndex: 0,
  testScore: 0,
  testSelectedChoice: null,
  testFinishedSummary: null,
  worlds: JSON.parse(JSON.stringify(WORLDS_DATA)),
  completedIds: [],
  xp: 80,
  gems: 1,
  streak: 3,
  selectedFoxStyleId: 'turquoise',
  activeChallenge: null,
  chosenOption: null,
  showHintInModal: false,
  doorOpening: false,
  bannerNotice: '🦊 Ready!'
};

let praiseTimer = null;

function playCheerSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.09 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.09);
      osc.stop(ctx.currentTime + idx * 0.09 + 0.26);
    });
  } catch (_) {}
}

function triggerConfetti() {
  const layer = document.getElementById('confetti-layer');
  if (!layer) return;
  const colors = ['#FBBF24', '#F97316', '#00A8CC', '#10B981', '#EC4899', '#8B5CF6'];
  layer.innerHTML = Array.from({ length: 30 })
    .map(
      (_, i) =>
        `<span class="confetti-piece" style="left:${(i * 3.4) % 100}%;animation-delay:${
          (i % 6) * 0.1
        }s;background:${colors[i % colors.length]}"></span>`
    )
    .join('');
  setTimeout(() => {
    layer.innerHTML = '';
  }, 2200);
}

function showBravoToast(subText) {
  const t = HELPER_TRANSLATIONS[state.helperLang] || HELPER_TRANSLATIONS.fr;
  const toast = document.getElementById('praise-toast');
  const titleEl = document.getElementById('praise-title');
  const subEl = document.getElementById('praise-sub');
  if (!toast || !titleEl || !subEl) return;

  titleEl.textContent = t.praise_words[Math.floor(Math.random() * t.praise_words.length)];
  subEl.textContent = subText;
  toast.classList.remove('hidden');

  if (praiseTimer) clearTimeout(praiseTimer);
  praiseTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2000);
}

function getWorldSceneSvg(theme) {
  if (theme === 'ocean') {
    return `
      <svg viewBox="0 0 220 90" class="scene-banner-svg" aria-hidden="true">
        <path d="M0 55 Q35 40 70 55 T140 55 T220 55 L220 90 L0 90 Z" fill="rgba(255,255,255,0.22)" />
        <circle cx="170" cy="26" r="14" fill="#FDE047" opacity="0.85" />
        <ellipse cx="62" cy="52" rx="14" ry="8" fill="#FFBE0B" />
        <polygon points="48,52 38,45 38,59" fill="#FFBE0B" />
      </svg>
    `;
  }
  if (theme === 'summit') {
    return `
      <svg viewBox="0 0 220 90" class="scene-banner-svg" aria-hidden="true">
        <polygon points="30,90 95,24 160,90" fill="rgba(255,255,255,0.22)" />
        <polygon points="105,90 165,34 220,90" fill="rgba(255,255,255,0.16)" />
        <circle cx="182" cy="22" r="15" fill="#FEF08A" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 220 90" class="scene-banner-svg" aria-hidden="true">
      <circle cx="180" cy="24" r="14" fill="#FDE047" opacity="0.85" />
      <polygon points="45,88 72,34 99,88" fill="rgba(255,255,255,0.22)" />
      <polygon points="95,88 126,26 157,88" fill="rgba(255,255,255,0.28)" />
    </svg>
  `;
}

function getFoxSvg(styleConfig, mood = 'happy') {
  return `
    <div class="fox-avatar-box mood-${mood}" onclick="onFoxClick()">
      <svg viewBox="0 0 160 160" class="fox-svg-graphic">
        <ellipse cx="80" cy="144" rx="44" ry="8" fill="rgba(18,52,90,0.12)" />
        <polygon points="32,62 20,18 62,42" fill="#FF6B35" stroke="#D94E1F" stroke-width="3" />
        <polygon points="36,54 28,28 54,44" fill="#FFE8D6" />
        <polygon points="128,62 140,18 98,42" fill="#FF6B35" stroke="#D94E1F" stroke-width="3" />
        <polygon points="124,54 132,28 106,44" fill="#FFE8D6" />
        <ellipse cx="80" cy="88" rx="54" ry="46" fill="#FF6B35" />
        <path d="M 28 92 Q 52 84 80 112 Q 108 84 132 92 Q 124 134 80 134 Q 36 134 28 92 Z" fill="#FFFFFF" />
        <path d="M 48 48 Q 80 30 112 48 Z" fill="${styleConfig.capColor}" />
        <rect x="42" y="46" width="76" height="8" rx="4" fill="${styleConfig.bandColor}" />
        <g class="fox-eyes-anim">
          <circle cx="60" cy="78" r="7" fill="#1E293B" />
          <circle cx="62" cy="76" r="2.5" fill="#FFFFFF" />
          <circle cx="100" cy="78" r="7" fill="#1E293B" />
          <circle cx="102" cy="76" r="2.5" fill="#FFFFFF" />
        </g>
        <ellipse cx="80" cy="96" rx="8" ry="6" fill="#1E293B" />
        <ellipse cx="82" cy="94" rx="2.5" ry="1.5" fill="#FFFFFF" />
        <path d="M 68 108 Q 80 118 92 108" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" />
      </svg>
    </div>
  `;
}

function getLevelProfile() {
  return LEVEL_PROFILES[state.englishLevel] || LEVEL_PROFILES.starter;
}

function getActiveFoxStyle() {
  return FOX_STYLES.find((s) => s.id === state.selectedFoxStyleId) || FOX_STYLES[0];
}

function getCurrentWorld() {
  return state.worlds.find((w) => w.id === state.selectedWorldId) || state.worlds[0];
}

function getWorldChallenges(world) {
  return world.challengesByLevel[state.englishLevel] || world.challengesByLevel.starter;
}

function setPage(targetPage, message) {
  state.page = targetPage;
  if (message) state.bannerNotice = message;
  render();
}

function startLevelTest() {
  state.testIndex = 0;
  state.testScore = 0;
  state.testSelectedChoice = null;
  state.testFinishedSummary = null;
  state.page = 'test';
  state.bannerNotice = '📝 Test';
  render();
}

function handleTestAnswer(choiceIdx) {
  if (state.testSelectedChoice !== null) return;
  state.testSelectedChoice = choiceIdx;
  render();

  const q = PLACEMENT_QUESTIONS[state.testIndex];
  const earned = choiceIdx === q.answer ? q.points : 0;
  const nextScore = state.testScore + earned;

  if (choiceIdx === q.answer) {
    playCheerSound();
    showBravoToast(`+${q.points} pts`);
  }

  setTimeout(() => {
    state.testScore = nextScore;
    state.testSelectedChoice = null;

    if (state.testIndex + 1 < PLACEMENT_QUESTIONS.length) {
      state.testIndex += 1;
    } else {
      let detected = 'starter';
      if (nextScore >= 5) detected = 'adventurer';
      else if (nextScore >= 2) detected = 'explorer';

      state.englishLevel = detected;
      state.hasTakenTest = true;
      state.xp += 50;
      state.testFinishedSummary = {
        score: nextScore,
        maxScore: 6,
        levelId: detected
      };
      triggerConfetti();
      playCheerSound();
      showBravoToast(`${LEVEL_PROFILES[detected].label} +50 ⚡`);
      state.bannerNotice = `${LEVEL_PROFILES[detected].badge} ${LEVEL_PROFILES[detected].label}`;
    }
    render();
  }, 600);
}

function goToWorldPage(worldId) {
  const world = state.worlds.find((w) => w.id === worldId);
  if (!world) return;
  if (!world.unlocked) {
    state.bannerNotice = `🔒 ${world.name}`;
    render();
    return;
  }
  state.selectedWorldId = world.id;
  state.page = 'monde';
  state.bannerNotice = `${world.badge} ${world.name}`;
  render();
}

function openChallengeById(challengeId) {
  let found = EXPRESS_ENGLISH_DRILLS.find((d) => d.id === challengeId);
  if (!found) {
    for (const w of state.worlds) {
      const list = getWorldChallenges(w);
      const hit = list.find((c) => c.id === challengeId);
      if (hit) {
        found = hit;
        break;
      }
    }
  }
  if (!found) return;
  state.activeChallenge = found;
  state.chosenOption = null;
  state.showHintInModal = state.helperLang !== 'en';
  renderModal();
}

function closeChallengeModal() {
  state.activeChallenge = null;
  state.chosenOption = null;
  renderModal();
}

function toggleModalHint() {
  state.showHintInModal = !state.showHintInModal;
  renderModal();
}

function handleChallengeAnswer(idx) {
  const ch = state.activeChallenge;
  if (!ch) return;
  state.chosenOption = idx;
  renderModal();

  if (idx === ch.answer) {
    const firstTime = !state.completedIds.includes(ch.id);
    const adaptedXp = Math.round(ch.xp * getLevelProfile().xpMultiplier);

    if (firstTime) {
      state.completedIds.push(ch.id);
      state.xp += adaptedXp;
      state.gems += ch.gems;
      state.bannerNotice = `+${adaptedXp} ⚡ • +${ch.gems} 💎`;
      showBravoToast(`+${adaptedXp} ⚡ • +${ch.gems} 💎`);
    } else {
      showBravoToast('Replay ★');
    }
    triggerConfetti();
    playCheerSound();
    renderHeaderAndSidebar();

    setTimeout(() => {
      closeChallengeModal();
      render();
    }, 700);
  } else {
    state.bannerNotice = '💡 Try hint';
    renderHeaderAndSidebar();
  }
}

function handleOpenDoorToNextWorld() {
  const currentWorld = getCurrentWorld();
  const idx = state.worlds.findIndex((w) => w.id === currentWorld.id);
  const nextWorld = state.worlds[idx + 1];
  const challenges = getWorldChallenges(currentWorld);
  const doneCount = challenges.filter((c) => state.completedIds.includes(c.id)).length;
  const canUnlock =
    nextWorld &&
    !nextWorld.unlocked &&
    doneCount === challenges.length &&
    state.gems >= currentWorld.requiredGems;

  if (!canUnlock) return;
  state.doorOpening = true;
  state.gems -= currentWorld.requiredGems;
  render();

  setTimeout(() => {
    nextWorld.unlocked = true;
    state.doorOpening = false;
    state.selectedWorldId = nextWorld.id;
    state.page = 'monde';
    triggerConfetti();
    playCheerSound();
    showBravoToast(`${nextWorld.badge} ${nextWorld.name}`);
    state.bannerNotice = `${nextWorld.badge} ${nextWorld.name}`;
    render();
  }, 850);
}

function selectFoxStyle(styleId) {
  state.selectedFoxStyleId = styleId;
  const st = getActiveFoxStyle();
  state.bannerNotice = `🎨 ${st.name}`;
  playCheerSound();
  render();
}

function onFoxClick() {
  state.bannerNotice = `🦊 ${getLevelProfile().label}`;
  renderHeaderAndSidebar();
}

function renderModal() {
  const backdrop = document.getElementById('challenge-modal');
  if (!backdrop) return;

  if (!state.activeChallenge) {
    backdrop.classList.add('hidden');
    return;
  }

  backdrop.classList.remove('hidden');
  const ch = state.activeChallenge;
  const t = HELPER_TRANSLATIONS[state.helperLang] || HELPER_TRANSLATIONS.fr;

  document.getElementById('modal-pill').textContent = `${ch.icon || '✨'} ${ch.title}`;
  document.getElementById('modal-translate-btn').textContent = t.translate_btn;
  document.getElementById('modal-prompt').textContent = ch.prompt;

  const hintEl = document.getElementById('modal-helper-hint');
  const hintText = ch.hint?.[state.helperLang] || ch.hint?.en || '';
  if (state.showHintInModal && hintText) {
    hintEl.textContent = hintText;
    hintEl.classList.remove('hidden');
  } else {
    hintEl.classList.add('hidden');
  }

  const optionsEl = document.getElementById('modal-options');
  optionsEl.innerHTML = ch.choices
    .map((choice, idx) => {
      let cls = '';
      if (state.chosenOption === idx) {
        cls = idx === ch.answer ? 'correct' : 'wrong';
      }
      return `<button class="cf-option-btn ${cls}" type="button" onclick="handleChallengeAnswer(${idx})">${choice}</button>`;
    })
    .join('');
}

function renderHeaderAndSidebar() {
  const level = getLevelProfile();
  const t = HELPER_TRANSLATIONS[state.helperLang] || HELPER_TRANSLATIONS.fr;

  document.getElementById('level-badge-icon').textContent = level.badge;
  document.getElementById('level-badge-label').textContent = level.label;
  document.getElementById('hud-streak').textContent = `${state.streak}d`;
  document.getElementById('hud-xp').textContent = state.xp;
  document.getElementById('hud-gems').textContent = state.gems;
  document.getElementById('banner-notice').textContent = state.bannerNotice;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('.cf-nav-btn').forEach((btn) => {
    const p = btn.getAttribute('data-page');
    const active = p === state.page || (p === 'aventure' && state.page === 'monde');
    btn.classList.toggle('active', active);
  });

  document.getElementById('sidebar-fox-container').innerHTML = getFoxSvg(
    getActiveFoxStyle(),
    state.hasTakenTest ? 'celebrate' : 'happy'
  );
}

function renderPage() {
  const container = document.getElementById('page-container');
  const level = getLevelProfile();
  const t = HELPER_TRANSLATIONS[state.helperLang] || HELPER_TRANSLATIONS.fr;
  const currentWorld = getCurrentWorld();

  if (state.page === 'accueil') {
    const worldsCardsHtml = state.worlds
      .map((world) => {
        const list = getWorldChallenges(world);
        const done = list.filter((c) => state.completedIds.includes(c.id)).length;
        return `
          <button
            class="portal-card theme-${world.theme} ${world.unlocked ? 'unlocked' : 'locked'}"
            type="button"
            onclick="goToWorldPage(${world.id})"
          >
            <div class="portal-card-top">
              <span class="portal-emoji float-icon">${world.unlocked ? world.badge : '🔒'}</span>
              <span class="portal-status">${world.unlocked ? `${done}/${list.length}` : '🔒'}</span>
            </div>
            <h3>${world.name}</h3>
            <div class="mini-art-row">${world.sceneArt.map((a) => `<span>${a}</span>`).join('')}</div>
            <span class="portal-action-link">${world.unlocked ? '▶ Play' : '🔒 Gate'}</span>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <section class="page-home">
        <div class="home-hero">
          ${getWorldSceneSvg('valley')}
          <div class="hero-deco-strip">
            <span class="float-icon d1">🌈</span>
            <span class="float-icon d2">✨</span>
            <span class="float-icon d3">💎</span>
          </div>
          <div>
            <span class="home-kicker">✨ ENGLISH QUEST</span>
            <h1>Explore &amp; Unlock</h1>
            <div class="home-cta-row">
              <button class="btn-amber-3d" type="button" onclick="startLevelTest()">
                📝 ${level.badge} ${level.label}
              </button>
              <button class="btn-primary-3d" type="button" onclick="goToWorldPage(${currentWorld.id})">
                ${currentWorld.badge} ${currentWorld.name} →
              </button>
            </div>
          </div>
          ${getFoxSvg(getActiveFoxStyle(), 'celebrate')}
        </div>

        <div class="steps-guide-grid">
          <div class="guide-step-card c-sky">
            <span class="guide-step-num">01</span>
            <strong>${t.step1}</strong>
          </div>
          <div class="guide-step-card c-mint">
            <span class="guide-step-num">02</span>
            <strong>${t.step2}</strong>
          </div>
          <div class="guide-step-card c-sun">
            <span class="guide-step-num">03</span>
            <strong>${t.step3}</strong>
          </div>
        </div>

        <div class="home-worlds-grid">${worldsCardsHtml}</div>
      </section>
    `;
    return;
  }

  if (state.page === 'test') {
    if (!state.testFinishedSummary) {
      const q = PLACEMENT_QUESTIONS[state.testIndex];
      const dotsHtml = PLACEMENT_QUESTIONS.map(
        (_, idx) =>
          `<span class="step-dot ${
            idx < state.testIndex ? 'done' : idx === state.testIndex ? 'active' : ''
          }"></span>`
      ).join('');
      const hintText = q.hint?.[state.helperLang] || q.hint?.en || '';

      container.innerHTML = `
        <section class="page-test">
          <div class="page-topbar-inline">
            <h1>📝 ${state.testIndex + 1}/${PLACEMENT_QUESTIONS.length}</h1>
            <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
          </div>
          <div class="test-card">
            <div class="test-progress-row">
              <span class="test-skill-tag">${q.skill}</span>
              <span>+${q.points} ⚡</span>
            </div>
            <div class="test-step-dots">${dotsHtml}</div>
            <h2>${q.question}</h2>
            ${hintText ? `<div class="helper-box-inline">💡 ${hintText}</div>` : ''}
            <div class="cf-modal-options">
              ${q.choices
                .map((c, idx) => {
                  let cls = '';
                  if (state.testSelectedChoice === idx) {
                    cls = idx === q.answer ? 'correct' : 'wrong';
                  }
                  return `<button class="cf-option-btn ${cls}" type="button" onclick="handleTestAnswer(${idx})">${c}</button>`;
                })
                .join('')}
            </div>
          </div>
        </section>
      `;
    } else {
      const resProfile = LEVEL_PROFILES[state.testFinishedSummary.levelId];
      container.innerHTML = `
        <section class="page-test">
          <div class="page-topbar-inline">
            <h1>🏆 ${resProfile.badge} ${resProfile.label}</h1>
            <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
          </div>
          <div class="test-result-card">
            <span class="result-badge">${resProfile.badge} ${resProfile.label}</span>
            <h2>${state.testFinishedSummary.score} / ${state.testFinishedSummary.maxScore} • +50 ⚡</h2>
            <div class="home-cta-row">
              <button class="btn-primary-3d" type="button" onclick="goToWorldPage(${currentWorld.id})">
                ${currentWorld.badge} Go →
              </button>
              <button class="btn-secondary-3d" type="button" onclick="startLevelTest()">↻</button>
            </div>
          </div>
        </section>
      `;
    }
    return;
  }

  if (state.page === 'aventure') {
    const rowsHtml = state.worlds
      .map((world) => {
        const list = getWorldChallenges(world);
        const done = list.filter((c) => state.completedIds.includes(c.id)).length;
        return `
          <div class="adventure-row theme-${world.theme}">
            <div class="adventure-row-left">
              <div class="adventure-badge float-icon">${world.unlocked ? world.badge : '🔒'}</div>
              <div>
                <span class="world-index">W${world.id}</span>
                <h2>${world.name}</h2>
                <div class="mini-art-row">${world.sceneArt.map((a) => `<span>${a}</span>`).join('')}</div>
              </div>
            </div>
            <div class="adventure-row-right">
              <span class="progress-chip">${done}/${list.length} ⭐</span>
              <button
                class="btn-primary-3d"
                type="button"
                ${!world.unlocked ? 'disabled' : ''}
                onclick="goToWorldPage(${world.id})"
              >
                ${world.unlocked ? '▶' : '🔒'}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <section class="page-adventure">
        <div class="page-topbar-inline">
          <h1>🗺️ ${level.badge} ${level.label}</h1>
          <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
        </div>
        <div class="adventure-list">${rowsHtml}</div>
      </section>
    `;
    return;
  }

  if (state.page === 'monde') {
    const challenges = getWorldChallenges(currentWorld);
    const doneCount = challenges.filter((c) => state.completedIds.includes(c.id)).length;
    const worldIdx = state.worlds.findIndex((w) => w.id === currentWorld.id);
    const nextWorld = state.worlds[worldIdx + 1];

    const trailTilesHtml = challenges
      .map((ch, index) => {
        const isDone = state.completedIds.includes(ch.id);
        const isAvailable = index === 0 || state.completedIds.includes(challenges[index - 1].id);
        const adaptedXp = Math.round(ch.xp * level.xpMultiplier);
        const stagger = index % 2 === 0 ? 'stagger-left' : 'stagger-right';
        const statusCls = isDone ? 'is-done' : isAvailable ? 'is-ready' : 'is-locked';

        return `
          <div class="challenge-tile ${stagger} ${statusCls}">
            <div class="tile-head">
              <span>${ch.icon} #${index + 1}</span>
              <span>${isDone ? '✓' : `+${ch.gems}💎 +${adaptedXp}⚡`}</span>
            </div>
            <h3>${ch.title}</h3>
            <p class="quest-prompt-big">${ch.prompt}</p>
            <button
              class="btn-primary-3d"
              type="button"
              ${!isAvailable ? 'disabled' : ''}
              onclick="openChallengeById('${ch.id}')"
            >
              ${isDone ? '↻' : isAvailable ? '▶' : '🔒'}
            </button>
          </div>
        `;
      })
      .join('');

    const canUnlockNext =
      nextWorld &&
      !nextWorld.unlocked &&
      doneCount === challenges.length &&
      state.gems >= currentWorld.requiredGems;

    const doorHtml = nextWorld
      ? `
        <div class="world-door-box ${state.doorOpening ? 'door-shaking' : ''}">
          <div class="door-visual">
            <div class="door-panel left ${nextWorld.unlocked ? 'open' : ''}"></div>
            <div class="door-panel right ${nextWorld.unlocked ? 'open' : ''}"></div>
            <span class="door-center">${nextWorld.unlocked ? '✨' : '🚪'}</span>
          </div>
          <div class="door-details">
            <span class="door-kicker">🚪 ${currentWorld.doorName}</span>
            <h2>${nextWorld.badge} ${nextWorld.name}</h2>
            ${
              nextWorld.unlocked
                ? `<button class="btn-primary-3d" type="button" onclick="goToWorldPage(${nextWorld.id})">▶ ${nextWorld.name}</button>`
                : `<button class="btn-amber-3d" type="button" ${
                    !canUnlockNext ? 'disabled' : ''
                  } onclick="handleOpenDoorToNextWorld()">
                    ${
                      canUnlockNext
                        ? `🔓 ${currentWorld.requiredGems} 💎`
                        : `💎 ${state.gems}/${currentWorld.requiredGems}`
                    }
                   </button>`
            }
          </div>
        </div>
      `
      : '';

    container.innerHTML = `
      <section class="page-world theme-${currentWorld.theme}">
        <div class="world-banner">
          ${getWorldSceneSvg(currentWorld.theme)}
          <div class="world-floating-art">
            ${currentWorld.sceneArt
              .slice(0, 4)
              .map((art, i) => `<span class="scene-sticker s-${i}">${art}</span>`)
              .join('')}
          </div>
          <div>
            <button class="btn-back light" type="button" onclick="setPage('aventure')">←</button>
            <span class="world-pill-badge">W${currentWorld.id} • ${level.label} • ${doneCount}/${challenges.length}</span>
            <h1>${currentWorld.badge} ${currentWorld.name}</h1>
          </div>
        </div>

        <div class="trail-container">
          <svg class="trail-svg-line" viewBox="0 0 100 420" preserveAspectRatio="none">
            <path
              d="M 50 15 C 88 85, 12 155, 50 225 C 88 295, 12 355, 50 405"
              fill="none"
              stroke="#00A8CC"
              stroke-width="6"
              stroke-dasharray="12 10"
              stroke-linecap="round"
            />
          </svg>
          <div class="world-challenges-trail">${trailTilesHtml}</div>
        </div>

        ${doorHtml}
      </section>
    `;
    return;
  }

  if (state.page === 'defis') {
    const drillsHtml = EXPRESS_ENGLISH_DRILLS.map((ex) => {
      const done = state.completedIds.includes(ex.id);
      return `
        <div class="express-card">
          <div class="card-top-emoji float-icon">${ex.icon}</div>
          <span class="express-tag">${ex.tag}</span>
          <h3>${ex.title}</h3>
          <p class="quest-prompt-big">${ex.prompt}</p>
          <div class="express-footer">
            <span>+${ex.xp}⚡ +${ex.gems}💎</span>
            <button class="btn-primary-3d" type="button" onclick="openChallengeById('${ex.id}')">
              ${done ? '↻' : '▶'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <section class="page-express">
        <div class="page-topbar-inline">
          <h1>🎯 Express</h1>
          <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
        </div>
        <div class="express-grid">${drillsHtml}</div>
      </section>
    `;
    return;
  }

  if (state.page === 'trophees') {
    const trophies = [
      { id: 't1', icon: '📝', title: 'Test', unlocked: state.hasTakenTest },
      { id: 't2', icon: '🌱', title: '1st Quest', unlocked: state.completedIds.length >= 1 },
      { id: 't3', icon: '💎', title: '2+ Gems', unlocked: state.gems >= 2 },
      { id: 't4', icon: '🌊', title: 'Coral Sea', unlocked: Boolean(state.worlds[1]?.unlocked) }
    ];

    container.innerHTML = `
      <section class="page-trophies">
        <div class="page-topbar-inline">
          <h1>🏆</h1>
          <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
        </div>
        <div class="trophies-grid">
          ${trophies
            .map(
              (tr) => `
                <div class="trophy-card ${tr.unlocked ? 'unlocked' : 'locked'}">
                  <span class="trophy-icon ${tr.unlocked ? 'float-icon' : ''}">${
                tr.unlocked ? tr.icon : '🔒'
              }</span>
                  <h3>${tr.title}</h3>
                  <span class="trophy-badge">${tr.unlocked ? '★' : '🔒'}</span>
                </div>
              `
            )
            .join('')}
        </div>
      </section>
    `;
    return;
  }

  if (state.page === 'style') {
    const activeStyle = getActiveFoxStyle();
    container.innerHTML = `
      <section class="page-style">
        <div class="page-topbar-inline">
          <h1>🎨 Foxy</h1>
          <button class="btn-back" type="button" onclick="setPage('accueil')">←</button>
        </div>
        <div class="style-studio">
          <div class="style-preview-card">
            ${getFoxSvg(activeStyle, 'celebrate')}
            <h2>${activeStyle.name}</h2>
          </div>
          <div class="style-choices">
            ${FOX_STYLES.map(
              (st) => `
                <button
                  class="style-option-card ${st.id === state.selectedFoxStyleId ? 'selected' : ''}"
                  type="button"
                  onclick="selectFoxStyle('${st.id}')"
                >
                  <span class="color-dot" style="background:${st.capColor}"></span>
                  <strong>${st.name}</strong>
                </button>
              `
            ).join('')}
          </div>
        </div>
      </section>
    `;
  }
}

function render() {
  renderHeaderAndSidebar();
  renderPage();
  renderModal();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('brand-home-btn')?.addEventListener('click', () => {
    setPage('accueil', '🏠');
  });

  document.getElementById('helper-lang-select')?.addEventListener('change', (e) => {
    state.helperLang = e.target.value;
    state.showHintInModal = state.helperLang !== 'en';
    render();
  });

  document.querySelectorAll('.cf-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-page');
      if (target === 'test') startLevelTest();
      else setPage(target);
    });
  });

  document.getElementById('close-modal-btn')?.addEventListener('click', closeChallengeModal);
  document.getElementById('challenge-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'challenge-modal') closeChallengeModal();
  });
  document.getElementById('modal-translate-btn')?.addEventListener('click', toggleModalHint);

  render();
});