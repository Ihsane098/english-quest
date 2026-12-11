'use strict';

// Banque de secours limitée aux notions vérifiées. Ajouter une notion ici
// seulement après validation pédagogique de son contenu.
module.exports = {
  "prairie-soleil-explorer-g1": {
    fr: {
      title: "Le présent simple avec he et she",
      encouragement: "Tu progresses bien ! Regardons cette règle ensemble.",
      identifiedDifficulty: "Oubli du s à la troisième personne du singulier.",
      explanation: "Au présent simple, avec he, she ou it, on ajoute généralement -s au verbe.",
      rule: "He / She / It + verbe avec -s",
      tip: "Quand tu vois he, she ou it, vérifie la fin du verbe.",
      practiceExplanation: "Avec she, on ajoute -s : she eats."
    },
    ar: {
      title: "المضارع البسيط مع he و she",
      encouragement: "أنت تتقدم جيداً! لنراجع هذه القاعدة معاً.",
      identifiedDifficulty: "نسيان إضافة s مع الغائب المفرد.",
      explanation: "في المضارع البسيط نضيف غالباً s إلى الفعل مع he أو she أو it.",
      rule: "He / She / It + الفعل مع s",
      tip: "عندما ترى he أو she أو it، تحقق من نهاية الفعل.",
      practiceExplanation: "نضيف s مع she: she eats."
    },
    es: {
      title: "El presente simple con he y she",
      encouragement: "¡Vas progresando! Veamos esta regla juntos.",
      identifiedDifficulty: "Olvidar la s con la tercera persona del singular.",
      explanation: "En presente simple, normalmente añadimos -s al verbo con he, she o it.",
      rule: "He / She / It + verbo con -s",
      tip: "Cuando veas he, she o it, revisa el final del verbo.",
      practiceExplanation: "Con she añadimos -s: she eats."
    },
    en: {
      title: "The present simple with he and she",
      encouragement: "You are making progress! Let's look at this rule together.",
      identifiedDifficulty: "Forgetting the -s ending with he, she, or it.",
      explanation: "In the present simple, we usually add -s to the verb with he, she, or it.",
      rule: "He / She / It + verb with -s",
      tip: "When you see he, she, or it, check the end of the verb.",
      practiceExplanation: "With she, add -s: she eats."
    },
    examples: [
      { en: "I play football.", translations: {fr:"Je joue au football.",ar:"أنا ألعب كرة القدم.",es:"Juego al fútbol.",en:"I play football."} },
      { en: "He plays football.", translations: {fr:"Il joue au football.",ar:"هو يلعب كرة القدم.",es:"Él juega al fútbol.",en:"He plays football."} }
    ],
    practiceQuestion: {
      question: "She ___ apples.",
      options: [{id:"A",label:"eat"},{id:"B",label:"eats"},{id:"C",label:"eating"}],
      correctOptionId: "B"
    }
  },
  "prairie-soleil-explorer-v1": {
    fr: {
      title: "Choisir le bon mot pour parler des animaux",
      encouragement: "Bonne tentative ! Apprenons à reconnaître les mots des animaux.",
      identifiedDifficulty: "Confusion entre plusieurs noms d'animaux.",
      explanation: "Associe chaque mot anglais à un animal précis. Répète le mot et imagine l'animal pour mieux le mémoriser.",
      rule: "animal word = nom d'un animal",
      tip: "Apprends le mot avec une image et une phrase courte.",
      practiceExplanation: "Rabbit signifie lapin."
    },
    ar: {
      title: "اختيار الكلمة المناسبة للحيوانات",
      encouragement: "محاولة جيدة! لنتعلم أسماء الحيوانات.",
      identifiedDifficulty: "الخلط بين أسماء الحيوانات المختلفة.",
      explanation: "اربط كل كلمة إنجليزية بحيوان محدد. كرر الكلمة وتخيل الحيوان لتتذكرها.",
      rule: "animal word = اسم حيوان",
      tip: "تعلم الكلمة مع صورة وجملة قصيرة.",
      practiceExplanation: "Rabbit تعني أرنب."
    },
    es: {
      title: "Elegir la palabra correcta para los animales",
      encouragement: "¡Buen intento! Aprendamos los nombres de los animales.",
      identifiedDifficulty: "Confundir diferentes nombres de animales.",
      explanation: "Relaciona cada palabra inglesa con un animal concreto. Repite la palabra e imagina el animal.",
      rule: "animal word = nombre de un animal",
      tip: "Aprende la palabra con una imagen y una frase corta.",
      practiceExplanation: "Rabbit significa conejo."
    },
    en: {
      title: "Choosing the correct animal word",
      encouragement: "Good try! Let's practise animal words.",
      identifiedDifficulty: "Mixing up different animal names.",
      explanation: "Connect each English word with one animal. Say the word and picture the animal to help you remember it.",
      rule: "animal word = the name of an animal",
      tip: "Learn each word with a picture and a short sentence.",
      practiceExplanation: "Rabbit is the name of an animal with long ears."
    },
    examples: [
      { en: "A rabbit is small.", translations: {fr:"Un lapin est petit.",ar:"الأرنب صغير.",es:"Un conejo es pequeño.",en:"A rabbit is small."} },
      { en: "A bird can fly.", translations: {fr:"Un oiseau peut voler.",ar:"يمكن للطائر أن يطير.",es:"Un pájaro puede volar.",en:"A bird can fly."} }
    ],
    practiceQuestion: {
      question: "Which word means « lapin »?",
      options: [{id:"A",label:"Rabbit"},{id:"B",label:"River"},{id:"C",label:"Cloud"}],
      correctOptionId: "A"
    }
  },
  "prairie-soleil-explorer-r1": {
    fr: {
      title: "Comprendre les informations d'un texte",
      encouragement: "Tu peux y arriver ! Reprenons le texte calmement.",
      identifiedDifficulty: "Difficulté à repérer une information précise dans le texte.",
      explanation: "Lis la question, cherche les mots importants, puis retrouve dans le texte la phrase qui donne la réponse.",
      rule: "Question → mots-clés → phrase du texte",
      tip: "Ne devine pas tout de suite : cherche une preuve dans l'histoire.",
      practiceExplanation: "La réponse correcte est celle qui correspond à l'information du texte."
    },
    ar: {
      title: "فهم المعلومات في النص",
      encouragement: "يمكنك النجاح! لنقرأ النص بهدوء مرة أخرى.",
      identifiedDifficulty: "صعوبة في العثور على معلومة محددة في النص.",
      explanation: "اقرأ السؤال، وحدد الكلمات المهمة، ثم ابحث في النص عن الجملة التي تقدم الإجابة.",
      rule: "السؤال ← الكلمات المفتاحية ← جملة من النص",
      tip: "لا تخمن مباشرة؛ ابحث عن دليل في القصة.",
      practiceExplanation: "الإجابة الصحيحة هي التي تطابق المعلومة الموجودة في النص."
    },
    es: {
      title: "Comprender la información de un texto",
      encouragement: "¡Puedes hacerlo! Volvamos a leer con calma.",
      identifiedDifficulty: "Dificultad para localizar información concreta en el texto.",
      explanation: "Lee la pregunta, identifica las palabras importantes y busca en el texto la frase que contiene la respuesta.",
      rule: "Pregunta → palabras clave → frase del texto",
      tip: "No adivines enseguida: busca una prueba en la historia.",
      practiceExplanation: "La respuesta correcta coincide con la información del texto."
    },
    en: {
      title: "Finding information in a text",
      encouragement: "You can do it! Let's read carefully again.",
      identifiedDifficulty: "Difficulty finding a specific detail in the text.",
      explanation: "Read the question, notice the important words, and find the sentence in the text that gives the answer.",
      rule: "Question → key words → sentence in the text",
      tip: "Do not guess immediately. Look for evidence in the story.",
      practiceExplanation: "The correct answer matches the information in the text."
    },
    examples: [
      { en: "Mia has a blue bag.", translations: {fr:"Mia a un sac bleu.",ar:"لدى ميا حقيبة زرقاء.",es:"Mia tiene una mochila azul.",en:"Mia has a blue bag."} },
      { en: "She reads a book.", translations: {fr:"Elle lit un livre.",ar:"هي تقرأ كتاباً.",es:"Ella lee un libro.",en:"She reads a book."} }
    ],
    practiceQuestion: {
      question: "Mia has a blue bag. What color is her bag?",
      options: [{id:"A",label:"Green"},{id:"B",label:"Blue"},{id:"C",label:"Red"}],
      correctOptionId: "B"
    }
  }
};
