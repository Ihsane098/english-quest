const HELPER_TRANSLATIONS = {
  fr: {
    nav_home: 'Accueil',
    nav_test: 'Test de Niveau',
    nav_adventure: 'Aventure',
    nav_drills: 'Défis Express',
    nav_trophies: 'Trophées',
    nav_style: 'Atelier Style',
    guide_title: 'Comment atteindre l’application facilement ?',
    step1_badge: 'ÉTAPE 1',
    step1_title: 'Choisis ta langue d’aide',
    step1_desc: 'Sélectionne Français, العربية ou Español en haut pour traduire les mots difficiles de l’anglais.',
    step2_badge: 'ÉTAPE 2',
    step2_title: 'Passe le Test de Niveau',
    step2_desc: '4 questions rapides adaptent les défis à ton niveau (Starter A1, Explorer A1+ ou Adventurer A2).',
    step3_badge: 'ÉTAPE 3',
    step3_title: 'Entre dans un monde & ouvre la porte',
    step3_desc: 'Suis le sentier en pointillés, gagne des gemmes et ouvre la porte vers le monde suivant !',
    praise_words: ['Bravo !', 'Super travail !', 'Génial !', 'Incroyable !', 'Tu progresses vite !'],
    translate_btn: '🌐 Traduire l’indice'
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_test: 'اختبار المستوى',
    nav_adventure: 'المغامرة',
    nav_drills: 'تحديات سريعة',
    nav_trophies: 'الأوسمة',
    nav_style: 'استوديو المظهر',
    guide_title: 'كيف تصل إلى التطبيق وتبدأ بسهولة؟',
    step1_badge: 'الخطوة 1',
    step1_title: 'اختر لغة المساعدة',
    step1_desc: 'اختر الفرنسية أو العربية أو الإسبانية بالأعلى لترجمة الكلمات الإنجليزية الصعبة.',
    step2_badge: 'الخطوة 2',
    step2_title: 'أجرِ اختبار المستوى',
    step2_desc: '4 أسئلة سريعة تضبط التحديات حسب مستواك (Starter أو Explorer أو Adventurer).',
    step3_badge: 'الخطوة 3',
    step3_title: 'ادخل عالماً وافتح الباب',
    step3_desc: 'اتبع المسار المنقط، واجمع الجواهر لفتح الباب نحو العالم التالي!',
    praise_words: ['برافو!', 'أحسنت!', 'رائع جداً!', 'ممتاز!', 'تقدّم مذهل!'],
    translate_btn: '🌐 ترجمة المساعدة'
  },
  es: {
    nav_home: 'Inicio',
    nav_test: 'Test de Nivel',
    nav_adventure: 'Aventura',
    nav_drills: 'Retos Rápidos',
    nav_trophies: 'Trofeos',
    nav_style: 'Estudio Estilo',
    guide_title: '¿Cómo usar y llegar a la app fácilmente?',
    step1_badge: 'PASO 1',
    step1_title: 'Elige tu idioma de ayuda',
    step1_desc: 'Selecciona Francés, Árabe o Español arriba para traducir palabras difíciles del inglés.',
    step2_badge: 'PASO 2',
    step2_title: 'Haz el Test de Nivel',
    step2_desc: '4 preguntas rápidas adaptan los retos a tu nivel (Starter A1, Explorer A1+ o Adventurer A2).',
    step3_badge: 'PASO 3',
    step3_title: 'Entra a un mundo y abre la puerta',
    step3_desc: 'Sigue el sendero punteado, reúne gemas y abre la puerta al siguiente mundo.',
    praise_words: ['¡Bravo!', '¡Excelente!', '¡Genial!', '¡Qué bien lo haces!', '¡Súper!'],
    translate_btn: '🌐 Traducir pista'
  },
  en: {
    nav_home: 'Home',
    nav_test: 'Level Test',
    nav_adventure: 'Adventure',
    nav_drills: 'Quick Drills',
    nav_trophies: 'Trophies',
    nav_style: 'Style Studio',
    guide_title: 'How to reach & play the app easily',
    step1_badge: 'STEP 1',
    step1_title: 'Pick your help language',
    step1_desc: 'Choose a helper language at the top if you want hints to translate tricky English words.',
    step2_badge: 'STEP 2',
    step2_title: 'Take the Level Test',
    step2_desc: '4 quick questions adapt quests to Starter (A1), Explorer (A1+), or Adventurer (A2).',
    step3_badge: 'STEP 3',
    step3_title: 'Enter a world & unlock the gate',
    step3_desc: 'Follow the dotted trail, collect gems, and open the gate to the next world!',
    praise_words: ['Bravo!', 'Awesome!', 'Great job!', 'Super!', 'Way to go!'],
    translate_btn: '🌐 Show Hint'
  }
};

const LEVEL_PROFILES = {
  starter: {
    id: 'starter',
    label: 'Starter (A1)',
    badge: '🌱',
    description: 'Essential words, colors, animals, and simple everyday greetings.',
    xpMultiplier: 1
  },
  explorer: {
    id: 'explorer',
    label: 'Explorer (A1+)',
    badge: '🧭',
    description: 'Action verbs, classroom & nature vocabulary, and short sentences.',
    xpMultiplier: 1.25
  },
  adventurer: {
    id: 'adventurer',
    label: 'Adventurer (A2)',
    badge: '⚡',
    description: 'Tenses, prepositions, adjectives, and story-based clues.',
    xpMultiplier: 1.5
  }
};

const PLACEMENT_QUESTIONS = [
  {
    id: 'p1',
    skill: 'Greetings & Basics',
    question: 'Complete the greeting: "Good ______, teacher! How are you?"',
    hint: {
      fr: 'Indice : "morning" = matin, "elephant" = éléphant, "quickly" = rapidement.',
      ar: 'تلميح: morning تعني الصباح، elephant فيل، quickly بسرعة.',
      es: 'Pista: "morning" = mañana, "elephant" = elefante, "quickly" = rápido.',
      en: 'Hint: Look for the time of day in a school greeting.'
    },
    choices: ['morning', 'elephant', 'quickly'],
    answer: 0,
    points: 1
  },
  {
    id: 'p2',
    skill: 'Nature & Vocabulary',
    question: 'Which word means "a large body of salt water"?',
    hint: {
      fr: 'Indice : "Forest" = forêt, "Ocean" = océan, "Mountain" = montagne.',
      ar: 'تلميح: Forest غابة، Ocean محيط، Mountain جبل.',
      es: 'Pista: "Forest" = bosque, "Ocean" = océano, "Mountain" = montaña.',
      en: 'Hint: Fish and whales swim in this vast water.'
    },
    choices: ['Forest', 'Ocean', 'Mountain'],
    answer: 1,
    points: 1
  },
  {
    id: 'p3',
    skill: 'Grammar & Tenses',
    question: 'Choose the right form: "Yesterday, Leo ______ to the secret island."',
    hint: {
      fr: 'Indice : "Yesterday" (hier) indique le passé irrégulier de "go" -> "went".',
      ar: 'تلميح: كلمة yesterday تدل على الماضي، والماضي من go هو went.',
      es: 'Pista: "Yesterday" (ayer) indica pasado; el pasado de "go" es "went".',
      en: 'Hint: "Yesterday" signals the simple past tense.'
    },
    choices: ['go', 'goes', 'went'],
    answer: 2,
    points: 2
  },
  {
    id: 'p4',
    skill: 'Prepositions & Meaning',
    question: '"The golden key is hidden ______ the old oak tree."',
    hint: {
      fr: 'Indice : "under" = sous / en dessous de.',
      ar: 'تلميح: under تعني تحت.',
      es: 'Pista: "under" = debajo de.',
      en: 'Hint: Which preposition shows a position below the tree?'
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
    subtitle: 'Learn nature words, animals, and action verbs in English',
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
          title: 'Forest Friends',
          prompt: 'Which animal says "Woof!" and loves to play fetch?',
          hint: {
            fr: '"A dog" = un chien, "A fish" = un poisson, "A bird" = un oiseau.',
            ar: 'A dog = كلب، A fish = سمكة، A bird = طائر.',
            es: '"A dog" = un perro, "A fish" = un pez, "A bird" = un pájaro.',
            en: 'Hint: This pet wags its tail and barks "Woof!".'
          },
          choices: ['A dog', 'A fish', 'A bird'],
          answer: 0,
          gems: 1,
          xp: 50
        },
        {
          id: 'w1-s2',
          icon: '🍃',
          title: 'Leaf Colors',
          prompt: 'What color are fresh green leaves in spring?',
          hint: {
            fr: '"Blue" = bleu, "Green" = vert, "Red" = rouge.',
            ar: 'Blue = أزرق، Green = أخضر، Red = أحمر.',
            es: '"Blue" = azul, "Green" = verde, "Red" = rojo.',
            en: 'Hint: The color name is even in the question!'
          },
          choices: ['Blue', 'Green', 'Red'],
          answer: 1,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-s3',
          icon: '🏃',
          title: 'Simple Actions',
          prompt: 'Which word means to move fast on your feet?',
          hint: {
            fr: '"Sleep" = dormir, "Run" = courir, "Read" = lire.',
            ar: 'Sleep = ينام، Run = يركض، Read = يقرأ.',
            es: '"Sleep" = dormir, "Run" = correr, "Read" = leer.',
            en: 'Hint: Faster than walking!'
          },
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
          title: 'Woodland Clues',
          prompt: 'A squirrel can ______ from branch to branch.',
          hint: {
            fr: '"jump" = sauter, "swim" = nager, "drive" = conduire.',
            ar: 'jump = يقفز، swim = يسبح، drive = يقود.',
            es: '"jump" = saltar, "swim" = nadar, "drive" = conducir.',
            en: 'Hint: Leap across tree branches!'
          },
          choices: ['jump', 'swim', 'drive'],
          answer: 0,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-e2',
          icon: '🌅',
          title: 'Morning Routine',
          prompt: 'We walk through the woods ______ the morning.',
          hint: {
            fr: 'On dit "in the morning" pour les moments de la journée.',
            ar: 'نقول in the morning لفترات اليوم.',
            es: 'Se dice "in the morning" para partes del día.',
            en: 'Hint: Use "in" before "the morning".'
          },
          choices: ['in', 'on', 'at'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w1-e3',
          icon: '🔔',
          title: 'Describe the Trail',
          prompt: 'Opposite of "quiet" in the forest is ______.',
          hint: {
            fr: '"quiet" = calme/silencieux ; son opposé est "noisy" = bruyant.',
            ar: 'quiet هادئ وعكسها noisy صاخب.',
            es: '"quiet" = tranquilo; su opuesto es "noisy" = ruidoso.',
            en: 'Hint: Full of sounds and noise.'
          },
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
          title: 'Past Adventures',
          prompt: 'Choose the correct sentence: "She ______ a map in the treehouse."',
          hint: {
            fr: 'Le passé irrégulier de "find" est "found".',
            ar: 'الماضي من find هو found.',
            es: 'El pasado de "find" es "found".',
            en: 'Hint: Irregular past tense of "find".'
          },
          choices: ['found', 'finded', 'finding'],
          answer: 0,
          gems: 1,
          xp: 75
        },
        {
          id: 'w1-a2',
          icon: '✨',
          title: 'Phonics & Meaning',
          prompt: 'What does "curious" mean when an explorer sees a glowing cave?',
          hint: {
            fr: '"curious" = curieux / désireux d’en savoir plus.',
            ar: 'curious تعني فضولي ويرغب في المعرفة.',
            es: '"curious" = curioso / con ganas de saber más.',
            en: 'Hint: Wanting to explore and learn more.'
          },
          choices: ['Eager to know more', 'Very sleepy', 'Hungry for cake'],
          answer: 0,
          gems: 1,
          xp: 85
        },
        {
          id: 'w1-a3',
          icon: '🌉',
          title: 'Pathway Logic',
          prompt: 'If you walk ______ the bridge, you cross the river.',
          hint: {
            fr: '"across" = à travers / de l’autre côté.',
            ar: 'across تعني عبر أو من الجهة الأخرى.',
            es: '"across" = a través de / al otro lado.',
            en: 'Hint: From one side to the other.'
          },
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
    subtitle: 'Dive into sea creatures, weather, and travel phrases',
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
          title: 'Sea Creatures',
          prompt: 'Which creature lives in the water and has fins?',
          hint: {
            fr: '"A dolphin" = un dauphin, "A horse" = un cheval, "A cat" = un chat.',
            ar: 'A dolphin = دولفين، A horse = حصان، A cat = قطة.',
            es: '"A dolphin" = un delfín, "A horse" = un caballo, "A cat" = un gato.',
            en: 'Hint: Look for the ocean mammal!'
          },
          choices: ['A dolphin', 'A horse', 'A cat'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w2-s2',
          icon: '🌧️',
          title: 'Sunny or Rainy?',
          prompt: 'When big drops fall from the sky, the weather is ______.',
          hint: {
            fr: '"rainy" = pluvieux, "sunny" = ensoleillé, "snowy" = neigeux.',
            ar: 'rainy ممطر، sunny مشمس، snowy مثلج.',
            es: '"rainy" = lluvioso, "sunny" = soleado, "snowy" = nevado.',
            en: 'Hint: You might open an umbrella!'
          },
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
          title: 'Sailor’s Compass',
          prompt: 'Complete the phrase: "Look ______ the lighthouse!"',
          hint: {
            fr: '"Look at" = regarder vers.',
            ar: 'Look at تعني انظر إلى.',
            es: '"Look at" = mirar hacia.',
            en: 'Hint: "Look ___ something".'
          },
          choices: ['at', 'to', 'with'],
          answer: 0,
          gems: 1,
          xp: 80
        },
        {
          id: 'w2-e2',
          icon: '🐋',
          title: 'Deep Blue',
          prompt: 'Which word is a synonym for "big" when talking about a whale?',
          hint: {
            fr: '"Huge" = immense / très grand.',
            ar: 'Huge تعني ضخم جداً.',
            es: '"Huge" = enorme / muy grande.',
            en: 'Hint: Extra large!'
          },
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
          title: 'Tide Riddle',
          prompt: '"While we ______ on the boat, dolphins swam beside us."',
          hint: {
            fr: 'Action en cours dans le passé : "were sailing".',
            ar: 'حدث مستمر في الماضي: were sailing.',
            es: 'Acción en progreso en el pasado: "were sailing".',
            en: 'Hint: Past continuous after "While".'
          },
          choices: ['were sailing', 'sail', 'sails'],
          answer: 0,
          gems: 1,
          xp: 95
        },
        {
          id: 'w2-a2',
          icon: '💡',
          title: 'Treasure Note',
          prompt: 'What does "beacon" mean for a ship at night?',
          hint: {
            fr: '"beacon" = une lumière qui guide.',
            ar: 'beacon تعني منارة أو ضوء إرشادي.',
            es: '"beacon" = luz que guía.',
            en: 'Hint: A signal light guiding travelers.'
          },
          choices: ['A guiding light', 'A wooden barrel', 'A sandy beach'],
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
    subtitle: 'Master tricky English clues at the golden summit',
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
          title: 'Sky Words',
          prompt: 'At night, you see the moon and the ______ in the sky.',
          hint: {
            fr: '"stars" = étoiles, "shoes" = chaussures, "tables" = tables.',
            ar: 'stars نجوم، shoes أحذية، tables طاولات.',
            es: '"stars" = estrellas, "shoes" = zapatos, "tables" = mesas.',
            en: 'Hint: Twinkling lights in the night sky.'
          },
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
          title: 'Summit Challenge',
          prompt: 'Choose the correct plural: "Two ______ on the mountain."',
          hint: {
            fr: 'Le pluriel de "fox" ajoute "-es" : "foxes".',
            ar: 'جمع fox هو foxes.',
            es: 'El plural de "fox" es "foxes".',
            en: 'Hint: Words ending in -x take -es.'
          },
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
          title: 'Master Clue',
          prompt: '"If you ______ the crystal key, the gate will open."',
          hint: {
            fr: 'Dans une conditionnelle avec "If + présent, will + verbe", utilise "bring".',
            ar: 'مع شرط If + حاضر، نستخدم bring.',
            es: 'En condicional con "If + presente", usa "bring".',
            en: 'Hint: First conditional uses present simple after "If".'
          },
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
    tag: 'QUICK VOCAB',
    title: 'Everyday Objects',
    prompt: 'What do you use to open a locked door?',
    hint: {
      fr: '"A key" = une clé, "A spoon" = une cuillère, "A pillow" = un oreiller.',
      ar: 'A key مفتاح، A spoon ملعقة، A pillow وسادة.',
      es: '"A key" = una llave, "A spoon" = una cuchara, "A pillow" = una almohada.',
      en: 'Hint: You turn it in the lock!'
    },
    choices: ['A key', 'A spoon', 'A pillow'],
    answer: 0,
    xp: 45,
    gems: 1
  },
  {
    id: 'ex-en-2',
    icon: '💬',
    tag: 'QUICK GRAMMAR',
    title: 'Pronoun Match',
    prompt: 'Replace "Mia and I" with the right pronoun: "______ love English games."',
    hint: {
      fr: '"Mia and I" = nous -> "We".',
      ar: 'Mia and I تعني نحن أي We.',
      es: '"Mia and I" = nosotros -> "We".',
      en: 'Hint: Group including yourself.'
    },
    choices: ['We', 'He', 'It'],
    answer: 0,
    xp: 50,
    gems: 1
  },
  {
    id: 'ex-en-3',
    icon: '⚖️',
    tag: 'QUICK MEANING',
    title: 'Opposite Pair',
    prompt: 'What is the opposite of "ancient"?',
    hint: {
      fr: '"ancient" = ancien ; son contraire est "Modern" = moderne.',
      ar: 'ancient قديم وعكسها Modern حديث.',
      es: '"ancient" = antiguo; su opuesto es "Modern" = moderno.',
      en: 'Hint: New and up to date!'
    },
    choices: ['Modern', 'Heavy', 'Loud'],
    answer: 0,
    xp: 55,
    gems: 1
  }
];

const FOX_STYLES = [
  { id: 'turquoise', name: 'Turquoise Cap', capColor: '#00B4D8', bandColor: '#FFBE0B' },
  { id: 'coral', name: 'Coral Cap', capColor: '#FF6B35', bandColor: '#FFFBEB' },
  { id: 'emerald', name: 'Emerald Cap', capColor: '#10B981', bandColor: '#FDE047' }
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
  bannerNotice: 'Pick your help language above, take the Level Test, and start exploring!'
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
  } catch (_) {
    // Ignore audio block if browser restricts sound
  }
}

function triggerConfetti() {
  const layer = document.getElementById('confetti-layer');
  if (!layer) return;
  const colors = ['#FBBF24', '#F97316', '#00A8CC', '#10B981', '#EF4444'];
  layer.innerHTML = Array.from({ length: 26 })
    .map(
      (_, i) =>
        `<span class="confetti-piece" style="left:${(i * 3.9) % 100}%;animation-delay:${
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

  const word = t.praise_words[Math.floor(Math.random() * t.praise_words.length)];
  titleEl.textContent = word;
  subEl.textContent = subText;
  toast.classList.remove('hidden');

  if (praiseTimer) clearTimeout(praiseTimer);
  praiseTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2200);
}

function getFoxSvg(styleConfig, mood = 'happy') {
  return `
    <div class="fox-avatar-box mood-${mood}" onclick="onFoxClick()" title="Click Foxy!">
      <svg viewBox="0 0 160 160" class="fox-svg-graphic">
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
  state.bannerNotice = 'Level Test started! Use the helper hint if a word is tricky.';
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
    showBravoToast(`+${q.points} placement pts!`);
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
      showBravoToast(`${LEVEL_PROFILES[detected].label} (+50 XP)`);
      state.bannerNotice(`Level set to ${LEVEL_PROFILES[detected].label}!`);
    }
    render();
  }, 650);
}

function goToWorldPage(worldId) {
  const world = state.worlds.find((w) => w.id === worldId);
  if (!world) return;
  if (!world.unlocked) {
    state.bannerNotice(`"${world.name}" is locked. Open the previous world's gate first!`);
    render();
    return;
  }
  state.selectedWorldId = world.id;
  state.page = 'monde';
  state.bannerNotice(`Welcome to ${world.name} (${getLevelProfile().label})!`);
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
      state.bannerNotice(`"${ch.title}" solved: +${adaptedXp} XP & +${ch.gems} gem!`);
      showBravoToast(`+${adaptedXp} XP • +${ch.gems} 💎`);
    } else {
      state.bannerNotice(`You already mastered "${ch.title}"!`);
      showBravoToast('Awesome replay!');
    }
    triggerConfetti();
    playCheerSound();
    renderHeaderAndSidebar();

    setTimeout(() => {
      closeChallengeModal();
      render();
    }, 750);
  } else {
    state.bannerNotice('Not quite! Try the helper hint or another choice.');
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
    showBravoToast(`Entered ${nextWorld.name}!`);
    state.bannerNotice(`Gate opened! Welcome to ${nextWorld.name}!`);
    render();
  }, 900);
}

function selectFoxStyle(styleId) {
  state.selectedFoxStyleId = styleId;
  const st = getActiveFoxStyle();
  state.bannerNotice(`Foxy now wears the ${st.name}!`);
  playCheerSound();
  render();
}


function onFoxClick() {
  const message = `Foxy cheers you on in ${getLevelProfile().label}!`;

  if (typeof showBannerNotice === "function") {
    showBannerNotice(message);
  } else {
    console.log(message);
  }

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

  if (state.page === 'talk') {
    container.innerHTML = `
      <section class="lumi-voice-page">
        <div class="lumi-voice-heading">
          <div>
            <span class="page-kicker">YOUR ENGLISH SPEAKING SPACE</span>
            <h1>Talk with Lumi</h1>
            <p>Practice English out loud. Make mistakes, learn, and have fun!</p>
          </div>
          <span class="lumi-live-pill"><span></span> AI conversation</span>
        </div>

        <div class="lumi-voice-card">
          <div class="lumi-orb-wrap">
            <div class="lumi-orb-glow"></div>
            <div class="lumi-orb"><span>✨</span><strong>L</strong></div>
            <span class="lumi-orb-spark spark-one">✦</span>
            <span class="lumi-orb-spark spark-two">✧</span>
          </div>
          <h2>Hi, I'm Lumi!</h2>
          <p class="lumi-subtitle">Your friendly English-speaking buddy</p>
          <p id="lumi-page-feedback" class="lumi-status" role="status" aria-live="polite">I'm ready! Tap the button and tell me something in English.</p>

          <div id="lumi-chat-messages" class="lumi-chat-messages" aria-live="polite">
            <div class="lumi-message assistant">
              <span class="lumi-message-who">Lumi</span>
              <p>Hey there! 👋 What would you like to talk about today?</p>
            </div>
          </div>

          <div class="lumi-voice-actions">
            <button id="lumi-page-mic-btn" class="lumi-main-mic" type="button" onclick="window.lumiToggleListening()">🎙️ Start speaking</button>
          </div>
          <div class="lumi-quick-prompts">
            <span>Need an idea?</span>
            <button type="button" onclick="window.lumiSendText('Ask me three easy questions about animals.')">🐬 Animals</button>
            <button type="button" onclick="window.lumiSendText('Let's practice introducing myself.')">👋 Introductions</button>
            <button type="button" onclick="window.lumiSendText('Teach me three useful English words.')">📚 New words</button>
          </div>
          <p class="lumi-privacy-note">Your voice is converted to text by your browser. Lumi's AI reply is spoken aloud.</p>
        </div>
      </section>
    `;
    return;
  }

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
              <span class="portal-status">${
                world.unlocked ? `${done}/${list.length} quests` : 'Locked'
              }</span>
            </div>
            <h3>${world.name}</h3>
            <p>${world.subtitle}</p>
            <div class="mini-art-row">${world.sceneArt.map((a) => `<span>${a}</span>`).join('')}</div>
            <span class="portal-action-link">${
              world.unlocked ? 'Open world page →' : 'Unlock via previous gate'
            }</span>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <section class="page-home">
        <div class="home-hero">
          <div class="hero-deco-strip">
            <span class="float-icon d1">📚</span>
            <span class="float-icon d2">🌟</span>
            <span class="float-icon d3">🗣️</span>
          </div>
          <div>
            <span class="home-kicker">ADAPTIVE ENGLISH ADVENTURE</span>
            <h1>Learn English by exploring worlds and unlocking gates</h1>
            <p>
              Pick your helper language at the top, take the placement test, and explore English
              worlds adapted to <strong>${level.label}</strong>.
            </p>
            <div class="home-cta-row">
              <button class="btn-amber-3d" type="button" onclick="startLevelTest()">
                ${state.hasTakenTest ? 'Retake Level Test' : 'Take Level Test First'}
              </button>
              <button class="btn-primary-3d" type="button" onclick="goToWorldPage(${currentWorld.id})">
                Enter ${currentWorld.name} →
              </button>
              <button class="btn-secondary-3d home-talk-lumi-btn" type="button" onclick="setPage('talk')">
                🎙️ Talk with Lumi
              </button>
            </div>
          </div>
          ${getFoxSvg(getActiveFoxStyle(), 'celebrate')}
        </div>

        <div class="how-to-reach-box">
          <span class="page-kicker">QUICK START GUIDE</span>
          <h2>${t.guide_title}</h2>
          <div class="steps-guide-grid">
            <div class="guide-step-card">
              <span class="guide-step-num">${t.step1_badge}</span>
              <strong>${t.step1_title}</strong>
              <p>${t.step1_desc}</p>
            </div>
            <div class="guide-step-card">
              <span class="guide-step-num">${t.step2_badge}</span>
              <strong>${t.step2_title}</strong>
              <p>${t.step2_desc}</p>
            </div>
            <div class="guide-step-card">
              <span class="guide-step-num">${t.step3_badge}</span>
              <strong>${t.step3_title}</strong>
              <p>${t.step3_desc}</p>
            </div>
          </div>
        </div>

        <div class="level-status-strip">
          <div>
            <span class="page-kicker">ADAPTED LEARNING TRACK</span>
            <h2>${level.badge} ${level.label}</h2>
            <p>${level.description}</p>
          </div>
          <button class="btn-secondary-3d" type="button" onclick="startLevelTest()">Adjust Level</button>
        </div>

        <h2 class="section-heading">Choose a World Gate</h2>
        <div class="home-worlds-grid">${worldsCardsHtml}</div>
      </section>
    `;
    return;
  }

  if (state.page === 'test') {
    if (!state.testFinishedSummary) {
      const q = PLACEMENT_QUESTIONS[state.testIndex];
      const dotsHtml = PLACEMENT_QUESTIONS.map(
        (item, idx) =>
          `<span class="step-dot ${
            idx < state.testIndex ? 'done' : idx === state.testIndex ? 'active' : ''
          }"></span>`
      ).join('');

      const hintText = q.hint?.[state.helperLang] || q.hint?.en || '';

      container.innerHTML = `
        <section class="page-test">
          <div class="page-topbar-inline">
            <div>
              <span class="page-kicker">ENGLISH PLACEMENT TEST</span>
              <h1>Find Your Starting Level</h1>
            </div>
            <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
          </div>
          <div class="test-card">
            <div class="test-progress-row">
              <span>Question ${state.testIndex + 1} of ${PLACEMENT_QUESTIONS.length}</span>
              <span class="test-skill-tag">${q.skill}</span>
            </div>
            <div class="test-step-dots">${dotsHtml}</div>
            <h2>${q.question}</h2>
            ${hintText ? `<div class="helper-box-inline">${hintText}</div>` : ''}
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
            <div>
              <span class="page-kicker">PLACEMENT COMPLETE</span>
              <h1>Your Adapted English Level</h1>
            </div>
            <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
          </div>
          <div class="test-result-card">
            <span class="result-badge">${resProfile.badge} ${resProfile.label}</span>
            <h2>CurioFun is now tailored to ${resProfile.label}!</h2>
            <p>
              Score: <strong>${state.testFinishedSummary.score} / ${
        state.testFinishedSummary.maxScore
      }</strong> (+50 XP bonus). ${resProfile.description}
            </p>
            <div class="home-cta-row">
              <button class="btn-primary-3d" type="button" onclick="goToWorldPage(${currentWorld.id})">
                Start Quests in ${currentWorld.name} →
              </button>
              <button class="btn-secondary-3d" type="button" onclick="startLevelTest()">Retake Test</button>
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
                <span class="world-index">WORLD ${world.id}</span>
                <h2>${world.name}</h2>
                <p>${world.subtitle}</p>
              </div>
            </div>
            <div class="adventure-row-right">
              <span class="progress-chip">${done} / ${list.length} done</span>
              <button
                class="btn-primary-3d"
                type="button"
                ${!world.unlocked ? 'disabled' : ''}
                onclick="goToWorldPage(${world.id})"
              >
                ${world.unlocked ? 'Open World →' : 'Locked'}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <section class="page-adventure">
        <div class="page-topbar-inline">
          <div>
            <span class="page-kicker">WORLDS MAP • ${level.label}</span>
            <h1>English Adventure Worlds</h1>
          </div>
          <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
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
              <span>${ch.icon} QUEST 0${index + 1}</span>
              <span>${isDone ? '✓ Completed' : `+${ch.gems} 💎 • +${adaptedXp} XP`}</span>
            </div>
            <h3>${ch.title}</h3>
            <p>${ch.prompt}</p>
            <button
              class="btn-primary-3d"
              type="button"
              ${!isAvailable ? 'disabled' : ''}
              onclick="openChallengeById('${ch.id}')"
            >
              ${isDone ? 'Play Again' : isAvailable ? 'Start Quest' : 'Next Quest'}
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
            <span class="door-kicker">GATE TO NEXT WORLD</span>
            <h2>${currentWorld.doorName}</h2>
            <p>
              ${
                nextWorld.unlocked
                  ? `${nextWorld.name} is unlocked! Jump right in.`
                  : `Complete all quests in this world and gather ${currentWorld.requiredGems} gems to unlock ${nextWorld.name}.`
              }
            </p>
            ${
              nextWorld.unlocked
                ? `<button class="btn-primary-3d" type="button" onclick="goToWorldPage(${nextWorld.id})">Enter ${nextWorld.name} →</button>`
                : `<button class="btn-amber-3d" type="button" ${
                    !canUnlockNext ? 'disabled' : ''
                  } onclick="handleOpenDoorToNextWorld()">
                    ${
                      canUnlockNext
                        ? `Open ${currentWorld.doorName} (${currentWorld.requiredGems} 💎)`
                        : `Gems: ${state.gems} / ${currentWorld.requiredGems} 💎`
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
          <div class="world-floating-art">
            ${currentWorld.sceneArt
              .slice(0, 4)
              .map((art, i) => `<span class="scene-sticker s-${i}">${art}</span>`)
              .join('')}
          </div>
          <div>
            <button class="btn-back light" type="button" onclick="setPage('aventure')">← All Worlds</button>
            <span class="world-pill-badge">
              WORLD ${currentWorld.id} • ${level.label} • ${doneCount}/${challenges.length} QUESTS
            </span>
            <h1>${currentWorld.badge} ${currentWorld.name}</h1>
            <p>${currentWorld.subtitle}</p>
          </div>
        </div>

        <div class="trail-container">
          <svg class="trail-svg-line" viewBox="0 0 100 420" preserveAspectRatio="none">
            <path
              d="M 50 15 C 88 85, 12 155, 50 225 C 88 295, 12 355, 50 405"
              fill="none"
              stroke="#94D2BD"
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
          <p>${ex.prompt}</p>
          <div class="express-footer">
            <span>+${ex.xp} XP • +${ex.gems} 💎</span>
            <button class="btn-primary-3d" type="button" onclick="openChallengeById('${ex.id}')">
              ${done ? 'Replay' : 'Play'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <section class="page-express">
        <div class="page-topbar-inline">
          <div>
            <span class="page-kicker">FAST ENGLISH PRACTICE</span>
            <h1>Quick Drills</h1>
          </div>
          <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
        </div>
        <div class="express-grid">${drillsHtml}</div>
      </section>
    `;
    return;
  }

  if (state.page === 'trophees') {
    const trophies = [
      {
        id: 't1',
        icon: '📝',
        title: 'Placement Explorer',
        desc: 'Complete the English level test',
        unlocked: state.hasTakenTest
      },
      {
        id: 't2',
        icon: '🌱',
        title: 'First Words',
        desc: 'Solve at least 1 English challenge',
        unlocked: state.completedIds.length >= 1
      },
      {
        id: 't3',
        icon: '💎',
        title: 'Gem Collector',
        desc: 'Hold at least 2 gems',
        unlocked: state.gems >= 2
      },
      {
        id: 't4',
        icon: '🌊',
        title: 'Coral Voyager',
        desc: 'Unlock the Coral Sea world',
        unlocked: Boolean(state.worlds[1]?.unlocked)
      }
    ];

    container.innerHTML = `
      <section class="page-trophies">
        <div class="page-topbar-inline">
          <div>
            <span class="page-kicker">ACHIEVEMENT HALL</span>
            <h1>Trophies</h1>
          </div>
          <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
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
                  <p>${tr.desc}</p>
                  <span class="trophy-badge">${tr.unlocked ? 'Unlocked' : 'Locked'}</span>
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
          <div>
            <span class="page-kicker">CUSTOMIZATION</span>
            <h1>Foxy Style Studio</h1>
          </div>
          <button class="btn-back" type="button" onclick="setPage('accueil')">← Home</button>
        </div>
        <div class="style-studio">
          <div class="style-preview-card">
            ${getFoxSvg(activeStyle, 'celebrate')}
            <h2>${activeStyle.name}</h2>
            <p>Your guide wears this cap across every page.</p>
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
                  <div>
                    <strong>${st.name}</strong>
                    <small style="display:block;color:var(--muted)">${
                      st.id === state.selectedFoxStyleId ? 'Equipped' : 'Click to equip'
                    }</small>
                  </div>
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
    setPage('accueil', 'Back to CurioFun Home!');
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

// ==========================================
// CURIOFUN - LUMI VOICE CONNECTION
// ==========================================

// Recevoir et vérifier la réponse orale
window.lumiHasActiveChallenge = function() {
    return Boolean(state.activeChallenge);
};

window.lumiHasActiveChallenge = function () {
    return Boolean(state.activeChallenge);
};

window.lumiHandleVoiceAnswer = function(transcript) {
    const ch = state.activeChallenge;

    if (!ch) return;

    const normalize = (value) => {
        return String(value)
            .toLowerCase()
            .replace(/[.,!?]/g, "")
            .replace(/\s+/g, " ")
            .trim()
            .replace(/^(a|an|the) /, "");
    };

    const spokenAnswer = normalize(transcript);

    const matches = ch.choices
        .map((choice, index) => ({
            index: index,
            text: normalize(choice)
        }))
        .filter(choice => choice.text === spokenAnswer);

    const feedback = document.getElementById("lumi-voice-feedback");

    if (matches.length === 1) {
        feedback.textContent = "You answered: " + transcript;
        handleChallengeAnswer(matches[0].index);
    } else {
        feedback.textContent =
            "I didn't catch that. Please say one of the choices.";

        lumiSpeak("Please say one of the choices again.");
    }
};

// Connecter les deux boutons de Lumi
document.addEventListener("DOMContentLoaded", () => {

    const listenBtn = document.getElementById("lumi-listen-btn");
    const micBtn = document.getElementById("lumi-mic-btn");
    const feedback = document.getElementById("lumi-voice-feedback");

    listenBtn.addEventListener("click", () => {
        if (!state.activeChallenge) return;

        lumiSpeak(state.activeChallenge.prompt);
        feedback.textContent = "Lumi is reading the question...";
    });

    micBtn.addEventListener("click", () => {
        if (!state.activeChallenge) return;

        if (!window.lumiVoiceSupported) {
            feedback.textContent =
                "Voice recognition is not available in this browser.";
            return;
        }

        feedback.textContent = "🎤 Lumi is listening...";
        lumiStartListening();
    });

});
