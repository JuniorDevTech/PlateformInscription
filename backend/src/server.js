import express from "express";
import cors from "cors";
import { sequelize } from "./config/db.js";
import { env } from "./config/env.js";

import authRoutes from "./modules/auth/auth.routes.js";
import applicationRoutes from "./modules/application/application.routes.js";

const app = express();

/* ================= MIDDLEWARES ================= */
app.use(
  cors({
    origin: ["http://localhost:5173", env.CLIENT_URL],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

/* ================= DATABASE + SERVER ================= */
sequelize
  .sync({ alter: true }) // DEV ONLY
  .then(() => {
    console.log("✅ Base de données synchronisée");

    app.listen(env.PORT || 5000, () => {
      console.log(`🚀 Serveur lancé sur le port ${env.PORT || 5000}`);
    });
  })
  .catch((error) => {
    console.error("❌ Erreur connexion DB :", error);
  });
