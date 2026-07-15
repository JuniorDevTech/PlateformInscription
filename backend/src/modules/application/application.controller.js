import * as service from "./application.service.js";
import Application from "./application.model.js";

export const create = async (req, res) => {
  try {
    const parsedData = JSON.parse(req.body.data);

    const application = await service.createApplication({
      data: parsedData,
      files: req.files,
    });

    res.status(201).json(application);
  } catch (error) {
    console.error("APPLICATION ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* 🔐 ADMIN */
export const getAll = async (_, res) => {
  const applications = await service.getAll();
  res.json(applications);
};

/* 👤 ÉTUDIANT : SON DOSSIER */
export const getMine = async (req, res) => {
  const application = await Application.findOne({
    where: { userId: req.user.id },
  });

  if (!application) {
    return res.status(404).json({ message: "Aucun dossier trouvé" });
  }

  res.json(application);
};
