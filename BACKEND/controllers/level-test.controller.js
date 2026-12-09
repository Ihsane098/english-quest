
// Importation des questions
const questions = require("../data/level-test.questions");

// Importation du service IA
const {
    evaluateLevel
} = require("../services/level-test.service");

// Importation des modeles MySQL
const childModel = require("../models/child.model");
const progressModel = require("../models/progress.model");

// Recuperation des questions sans les corrections
function getQuestions(req, res) {

    const publicQuestions = questions.map(question => ({
        id: question.id,
        category: question.category,
        question: question.question,
        options: question.options
    }));

    return res.status(200).json({
        questions: publicQuestions
    });
}

// Evaluation du test de niveau
async function evaluateLevelTest(req, res) {

    try {

        // Identification de l'enfant authentifie
        const childId = Number(req.user?.id);

        if (
            !Number.isSafeInteger(childId) ||
            childId <= 0 ||
            childId > 4294967295
        ) {
            return res.status(401).json({
                message: "Session enfant invalide"
            });
        }

        const child =
            await childModel.findChildById(childId);

        if (!child) {
            return res.status(404).json({
                message: "Profil enfant introuvable"
            });
        }

        // Identification du parent depuis MySQL
        const parentId = Number(child.parentId);

        // Recuperation des reponses
        const { answers } = req.body || {};

        if (
            !Array.isArray(answers) ||
            answers.length !== questions.length
        ) {
            return res.status(400).json({
                message: "Toutes les questions doivent etre completees"
            });
        }

        const results = [];
        const usedIds = new Set();

        // Verification et correction des reponses
        for (const answer of answers) {

            if (!answer || typeof answer !== "object") {
                return res.status(400).json({
                    message: "Reponse invalide"
                });
            }

            const question = questions.find(
                q => q.id === answer.questionId
            );

            if (
                !question ||
                usedIds.has(answer.questionId) ||
                !question.options.includes(answer.studentAnswer)
            ) {
                return res.status(400).json({
                    message: "Question ou reponse invalide"
                });
            }

            usedIds.add(answer.questionId);

            results.push({
                questionId: question.id,
                category: question.category,
                difficulty: question.difficulty,
                question: question.question,
                studentAnswer: answer.studentAnswer,
                correctAnswer: question.correctAnswer,
                isCorrect:
                    answer.studentAnswer === question.correctAnswer
            });
        }

        // Calcul du score par le backend
        const score = results.filter(
            result => result.isCorrect
        ).length;

        // Evaluation pedagogique par l'IA
        let evaluation;

        try {

            evaluation = await evaluateLevel(results);

        } catch (error) {

            console.error(
                "Erreur evaluation IA :",
                error.name
            );

            return res.status(502).json({
                message: "Evaluation IA temporairement indisponible"
            });
        }

        // Sauvegarde du niveau dans MySQL
        await progressModel.updateEnglishLevel({
            childId,
            parentId,
            englishLevel: evaluation.level
        });

        // Retour du resultat final
        return res.status(200).json({
            level: evaluation.level,
            cefr: evaluation.cefr,
            score,
            maxScore: questions.length,
            strengths: evaluation.strengths,
            weaknesses: evaluation.weaknesses,
            feedback: evaluation.feedback,
            has_taken_test: true
        });

    } catch (error) {

        console.error(
            "Erreur test de niveau :",
            error.code || error.name
        );

        return res.status(500).json({
            message: "Impossible de traiter ou sauvegarder le resultat"
        });
    }
}

module.exports = {
    getQuestions,
    evaluateLevelTest
};
