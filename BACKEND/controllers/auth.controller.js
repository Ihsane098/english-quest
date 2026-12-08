
function isValidEmail(email) {
  return (
    typeof email === "string" &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function isValidPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    Buffer.byteLength(password, "utf8") <= 72
  );
}

// Inscription du parent
async function registerParent(req, res) {
  const { name, email, password } = req.body || {};

  if (
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.trim().length > 80
  ) {
    return res.status(400).json({
      message: "Nom invalide"
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      message: "Adresse email invalide"
    });
  }

  if (!isValidPassword(password)) {
    return res.status(400).json({
      message: "Mot de passe invalide"
    });
  }

  // Enregistrement MySQL a integrer
  return res.status(501).json({
    message: "Inscription en cours de developpement"
  });
}

// Connexion du parent
async function loginParent(req, res) {
  const { email, password } = req.body || {};

  if (!isValidEmail(email) ||
      !isValidPassword(password)) {
    return res.status(400).json({
      message: "Identifiants invalides"
    });
  }

  // Verification MySQL a integrer
  return res.status(501).json({
    message: "Connexion en cours de developpement"
  });
}

module.exports = {
  registerParent,
  loginParent
};
