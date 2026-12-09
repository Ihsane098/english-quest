
const express = require("express");
const assert = require("node:assert/strict");
const { once } = require("node:events");

const authenticate = require("./middleware/auth.middleware");
const authorizeRoles = require("./middleware/role.middleware");
const { generateToken } = require("./services/token.service");

const app = express();

// Route reservee aux parents
app.get(
  "/test-parent",
  authenticate,
  authorizeRoles("parent"),
  (req, res) => {
    res.json({
      message: "Acces parent autorise",
      user: req.user
    });
  }
);

async function runTests() {

  // Utilisateurs fictifs
  const parentToken = generateToken({
    id: 1,
    role: "parent"
  });

  const childToken = generateToken({
    id: 2,
    role: "child"
  });

  // Serveur temporaire de test
  const server = app.listen(0, "127.0.0.1");

  try {
    await once(server, "listening");

    const url =
      `http://127.0.0.1:${server.address().port}/test-parent`;

    const tests = [
      ["Sans token", null, 401],
      ["Token invalide", "invalid-token", 401],
      ["Utilisateur enfant", childToken, 403],
      ["Utilisateur parent", parentToken, 200]
    ];

    for (const [name, token, expected] of tests) {
      const response = await fetch(url, {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {}
      });

      await response.json();

      assert.equal(response.status, expected);

      console.log(`${name} : ${response.status} - OK`);
    }

    console.log("Tous les tests ont reussi !");

  } finally {
    server.close();
  }
}

runTests().catch(error => {
  console.error("Echec du test :", error.message);
  process.exitCode = 1;
});
