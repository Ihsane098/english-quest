'use strict';

// Contenus locaux de secours. Ils ne remplacent pas une génération IA adaptative,
// mais garantissent une histoire sûre pour chaque monde et chaque niveau.
const stories = {
  "prairie-soleil": {
    Starter: {
      title: "The Rabbit in the Green Forest", emoji: "🐇🌳",
      english: "A small rabbit lives in a green forest. Every morning, it looks for fresh carrots. One day, a yellow bird sits beside a tall tree. The rabbit says hello. They walk to a little river and drink cool water. Then they play together under the warm sun.",
      words: [
        { en: "rabbit", translations: { fr: "lapin", ar: "أرنب", es: "conejo", en: "a small animal with long ears" } },
        { en: "forest", translations: { fr: "forêt", ar: "غابة", es: "bosque", en: "a place with many trees" } },
        { en: "river", translations: { fr: "rivière", ar: "نهر", es: "río", en: "water that flows" } }
      ],
      questions: [
        { question: "Where does the rabbit live?", options: [{id:"A",label:"In a forest"},{id:"B",label:"In a school"},{id:"C",label:"In a shop"}], correctOptionId:"A", explanation:{fr:"Le texte dit que le lapin vit dans une forêt.",ar:"يقول النص إن الأرنب يعيش في غابة.",es:"El texto dice que el conejo vive en un bosque.",en:"The story says the rabbit lives in a forest."}, objectiveSuffix: "r1" },
        { question: "What does the rabbit look for?", options: [{id:"A",label:"Books"},{id:"B",label:"Carrots"},{id:"C",label:"Shoes"}], correctOptionId:"B", explanation:{fr:"Chaque matin, le lapin cherche des carottes.",ar:"يبحث الأرنب عن الجزر كل صباح.",es:"Cada mañana, el conejo busca zanahorias.",en:"Every morning, the rabbit looks for carrots."}, objectiveSuffix: "r1" },
        { question: "What animal sits by the tree?", options: [{id:"A",label:"A yellow bird"},{id:"B",label:"A fish"},{id:"C",label:"A horse"}], correctOptionId:"A", explanation:{fr:"Un oiseau jaune se pose près d'un arbre.",ar:"يقف طائر أصفر قرب شجرة.",es:"Un pájaro amarillo se posa junto a un árbol.",en:"A yellow bird sits beside the tree."}, objectiveSuffix: "r1" }
      ]
    },
    Explorer: {
      title: "A New Friend in the Forest", emoji: "🦊🌲",
      english: "Maya walks through the forest after breakfast. She sees a little fox looking for its family. The fox is friendly, but it feels worried because it cannot find the path home. Maya notices small paw prints near a stream. Together, they follow the prints and soon meet the fox's family. Everyone is happy to be together again.",
      words: [
        { en: "forest", translations: { fr: "forêt", ar: "غابة", es: "bosque", en: "a place with many trees" } },
        { en: "stream", translations: { fr: "ruisseau", ar: "جدول", es: "arroyo", en: "a small river" } },
        { en: "paw prints", translations: { fr: "empreintes de pattes", ar: "آثار الأقدام", es: "huellas", en: "marks left by an animal's feet" } }
      ],
      questions: [
        { question: "Why does the fox feel worried?", options: [{id:"A",label:"It is hungry"},{id:"B",label:"It cannot find its way home"},{id:"C",label:"It is sleepy"}], correctOptionId:"B", explanation:{fr:"Le renard ne retrouve pas le chemin de sa maison.",ar:"لا يستطيع الثعلب العثور على طريق العودة إلى منزله.",es:"El zorro no encuentra el camino a casa.",en:"The fox cannot find the path home."}, objectiveSuffix: "r1" },
        { question: "What does Maya notice near the stream?", options: [{id:"A",label:"Paw prints"},{id:"B",label:"A red bag"},{id:"C",label:"A bird's nest"}], correctOptionId:"A", explanation:{fr:"Maya remarque des empreintes près du ruisseau.",ar:"تلاحظ مايا آثار أقدام قرب الجدول.",es:"Maya ve huellas cerca del arroyo.",en:"Maya notices paw prints near the stream."}, objectiveSuffix: "r1" },
        { question: "How does the story end?", options: [{id:"A",label:"Maya goes to school"},{id:"B",label:"The fox finds its family"},{id:"C",label:"It starts to rain"}], correctOptionId:"B", explanation:{fr:"Le renard retrouve sa famille à la fin.",ar:"يعثر الثعلب على عائلته في النهاية.",es:"El zorro encuentra a su familia al final.",en:"The fox finds its family at the end."}, objectiveSuffix: "r1" }
      ]
    },
    Adventurer: {
      title: "The Forest Helpers", emoji: "🦉🌿",
      english: "After a windy night, Lina discovers that a young owl has fallen from a low branch. The owl is not hurt, but it cannot reach its nest. Lina asks her grandfather for help. They watch the parent owls from a safe distance and find a stronger branch nearby. With care, the young owl climbs back to its nest. Lina learns that helping nature sometimes means observing patiently and asking an adult for support.",
      words: [
        { en: "branch", translations: { fr: "branche", ar: "غصن", es: "rama", en: "part of a tree that grows from its trunk" } },
        { en: "patiently", translations: { fr: "avec patience", ar: "بصبر", es: "con paciencia", en: "in a calm way while waiting" } },
        { en: "distance", translations: { fr: "distance", ar: "مسافة", es: "distancia", en: "the space between two places" } }
      ],
      questions: [
        { question: "Why does Lina ask her grandfather for help?", options: [{id:"A",label:"The owl cannot reach its nest"},{id:"B",label:"She lost her book"},{id:"C",label:"The forest is closed"}], correctOptionId:"A", explanation:{fr:"Le jeune hibou ne peut pas rejoindre son nid.",ar:"لا يستطيع البوم الصغير العودة إلى عشه.",es:"El búho joven no puede llegar a su nido.",en:"The young owl cannot reach its nest."}, objectiveSuffix: "r1" },
        { question: "What do Lina and her grandfather do first?", options: [{id:"A",label:"They take the owl home"},{id:"B",label:"They observe the parent owls safely"},{id:"C",label:"They leave the forest"}], correctOptionId:"B", explanation:{fr:"Ils observent d'abord les parents à distance.",ar:"يراقبان الوالدين أولاً من مسافة آمنة.",es:"Primero observan a los padres desde una distancia segura.",en:"They first observe the parent owls from a safe distance."}, objectiveSuffix: "r1" },
        { question: "What lesson does Lina learn?", options: [{id:"A",label:"Nature should never be observed"},{id:"B",label:"Helping can require patience and adult support"},{id:"C",label:"Every owl lives in a house"}], correctOptionId:"B", explanation:{fr:"Aider la nature demande parfois de la patience et l'aide d'un adulte.",ar:"تتطلب مساعدة الطبيعة أحياناً الصبر ودعم شخص بالغ.",es:"Ayudar a la naturaleza a veces requiere paciencia y apoyo de un adulto.",en:"Helping nature can require patience and adult support."}, objectiveSuffix: "r1" }
      ]
    }
  },
  "cascade-cristal": {
    Starter: {
      title: "The Colorful Rainy Day", emoji: "🌈☔",
      english: "It is a rainy morning. Adam looks out of the window and sees grey clouds. He puts on his blue coat and takes a small yellow umbrella. After the rain, the sun comes out. A bright rainbow appears in the sky. Adam smiles because he loves sunny days and colorful rainbows.",
      words: [
        { en: "rainy", translations: { fr: "pluvieux", ar: "ممطر", es: "lluvioso", en: "with a lot of rain" } },
        { en: "umbrella", translations: { fr: "parapluie", ar: "مظلة", es: "paraguas", en: "something used to stay dry in rain" } },
        { en: "rainbow", translations: { fr: "arc-en-ciel", ar: "قوس قزح", es: "arcoíris", en: "many colors in the sky after rain" } }
      ],
      questions: [
        { question: "What color is Adam's coat?", options: [{id:"A",label:"Blue"},{id:"B",label:"Green"},{id:"C",label:"Black"}], correctOptionId:"A", explanation:{fr:"Le manteau d'Adam est bleu.",ar:"معطف آدم أزرق.",es:"El abrigo de Adam es azul.",en:"Adam's coat is blue."}, objectiveSuffix: "r1" },
        { question: "What does Adam take?", options: [{id:"A",label:"A book"},{id:"B",label:"An umbrella"},{id:"C",label:"A ball"}], correctOptionId:"B", explanation:{fr:"Il prend un petit parapluie jaune.",ar:"يأخذ مظلة صفراء صغيرة.",es:"Lleva un paraguas amarillo pequeño.",en:"He takes a small yellow umbrella."}, objectiveSuffix: "r1" },
        { question: "What appears after the rain?", options: [{id:"A",label:"A rainbow"},{id:"B",label:"A snowman"},{id:"C",label:"A boat"}], correctOptionId:"A", explanation:{fr:"Un arc-en-ciel apparaît après la pluie.",ar:"يظهر قوس قزح بعد المطر.",es:"Aparece un arcoíris después de la lluvia.",en:"A rainbow appears after the rain."}, objectiveSuffix: "r1" }
      ]
    },
    Explorer: {
      title: "Following the Weather", emoji: "🌦️💧",
      english: "Nora and Sami plan a picnic beside Crystal Waterfall. In the morning, dark clouds cover the sky, so they check the weather forecast. It says that light rain will stop before noon. They pack their sandwiches and a red umbrella. Later, the clouds move away and the sun shines on the waterfall. The friends enjoy their picnic and describe the changing weather.",
      words: [
        { en: "forecast", translations: { fr: "prévision", ar: "توقعات", es: "pronóstico", en: "a report about expected weather" } },
        { en: "clouds", translations: { fr: "nuages", ar: "غيوم", es: "nubes", en: "white or grey shapes in the sky" } },
        { en: "waterfall", translations: { fr: "cascade", ar: "شلال", es: "cascada", en: "water falling from a high place" } }
      ],
      questions: [
        { question: "Why do the friends check the forecast?", options: [{id:"A",label:"They want to know the weather"},{id:"B",label:"They are looking for a bus"},{id:"C",label:"They need a new map"}], correctOptionId:"A", explanation:{fr:"Ils vérifient la météo pour savoir quel temps il fera.",ar:"يتحققان من الطقس لمعرفة حالة الجو.",es:"Consultan el pronóstico para saber qué tiempo hará.",en:"They check the forecast to learn about the weather."}, objectiveSuffix: "r1" },
        { question: "When is the rain expected to stop?", options: [{id:"A",label:"After midnight"},{id:"B",label:"Before noon"},{id:"C",label:"Tomorrow evening"}], correctOptionId:"B", explanation:{fr:"La prévision indique que la pluie s'arrêtera avant midi.",ar:"تشير التوقعات إلى أن المطر سيتوقف قبل الظهر.",es:"El pronóstico dice que la lluvia terminará antes del mediodía.",en:"The forecast says the rain will stop before noon."}, objectiveSuffix: "r1" },
        { question: "What happens later?", options: [{id:"A",label:"Snow covers the waterfall"},{id:"B",label:"The sun shines"},{id:"C",label:"The friends go to school"}], correctOptionId:"B", explanation:{fr:"Plus tard, les nuages partent et le soleil brille.",ar:"لاحقاً، تختفي الغيوم وتشرق الشمس.",es:"Más tarde, las nubes se van y brilla el sol.",en:"Later, the clouds move away and the sun shines."}, objectiveSuffix: "r1" }
      ]
    },
    Adventurer: {
      title: "A Change in the Sky", emoji: "🌤️🏞️",
      english: "During a class visit to Crystal Waterfall, the students notice that the sky changes quickly. At first, a cool breeze moves the clouds across the mountains. A few minutes later, light rain begins, and the teacher guides everyone under a sheltered viewing area. Soon the rain stops, leaving tiny drops on the leaves. The students compare the weather before and after the shower and explain how clouds, wind, and sunlight affect the landscape.",
      words: [
        { en: "breeze", translations: { fr: "brise", ar: "نسيم", es: "brisa", en: "a light wind" } },
        { en: "sheltered", translations: { fr: "à l'abri", ar: "محمي", es: "protegido", en: "protected from wind or rain" } },
        { en: "landscape", translations: { fr: "paysage", ar: "منظر طبيعي", es: "paisaje", en: "the view of an area of land" } }
      ],
      questions: [
        { question: "Where do the students go during the visit?", options: [{id:"A",label:"Crystal Waterfall"},{id:"B",label:"A shopping centre"},{id:"C",label:"A sports stadium"}], correctOptionId:"A", explanation:{fr:"La classe visite la cascade Crystal Waterfall.",ar:"يزور التلاميذ شلال كريستال.",es:"La clase visita la Cascada Cristal.",en:"The class visits Crystal Waterfall."}, objectiveSuffix: "r1" },
        { question: "Why does the teacher guide the students to a sheltered area?", options: [{id:"A",label:"Light rain begins"},{id:"B",label:"They are hungry"},{id:"C",label:"The bus arrives"}], correctOptionId:"A", explanation:{fr:"La pluie commence, alors le groupe se met à l'abri.",ar:"يبدأ المطر، لذلك يقودهم المعلم إلى مكان محمي.",es:"Empieza a llover, así que el grupo busca refugio.",en:"Light rain begins, so the group moves to shelter."}, objectiveSuffix: "r1" },
        { question: "What do the students compare?", options: [{id:"A",label:"Two different books"},{id:"B",label:"The weather before and after the shower"},{id:"C",label:"Their lunch boxes"}], correctOptionId:"B", explanation:{fr:"Ils comparent le temps avant et après l'averse.",ar:"يقارنون الطقس قبل الزخّة وبعدها.",es:"Comparan el tiempo antes y después del chaparrón.",en:"They compare the weather before and after the shower."}, objectiveSuffix: "r1" }
      ]
    }
  },
  "sommets-etoiles": {
    Starter: {
      title: "How Do You Feel?", emoji: "😊⭐",
      english: "Leo wakes up happy because today is his birthday. His sister is excited too. At school, his friend looks sad because he cannot find his favorite pencil. Leo helps him look under the desk. They find the pencil together, and the friend feels happy again. The children smile and share a kind moment.",
      words: [
        { en: "happy", translations: { fr: "heureux", ar: "سعيد", es: "feliz", en: "feeling good" } },
        { en: "excited", translations: { fr: "enthousiaste", ar: "متحمس", es: "emocionado", en: "very happy about something" } },
        { en: "sad", translations: { fr: "triste", ar: "حزين", es: "triste", en: "not feeling happy" } }
      ],
      questions: [
        { question: "Why is Leo happy?", options: [{id:"A",label:"It is his birthday"},{id:"B",label:"It is raining"},{id:"C",label:"He is late"}], correctOptionId:"A", explanation:{fr:"Leo est heureux parce que c'est son anniversaire.",ar:"ليو سعيد لأن اليوم عيد ميلاده.",es:"Leo está feliz porque es su cumpleaños.",en:"Leo is happy because it is his birthday."}, objectiveSuffix: "r1" },
        { question: "How does his friend feel at first?", options: [{id:"A",label:"Sad"},{id:"B",label:"Sleepy"},{id:"C",label:"Angry"}], correctOptionId:"A", explanation:{fr:"Son ami est triste au début.",ar:"يشعر صديقه بالحزن في البداية.",es:"Su amigo está triste al principio.",en:"His friend feels sad at first."}, objectiveSuffix: "r1" },
        { question: "What helps the friend feel better?", options: [{id:"A",label:"A new school"},{id:"B",label:"Finding the pencil"},{id:"C",label:"Going home"}], correctOptionId:"B", explanation:{fr:"Ils retrouvent le crayon ensemble.",ar:"يعثران على القلم معاً.",es:"Encuentran el lápiz juntos.",en:"They find the pencil together."}, objectiveSuffix: "r1" }
      ]
    },
    Explorer: {
      title: "A Brave First Step", emoji: "🧗‍♀️💛",
      english: "Sara feels nervous before joining the school hiking club. She is afraid that the mountain path will be difficult. Her friend Youssef notices her worried face and offers to walk beside her. They take small steps, stop when they need a rest, and encourage each other. At the top, Sara feels proud because she tried something new with a friend.",
      words: [
        { en: "nervous", translations: { fr: "nerveux", ar: "متوتر", es: "nervioso", en: "worried about something" } },
        { en: "encourage", translations: { fr: "encourager", ar: "يشجع", es: "animar", en: "to give someone confidence" } },
        { en: "proud", translations: { fr: "fier", ar: "فخور", es: "orgulloso", en: "pleased with something you did" } }
      ],
      questions: [
        { question: "How does Sara feel before the hike?", options: [{id:"A",label:"Nervous"},{id:"B",label:"Bored"},{id:"C",label:"Sleepy"}], correctOptionId:"A", explanation:{fr:"Sara est nerveuse avant la randonnée.",ar:"تشعر سارة بالتوتر قبل الرحلة.",es:"Sara está nerviosa antes de la caminata.",en:"Sara feels nervous before the hike."}, objectiveSuffix: "r1" },
        { question: "What does Youssef offer to do?", options: [{id:"A",label:"Walk beside Sara"},{id:"B",label:"Go home"},{id:"C",label:"Carry a television"}], correctOptionId:"A", explanation:{fr:"Youssef propose de marcher à côté de Sara.",ar:"يعرض يوسف أن يمشي بجانب سارة.",es:"Youssef ofrece caminar junto a Sara.",en:"Youssef offers to walk beside Sara."}, objectiveSuffix: "r1" },
        { question: "Why does Sara feel proud?", options: [{id:"A",label:"She bought new shoes"},{id:"B",label:"She tried something new"},{id:"C",label:"She finished a book"}], correctOptionId:"B", explanation:{fr:"Elle est fière d'avoir essayé quelque chose de nouveau.",ar:"تشعر بالفخر لأنها جربت شيئاً جديداً.",es:"Está orgullosa porque intentó algo nuevo.",en:"She feels proud because she tried something new."}, objectiveSuffix: "r1" }
      ]
    },
    Adventurer: {
      title: "The Team at Star Summit", emoji: "🌟🤝",
      english: "When the class reaches Star Summit, Amira notices that one teammate is quiet. He seems disappointed because he could not finish the last activity as quickly as the others. Instead of making jokes, Amira asks how he feels and listens carefully. The group decides to complete the activity together. By sharing ideas and encouraging one another, they discover that cooperation can turn disappointment into confidence.",
      words: [
        { en: "disappointed", translations: { fr: "déçu", ar: "يشعر بخيبة أمل", es: "decepcionado", en: "sad because something did not happen as hoped" } },
        { en: "cooperation", translations: { fr: "coopération", ar: "تعاون", es: "cooperación", en: "working together" } },
        { en: "confidence", translations: { fr: "confiance", ar: "ثقة", es: "confianza", en: "belief in your ability" } }
      ],
      questions: [
        { question: "Why is the teammate disappointed?", options: [{id:"A",label:"He could not finish quickly"},{id:"B",label:"He lost his lunch"},{id:"C",label:"He dislikes the mountain"}], correctOptionId:"A", explanation:{fr:"Il n'a pas terminé l'activité aussi vite que les autres.",ar:"لم يتمكن من إنهاء النشاط بسرعة الآخرين.",es:"No pudo terminar la actividad tan rápido como los demás.",en:"He could not finish the activity as quickly as the others."}, objectiveSuffix: "r1" },
        { question: "How does Amira respond?", options: [{id:"A",label:"She laughs at him"},{id:"B",label:"She asks and listens carefully"},{id:"C",label:"She leaves the group"}], correctOptionId:"B", explanation:{fr:"Amira lui demande comment il se sent et l'écoute.",ar:"تسأله أميرة عن شعوره وتستمع إليه جيداً.",es:"Amira le pregunta cómo se siente y lo escucha.",en:"Amira asks how he feels and listens carefully."}, objectiveSuffix: "r1" },
        { question: "What does the group learn?", options: [{id:"A",label:"Cooperation builds confidence"},{id:"B",label:"Working alone is always easier"},{id:"C",label:"Activities should be avoided"}], correctOptionId:"A", explanation:{fr:"La coopération peut transformer la déception en confiance.",ar:"يمكن للتعاون أن يحول خيبة الأمل إلى ثقة.",es:"La cooperación puede convertir la decepción en confianza.",en:"Cooperation can turn disappointment into confidence."}, objectiveSuffix: "r1" }
      ]
    }
  },
  "chateau-nuages": {
    Starter: {
      title: "A Busy Day at the Castle", emoji: "🏰📚",
      english: "Mina visits a sunny castle with her class. She sees a big garden, a red door, and a tall tower. A guide shows the children an old map. Mina points to the kitchen and says, I can see a table. Her teacher smiles because she remembers many words from the lesson.",
      words: [
        { en: "castle", translations: { fr: "château", ar: "قلعة", es: "castillo", en: "a large old building" } },
        { en: "tower", translations: { fr: "tour", ar: "برج", es: "torre", en: "a tall part of a building" } },
        { en: "map", translations: { fr: "carte", ar: "خريطة", es: "mapa", en: "a drawing that shows places" } }
      ],
      questions: [
        { question: "Where does Mina go?", options: [{id:"A",label:"A castle"},{id:"B",label:"A beach"},{id:"C",label:"A hospital"}], correctOptionId:"A", explanation:{fr:"Mina visite un château avec sa classe.",ar:"تزور مينا قلعة مع صفها.",es:"Mina visita un castillo con su clase.",en:"Mina visits a castle with her class."}, objectiveSuffix: "r1" },
        { question: "What does the guide show?", options: [{id:"A",label:"A toy"},{id:"B",label:"An old map"},{id:"C",label:"A sandwich"}], correctOptionId:"B", explanation:{fr:"Le guide montre une vieille carte.",ar:"يعرض المرشد خريطة قديمة.",es:"El guía muestra un mapa antiguo.",en:"The guide shows an old map."}, objectiveSuffix: "r1" },
        { question: "Which place does Mina name?", options: [{id:"A",label:"The kitchen"},{id:"B",label:"The airport"},{id:"C",label:"The cinema"}], correctOptionId:"A", explanation:{fr:"Mina montre la cuisine sur la carte.",ar:"تشير مينا إلى المطبخ على الخريطة.",es:"Mina señala la cocina en el mapa.",en:"Mina points to the kitchen on the map."}, objectiveSuffix: "r1" }
      ]
    },
    Explorer: {
      title: "The Mystery of the Cloud Castle", emoji: "🏰☁️",
      english: "During a visit to Cloud Castle, Omar and his cousin receive a small mission. They must find three objects described on a card: a silver key, a round mirror, and a blue book. Omar reads each clue aloud while his cousin searches the rooms. They find the key beside a window, the mirror near the stairs, and the book on a wooden shelf. Their careful reading helps them finish the mission.",
      words: [
        { en: "clue", translations: { fr: "indice", ar: "دليل", es: "pista", en: "information that helps solve a puzzle" } },
        { en: "mirror", translations: { fr: "miroir", ar: "مرآة", es: "espejo", en: "something that shows your reflection" } },
        { en: "shelf", translations: { fr: "étagère", ar: "رف", es: "estante", en: "a flat place for keeping objects" } }
      ],
      questions: [
        { question: "How many objects must they find?", options: [{id:"A",label:"Two"},{id:"B",label:"Three"},{id:"C",label:"Five"}], correctOptionId:"B", explanation:{fr:"Ils doivent trouver trois objets.",ar:"يجب أن يجدا ثلاثة أشياء.",es:"Deben encontrar tres objetos.",en:"They must find three objects."}, objectiveSuffix: "r1" },
        { question: "Where is the mirror?", options: [{id:"A",label:"Near the stairs"},{id:"B",label:"Beside the window"},{id:"C",label:"Under the table"}], correctOptionId:"A", explanation:{fr:"Le miroir se trouve près des escaliers.",ar:"توجد المرآة قرب السلالم.",es:"El espejo está cerca de las escaleras.",en:"The mirror is near the stairs."}, objectiveSuffix: "r1" },
        { question: "What helps them finish the mission?", options: [{id:"A",label:"Running quickly"},{id:"B",label:"Careful reading"},{id:"C",label:"Guessing every answer"}], correctOptionId:"B", explanation:{fr:"Ils réussissent grâce à une lecture attentive.",ar:"ينجحان بفضل القراءة المتأنية.",es:"Terminan gracias a una lectura cuidadosa.",en:"Careful reading helps them finish."}, objectiveSuffix: "r1" }
      ]
    },
    Adventurer: {
      title: "The Castle's Forgotten Journal", emoji: "📖🏰",
      english: "While exploring Cloud Castle, Salma discovers a journal describing how the building was used long ago. One page explains that visitors stored important objects in a room beside the library. Another page contains directions written with comparative words: the eastern tower is taller than the western tower, while the garden path is shorter than the road near the gate. Salma compares the clues with the castle map and identifies the correct room.",
      words: [
        { en: "journal", translations: { fr: "journal", ar: "مذكرات", es: "diario", en: "a book where events or notes are written" } },
        { en: "directions", translations: { fr: "indications", ar: "اتجاهات", es: "indicaciones", en: "instructions that explain where to go" } },
        { en: "comparative", translations: { fr: "comparatif", ar: "صيغة المقارنة", es: "comparativo", en: "a form used to compare two things" } }
      ],
      questions: [
        { question: "What does Salma discover?", options: [{id:"A",label:"A journal"},{id:"B",label:"A new phone"},{id:"C",label:"A sports ticket"}], correctOptionId:"A", explanation:{fr:"Salma découvre un journal qui décrit le château.",ar:"تكتشف سلمى مذكرات تصف القلعة.",es:"Salma descubre un diario que describe el castillo.",en:"Salma discovers a journal about the castle."}, objectiveSuffix: "r1" },
        { question: "Which tower is taller?", options: [{id:"A",label:"The western tower"},{id:"B",label:"The eastern tower"},{id:"C",label:"Both are described as equal"}], correctOptionId:"B", explanation:{fr:"Le texte indique que la tour est est plus haute.",ar:"يذكر النص أن البرج الشرقي أطول.",es:"El texto dice que la torre oriental es más alta.",en:"The text says the eastern tower is taller."}, objectiveSuffix: "r1" },
        { question: "How does Salma identify the room?", options: [{id:"A",label:"She follows the clues and map"},{id:"B",label:"She asks the journal to speak"},{id:"C",label:"She chooses randomly"}], correctOptionId:"A", explanation:{fr:"Elle compare les indices avec le plan du château.",ar:"تقارن الأدلة بخريطة القلعة.",es:"Compara las pistas con el mapa del castillo.",en:"She compares the clues with the castle map."}, objectiveSuffix: "r1" }
      ]
    }
  }
};

module.exports = stories;
