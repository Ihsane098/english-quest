const express = require("express");
const cors = require("cors");

// Chargement des variables d'environnement
require("dotenv").config();

// Importation des routes
const authRoutes = require("./routes/auth.routes");
const childrenRoutes = require("./routes/children.routes");
const levelTestRoutes = require("./routes/level-test.routes");
const lumiChatRoutes = require("./routes/lumi-chat.routes");
const lumiRoutes = require("./routes/lumi.routes");

// Initialisation du serveur
const app = express();
const PORT = process.env.PORT || 3000;

// Configuration des middlewares
app.use(cors());
app.use(express.json({ limit: "20kb" }));

// Route de verification du serveur
app.get("/api/test", (req, res) => {
    res.json({
        message: "Le backend de CurioFun fonctionne !"
    });
});

// Routes d'authentification des parents
app.use("/auth", authRoutes);

// Routes de gestion des profils enfants
app.use("/children", childrenRoutes);

// Routes du test de niveau intelligent
app.use("/api/level-test", levelTestRoutes);

// Conversation vocale de Lumi (prototype)
app.use("/api/chat", lumiChatRoutes);

// Assistance pédagogique contrôlée de Lumi (stories et pratique orale)
app.use("/api/lumi", lumiRoutes);

// Demarrage du serveur
app.listen(PORT, () => {
    console.log(
        `Serveur CurioFun demarre sur http://localhost:${PORT}`
    );
});
