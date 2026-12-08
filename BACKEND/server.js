
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Route de test
app.get("/api/test", (req, res) => {
  res.json({
    message: "Le backend de CurioFun fonctionne !"
  });
});

// Routes d'authentification
app.use("/auth", authRoutes);

// Demarrage du serveur
app.listen(PORT, () => {
  console.log(
    `Serveur demarre sur http://localhost:${PORT}`
  );
});
