import { DataTypes } from "sequelize";
import { sequelize } from "../../config/db.js";
import User from "../../models/User.model.js";

const Application = sequelize.define(
  "Application",
  {
    /* ===== INFOS PERSONNELLES ===== */
    nom: DataTypes.STRING,
    prenom: DataTypes.STRING,
    dateNaissance: DataTypes.DATE,
    lieuNaissance: DataTypes.STRING,
    nationalite: DataTypes.STRING,
    email: DataTypes.STRING,
    telephone: DataTypes.STRING,
    adresse: DataTypes.STRING,

    /* ===== PARCOURS ===== */
    diplome: DataTypes.STRING,
    etablissement: DataTypes.STRING,
    annee: DataTypes.INTEGER,
    moyenne: DataTypes.FLOAT,

    /* ===== CHOIX ===== */
    faculte: DataTypes.STRING,
    niveau: DataTypes.STRING,
    programme: DataTypes.STRING,

    /* ===== DOCUMENTS ===== */
    photo: DataTypes.STRING,
    identity: DataTypes.STRING,
    diploma: DataTypes.STRING,
    transcript: DataTypes.STRING,
    cv: DataTypes.STRING,

    /* ===== STATUT ===== */
    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      defaultValue: "pending",
    },
  },
  {
    timestamps: true,
  },
);

/* 🔗 RELATION */
Application.belongsTo(User, { foreignKey: "userId" });
User.hasOne(Application, { foreignKey: "userId" });

export default Application;
