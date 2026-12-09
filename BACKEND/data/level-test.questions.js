
const questions = [

    // =========================
    // VOCABULARY
    // =========================

    {
        id: "p1",
        category: "Vocabulary",
        difficulty: "Easy",
        question: "Which animal can fly?",
        options: ["Cat", "Bird", "Dog", "Rabbit"],
        correctAnswer: "Bird"
    },

    {
        id: "p2",
        category: "Vocabulary",
        difficulty: "Easy",
        question: "What is the opposite of hot?",
        options: ["Big", "Fast", "Cold", "Happy"],
        correctAnswer: "Cold"
    },

    {
        id: "p3",
        category: "Vocabulary",
        difficulty: "Medium",
        question: "Where can you borrow books?",
        options: [
            "Hospital",
            "Library",
            "Restaurant",
            "Airport"
        ],
        correctAnswer: "Library"
    },

    {
        id: "p4",
        category: "Vocabulary",
        difficulty: "Medium",
        question: "What does hungry mean?",
        options: [
            "Wanting to sleep",
            "Wanting to drink",
            "Wanting to eat",
            "Wanting to play"
        ],
        correctAnswer: "Wanting to eat"
    },

    // =========================
    // GRAMMAR
    // =========================

    {
        id: "p5",
        category: "Grammar",
        difficulty: "Easy",
        question: "I ___ ten years old.",
        options: ["is", "am", "are", "be"],
        correctAnswer: "am"
    },

    {
        id: "p6",
        category: "Grammar",
        difficulty: "Medium",
        question: "She ___ to school every day.",
        options: ["go", "goes", "going", "gone"],
        correctAnswer: "goes"
    },

    {
        id: "p7",
        category: "Grammar",
        difficulty: "Advanced",
        question: "Yesterday, I ___ football.",
        options: ["play", "plays", "played", "playing"],
        correctAnswer: "played"
    },

    {
        id: "p8",
        category: "Grammar",
        difficulty: "Advanced",
        question: "An elephant is ___ than a cat.",
        options: ["big", "bigger", "biggest", "more big"],
        correctAnswer: "bigger"
    },

    // =========================
    // READING
    // =========================

    {
        id: "p9",
        category: "Reading",
        difficulty: "Easy",
        question:
            "Tom has a red bike. What color is his bike?",
        options: ["Blue", "Green", "Red", "Black"],
        correctAnswer: "Red"
    },

    {
        id: "p10",
        category: "Reading",
        difficulty: "Medium",
        question:
            "Emma usually walks to school, but today " +
            "it is raining, so she takes the bus. " +
            "How does Emma go to school today?",
        options: [
            "On foot",
            "By bus",
            "By train",
            "By bicycle"
        ],
        correctAnswer: "By bus"
    },

    {
        id: "p11",
        category: "Reading",
        difficulty: "Advanced",
        question:
            "Adam wanted to play outside, but it was " +
            "raining. Instead, he stayed at home and " +
            "read a book. Why did Adam stay at home?",
        options: [
            "He was hungry",
            "He was tired",
            "It was raining",
            "He had homework"
        ],
        correctAnswer: "It was raining"
    }

];

module.exports = questions;
