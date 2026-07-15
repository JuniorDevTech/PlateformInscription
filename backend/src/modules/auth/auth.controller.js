import * as service from "./auth.service.js";

/**
 * INSCRIPTION
 */
export const register = async (req, res) => {
  try {
    const result = await service.register(req.body);

    res.status(201).json({
      message: "Compte créé avec succès",
      user: result,
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error.message);

    res.status(400).json({
      message: error.message || "Erreur lors de l'inscription",
    });
  }
};

/**
 * CONNEXION
 */
export const login = async (req, res) => {
  try {
    const result = await service.login(req.body);

    // IMPORTANT : doit contenir { token, user }
    res.status(200).json({
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error.message);

    res.status(401).json({
      message: error.message || "Email ou mot de passe incorrect",
    });
  }
};
