import bcrypt from "bcryptjs";
import User from "../../models/User.model.js";
import { generateToken } from "../../utils/generateToken.js";

/**
 * INSCRIPTION
 */
export const register = async (data) => {
  const { email, password, confirmPassword, ...rest } = data;

  // 1️⃣ Vérifications de base
  if (!email || !password) {
    throw new Error("Email et mot de passe obligatoires");
  }

  if (confirmPassword && password !== confirmPassword) {
    throw new Error("Les mots de passe ne correspondent pas");
  }

  // 2️⃣ Vérifier si l'utilisateur existe déjà
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("Un compte avec cet email existe déjà");
  }

  // 3️⃣ Hash du mot de passe
  const hash = await bcrypt.hash(password, 10);

  // 4️⃣ Création utilisateur
  const user = await User.create({
    ...rest,
    email,
    password: hash,
  });

  // 5️⃣ Nettoyage (ne JAMAIS renvoyer le password)
  const userSafe = user.toJSON();
  delete userSafe.password;

  return {
    user: userSafe,
    token: generateToken(user),
  };
};

/**
 * CONNEXION
 */
export const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email et mot de passe requis");
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("Identifiants invalides");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Identifiants invalides");
  }

  // Nettoyage
  const userSafe = user.toJSON();
  delete userSafe.password;

  return {
    user: userSafe,
    token: generateToken(user),
  };
};
