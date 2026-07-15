import { useState } from "react";
import { Check } from "lucide-react";
import PublicHeader from "../../components/layout/PublicHeader";
import { useDispatch, useSelector } from "react-redux";
import {
  createApplication,
  resetApplication,
} from "../../features/application/applicationSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const steps = [
  "Informations personnelles",
  "Parcours académique",
  "Choix de filière",
  "Documents",
];

export default function ApplicationForm() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.application);
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (success) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowPopup(true);

      const timer = setTimeout(() => {
        dispatch(resetApplication()); // 🔥 RESET ICI
        setShowPopup(false); // 🔥 ferme popup
        navigate("/login");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [success, dispatch, navigate]);
  const handleSubmit = async () => {
    if (!validateDocuments()) return;

    const payload = new FormData();

    payload.append("data", JSON.stringify(formData));

    Object.keys(documents).forEach((key) => {
      if (documents[key]) {
        payload.append(key, documents[key]);
      }
    });

    await dispatch(createApplication(payload));
  };

  const [step, setStep] = useState(0);

  const next = () => step < steps.length - 1 && setStep(step + 1);
  const prev = () => step > 0 && setStep(step - 1);

  const [documents, setDocuments] = useState({
    photo: null,
    identity: null,
    diploma: null,
    transcript: null,
    cv: null,
  });

  const [errors, setErrors] = useState({});

  const validateDocuments = () => {
    const newErrors = {};

    if (!documents.photo) newErrors.photo = "Photo obligatoire";
    if (!documents.identity)
      newErrors.identity = "Pièce d'identité obligatoire";
    if (!documents.diploma) newErrors.diploma = "Diplôme obligatoire";
    if (!documents.transcript) newErrors.transcript = "Relevé obligatoire";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    dateNaissance: "",
    lieuNaissance: "",
    nationalite: "",
    email: "",
    telephone: "",
    adresse: "",

    password: "",
    confirmPassword: "",

    diplome: "",
    etablissement: "",
    annee: "",
    moyenne: "",

    faculte: "",
    niveau: "",
    programme: "",
  });

  const [formErrors, setFormErrors] = useState({});

  const validateStep = () => {
    const errors = {};

    if (step === 0) {
      if (!formData.nom.trim()) errors.nom = "Nom obligatoire";
      if (!formData.prenom.trim()) errors.prenom = "Prénom obligatoire";
      if (!formData.dateNaissance) errors.dateNaissance = "Date obligatoire";
      if (!formData.email.includes("@")) errors.email = "Email invalide";
      if (!formData.telephone.trim())
        errors.telephone = "Téléphone obligatoire";
      if (!formData.password) {
        errors.password = "Mot de passe obligatoire";
      } else if (formData.password.length < 6) {
        errors.password = "Minimum 6 caractères";
      }

      if (!formData.confirmPassword) {
        errors.confirmPassword = "Confirmation obligatoire";
      } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Les mots de passe ne correspondent pas";
      }
    }

    if (step === 1) {
      if (!formData.diplome.trim()) errors.diplome = "Diplôme obligatoire";

      if (!formData.etablissement.trim())
        errors.etablissement = "Établissement obligatoire";

      if (!formData.annee.trim()) errors.annee = "Année obligatoire";
      else if (!/^\d{4}$/.test(formData.annee))
        errors.annee = "Année invalide (ex: 2024)";

      if (!formData.moyenne.trim()) errors.moyenne = "Moyenne obligatoire";
      else if (isNaN(formData.moyenne))
        errors.moyenne = "La moyenne doit être un nombre";
    }

    if (step === 2) {
      if (!formData.faculte) errors.faculte = "Faculté obligatoire";

      if (!formData.niveau) errors.niveau = "Niveau obligatoire";

      if (!formData.programme.trim())
        errors.programme = "Programme obligatoire";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (step === steps.length - 1) {
      handleSubmit();
      return;
    }

    if (validateStep()) {
      next();
    }
  };

  return (
    <>
      <PublicHeader />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
        {/* ===== HEADER ===== */}
        <h1 className="text-3xl font-bold mb-2 text-center">
          Inscription en ligne
        </h1>
        <p className="text-gray-500 mb-10 text-center">
          Complétez votre dossier d'inscription étape par étape
        </p>

        {/* ===== STEPPER ===== */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-3xl mb-12">
          {steps.map((label, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col items-center mb-6 sm:mb-0"
            >
              <div className="flex items-center w-full">
                {index !== 0 && (
                  <div
                    className={`flex-1 h-0.5 ${
                      step >= index ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  />
                )}

                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-full border-2 mx-2 ${
                    step > index
                      ? "bg-green-500 border-green-500 text-white"
                      : step === index
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "border-gray-300 text-gray-400"
                  }`}
                >
                  {step > index ? <Check size={18} /> : index + 1}
                </div>

                {index !== steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 ${
                      step > index ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>

              <span
                className={`mt-2 text-sm text-center ${
                  step === index ? "text-blue-600 font-medium" : "text-gray-500"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ===== CARD ===== */}
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {/* ===== STEP CONTENT ===== */}
          {step === 0 && (
            <>
              <h2 className="text-xl font-bold mb-6">
                Informations personnelles
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Nom"
                  name="nom"
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                  error={formErrors.nom}
                />

                <Input
                  label="Prénom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={(e) =>
                    setFormData({ ...formData, prenom: e.target.value })
                  }
                  error={formErrors.prenom}
                />

                <Input
                  label="Date de naissance"
                  type="date"
                  name="dateNaissance"
                  value={formData.dateNaissance}
                  onChange={(e) =>
                    setFormData({ ...formData, dateNaissance: e.target.value })
                  }
                  error={formErrors.dateNaissance}
                />

                <Input
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  error={formErrors.email}
                />

                <Input
                  label="Téléphone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={(e) =>
                    setFormData({ ...formData, telephone: e.target.value })
                  }
                  error={formErrors.telephone}
                />

                <Input
                  label="Mot de passe"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  error={formErrors.password}
                />

                <Input
                  label="Confirmer le mot de passe"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  error={formErrors.confirmPassword}
                />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="text-xl font-bold mb-6">Parcours académique</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <Input
                  label="Dernier diplôme obtenu"
                  name="diplome"
                  value={formData.diplome}
                  onChange={(e) =>
                    setFormData({ ...formData, diplome: e.target.value })
                  }
                  placeholder="Ex: Baccalauréat"
                  error={formErrors.diplome}
                />
                <Input
                  label="Établissement"
                  name="etablissement"
                  value={formData.etablissement}
                  onChange={(e) =>
                    setFormData({ ...formData, etablissement: e.target.value })
                  }
                  placeholder="Nom de l'établissement"
                  error={formErrors.etablissement}
                />
                <Input
                  label="Année d'obtention"
                  name="annee"
                  value={formData.annee}
                  onChange={(e) =>
                    setFormData({ ...formData, annee: e.target.value })
                  }
                  placeholder="2024"
                  error={formErrors.annee}
                />
                <Input
                  label="Moyenne générale"
                  name="moyenne"
                  value={formData.moyenne}
                  onChange={(e) =>
                    setFormData({ ...formData, moyenne: e.target.value })
                  }
                  placeholder="Ex: 14.5"
                  error={formErrors.moyenne}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-bold mb-6">Choix de filière</h2>
              <div className="space-y-4 sm:space-y-6">
                <Select
                  label="Faculté"
                  name="faculte"
                  value={formData.faculte}
                  onChange={(e) =>
                    setFormData({ ...formData, faculte: e.target.value })
                  }
                  options={[
                    "Sciences et Technologies",
                    "Médecine",
                    "Droit",
                    "Économie et Gestion",
                  ]}
                  error={formErrors.faculte}
                />
                <Select
                  label="Niveau d'études"
                  name="niveau"
                  value={formData.niveau}
                  onChange={(e) =>
                    setFormData({ ...formData, niveau: e.target.value })
                  }
                  options={[
                    "Licence 1",
                    "Licence 2",
                    "Licence 3",
                    "Master 1",
                    "Master 2",
                  ]}
                  error={formErrors.niveau}
                />
                <Input
                  label="Programme / Spécialité souhaité(e)"
                  name="programme"
                  value={formData.programme}
                  onChange={(e) =>
                    setFormData({ ...formData, programme: e.target.value })
                  }
                  placeholder="Ex: Informatique"
                  error={formErrors.programme}
                />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-xl font-bold mb-6">
                Téléchargement des documents
              </h2>

              <div className="space-y-6">
                <FileInput
                  label="Photo d'identité *"
                  name="photo"
                  documents={documents}
                  setDocuments={setDocuments}
                  error={errors.photo}
                />

                <FileInput
                  label="Carte d'identité / Passeport *"
                  name="identity"
                  documents={documents}
                  setDocuments={setDocuments}
                  error={errors.identity}
                />

                <FileInput
                  label="Dernier diplôme *"
                  name="diploma"
                  documents={documents}
                  setDocuments={setDocuments}
                  error={errors.diploma}
                />

                <FileInput
                  label="Relevé de notes *"
                  name="transcript"
                  documents={documents}
                  setDocuments={setDocuments}
                  error={errors.transcript}
                />

                <FileInput
                  label="CV (optionnel)"
                  name="cv"
                  documents={documents}
                  setDocuments={setDocuments}
                />
              </div>

              {/* ===== INFO BOX ===== */}
              <div className="mt-8 bg-blue-50 border border-blue-200 text-blue-700 p-4 rounded-lg text-sm">
                <p className="font-semibold mb-2">Important :</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Assurez-vous que tous les documents sont lisibles</li>
                  <li>Les documents doivent être en couleur et non expirés</li>
                  <li>Votre dossier sera étudié après soumission complète</li>
                </ul>
              </div>
            </>
          )}

          {/* ===== ACTIONS ===== */}
          <div className="flex flex-col sm:flex-row justify-between mt-8 gap-4 sm:gap-0">
            <button
              onClick={prev}
              disabled={step === 0 || loading}
              className="w-full sm:w-auto text-gray-400 hover:text-gray-600 disabled:opacity-40"
            >
              Précédent
            </button>
            <button
              type="button"
              onClick={handleNextStep}
              disabled={loading}
              className={`w-full sm:w-auto px-6 py-3 rounded-lg text-white transition
          ${
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }
            `}
            >
              {step === steps.length - 1 ? "Soumettre le dossier" : "Suivant →"}
            </button>

            {loading && (
              <p className="text-blue-600 mt-4 text-sm">
                Envoi du dossier en cours...
              </p>
            )}

            {error && <p className="text-red-600 mt-4 text-sm">❌ {error}</p>}
          </div>
        </div>
      </div>
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full animate-fade-in">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Check className="text-green-600" size={32} />
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Dossier soumis avec succès 🎉
            </h2>

            <p className="text-gray-500 text-sm">
              Vous allez être redirigé vers la page de connexion...
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/* ===== INPUT COMPONENT ===== */

function getAutoComplete(name, type) {
  if (type === "email" || name === "email") return "email";
  if (name === "telephone") return "tel";
  if (name === "nom") return "family-name";
  if (name === "prenom") return "given-name";
  if (type === "date") return "bday";
  if (name === "password") return "new-password";
  if (name === "confirmPassword") return "new-password";
  return "off";
}

function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>

      <input
        type={type}
        name={name}
        autoComplete={getAutoComplete(name, type)}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border rounded-lg outline-none ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "focus:ring-2 focus:ring-blue-500"
        }`}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

function Select({ label, name, value, onChange, options, error }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 border rounded-lg outline-none ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "focus:ring-2 focus:ring-blue-500"
        }`}
      >
        <option value="">Sélectionner...</option>
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

function FileInput({ label, name, documents, setDocuments, error }) {
  const handleChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Fichier trop volumineux (max 5Mo)");
      return;
    }

    setDocuments((prev) => ({
      ...prev,
      [name]: file,
    }));
  };

  const file = documents[name];

  return (
    <div className="border rounded-lg p-4">
      <label className="block text-sm font-medium mb-2">{label}</label>

      <input
        type="file"
        onChange={handleChange}
        className="w-full text-sm"
        accept=".pdf,.jpg,.jpeg,.png"
      />

      <p className="text-xs text-gray-500 mt-2">
        Format acceptés : PDF, JPG, PNG (max 5Mo)
      </p>

      {/* ===== PREVIEW ===== */}
      {file && (
        <div className="mt-3 p-2 bg-gray-100 rounded text-sm">
          <p className="font-medium">Fichier sélectionné :</p>
          <p>{file.name}</p>

          {file.type.startsWith("image/") && (
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              className="mt-2 h-24 object-cover rounded"
            />
          )}
        </div>
      )}

      {/* ===== ERROR ===== */}
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
}
