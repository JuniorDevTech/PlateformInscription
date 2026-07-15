import Application from "./application.model.js";
import bcrypt from "bcryptjs";
import User from "../../models/User.model.js";

export const createApplication = async ({ data, files }) => {
  if (!data.email) throw new Error("Email requis");
  if (!data.password) throw new Error("Mot de passe requis");

  /* 1️⃣ Email unique */
  const exists = await User.findOne({ where: { email: data.email } });
  if (exists) throw new Error("Email déjà utilisé");

  /* 2️⃣ Hash password */
  const hashedPassword = await bcrypt.hash(data.password, 10);

  /* 3️⃣ Création USER */
  const user = await User.create({
    name: `${data.nom} ${data.prenom}`,
    email: data.email,
    password: hashedPassword,
    role: "student",
  });

  /* 4️⃣ Création APPLICATION liée */
  const application = await Application.create({
    userId: user.id, // ✅ LIEN CRUCIAL

    nom: data.nom,
    prenom: data.prenom,
    dateNaissance: data.dateNaissance,
    lieuNaissance: data.lieuNaissance,
    nationalite: data.nationalite,
    email: data.email,
    telephone: data.telephone,
    adresse: data.adresse,

    diplome: data.diplome,
    etablissement: data.etablissement,
    annee: data.annee,
    moyenne: data.moyenne,

    faculte: data.faculte,
    niveau: data.niveau,
    programme: data.programme,

    photo: files?.photo?.[0]?.filename ?? null,
    identity: files?.identity?.[0]?.filename ?? null,
    diploma: files?.diploma?.[0]?.filename ?? null,
    transcript: files?.transcript?.[0]?.filename ?? null,
    cv: files?.cv?.[0]?.filename ?? null,

    status: "pending",
  });

  return application;
};

export const getAll = async () => {
  return await Application.findAll({
    order: [["createdAt", "DESC"]],
    include: [{ model: User, attributes: ["id", "name", "email"] }],
  });
};
