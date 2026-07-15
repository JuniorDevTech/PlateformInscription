/**
 * Middleware de vérification des rôles
 * @param {...string} roles autorisés
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Utilisateur non authentifié",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Accès refusé : rôle insuffisant",
      });
    }

    next();
  };
};
