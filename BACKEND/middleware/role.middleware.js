
function authorizeRoles(...allowedRoles) {
  return function (req, res, next) {

    // Verifier que l'utilisateur est authentifie
    if (!req.user) {
      return res.status(401).json({
        message: "Authentification requise"
      });
    }

    // Verifier que son role est autorise
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Acces interdit"
      });
    }

    // Autoriser la poursuite de la requete
    next();
  };
}

module.exports = authorizeRoles;
