
const { evaluateLevel } = require("../services/level-test.service");

const questions = require("../data/level-test.questions");

// =========================
// Recuperation des questions
// =========================

function getQuestions(req, res) {

    const publicQuestions = questions.map(q => ({
        id: q.id,
        category: q.category,
        question: q.question,
        options: q.options
    }));

    return res.status(200).json({
        questions: publicQuestions
    });
}

// =========================
// Evaluation du niveau
// =========================

async function evaluateLevelTest(req, res) {

    const { answers } = req.body || {};

    if (
        !Array.isArray(answers) ||
        answers.length !== questions.length
    ) {
        return res.status(400).json({
            message: "Le test doit etre complet"
        });
    }

    const results = [];
    let score = 0;

    for (const question of questions) {

        const matches = answers.filter(
            a => a && a.questionId === question.id
        );

        if (
            matches.length !== 1 ||
            !question.options.includes(
                matches[0].studentAnswer
            )
        ) {
            return res.status(400).json({
                message: "Reponse invalide ou manquante"
            });
        }

        const studentAnswer = matches[0].studentAnswer;

        const isCorrect =
            studentAnswer === question.correctAnswer;

        if (isCorrect) {
            score++;
        }

        results.push({
            category: question.category,
            difficulty: question.difficulty,
            question: question.question,
            studentAnswer: studentAnswer,
            correctAnswer: question.correctAnswer,
            isCorrect: isCorrect
        });
    }

    try {

        // Evaluation pedagogique par l'IA
        const evaluation = await evaluateLevel(results);

        // Sauvegarde MySQL a integrer ensuite

        return res.status(200).json({
            level: evaluation.level,
            cefr: evaluation.cefr,
            score: score,
            maxScore: questions.length,
            strengths: evaluation.strengths,
            weaknesses: evaluation.weaknesses,
            feedback: evaluation.feedback
        });

    } catch (error) {

        console.error(
            "Erreur evaluation IA :",
            error.message
        );

        return res.status(502).json({
            message:
                "Evaluation IA temporairement indisponible"
        });
    }
}

module.exports = {
    getQuestions,
    evaluateLevelTest
};
