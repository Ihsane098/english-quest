
const {
    evaluateLevel
} = require("./services/level-test.service");

async function testLevel() {

    const answers = [
        {
            category: "Vocabulary",
            difficulty: "Easy",
            question: "What is the English word for pomme?",
            studentAnswer: "Apple",
            correctAnswer: "Apple"
        },
        {
            category: "Grammar",
            difficulty: "Medium",
            question: "She ___ to school every day.",
            studentAnswer: "go",
            correctAnswer: "goes"
        },
        {
            category: "Grammar",
            difficulty: "Medium",
            question: "Yesterday, I ___ football.",
            studentAnswer: "play",
            correctAnswer: "played"
        },
        {
            category: "Reading",
            difficulty: "Easy",
            question: "Tom has a red bike. What color is his bike?",
            studentAnswer: "Red",
            correctAnswer: "Red"
        }
    ];

    try {

        const result = await evaluateLevel(answers);

        console.log("Evaluation IA reussie !");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {

        console.error("Erreur :", error.message);

    }
}

testLevel();
