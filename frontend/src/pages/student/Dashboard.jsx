import { useEffect, useState } from "react";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  User,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  LogOut,
  Download,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import api from "../../services/api";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH DOSSIER ================= */
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const { data } = await api.get("/applications/me");
        setApplication(data);
      } catch (error) {
        if (error.response?.status === 404) {
          setApplication(null); // pas encore de dossier
        } else {
          console.error("Erreur serveur", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, []);

  if (loading) {
    return <p className="text-center mt-20">Chargement...</p>;
  }

  if (!application) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
        <h2 className="text-2xl font-bold mb-3">Aucun dossier trouvé</h2>
        <p className="text-gray-600 mb-6">
          Vous n’avez pas encore soumis votre dossier d’inscription.
        </p>

        <a
          href="/student/application"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Créer mon dossier
        </a>
      </div>
    );
  }

  /* ================= STATUS UI ================= */
  const statusMap = {
    pending: {
      label: "En attente",
      color: "bg-orange-500",
      icon: <Clock className="text-orange-500" />,
    },
    approved: {
      label: "Accepté",
      color: "bg-green-500",
      icon: <CheckCircle className="text-green-500" />,
    },
    rejected: {
      label: "Refusé",
      color: "bg-red-500",
      icon: <AlertCircle className="text-red-500" />,
    },
  };

  const status = statusMap[application.status];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">UNIVERSITÉ EXCELLENCE</h1>
            <p className="text-sm text-gray-500">
              Plateforme d'inscription en ligne
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>{user?.name}</span>
            </div>

            <button
              onClick={() => dispatch(logout())}
              className="flex items-center gap-2 text-red-500"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-8">
          {/* STATUT */}
          <div className="bg-white p-6 rounded-xl shadow-sm flex gap-4">
            <div className="bg-gray-100 p-4 rounded-full">{status.icon}</div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold">Statut du dossier</h2>
                <span
                  className={`${status.color} text-white text-xs px-3 py-1 rounded-full`}
                >
                  {status.label}
                </span>
              </div>
            </div>
          </div>

          {/* DOCUMENTS */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-4">Documents soumis</h3>

            {application.documents.map((doc, i) => (
              <div
                key={i}
                className="flex justify-between bg-gray-50 p-4 rounded-lg mb-3"
              >
                <div className="flex items-center gap-3">
                  <FileText size={18} />
                  {doc.name}
                </div>

                {doc.status === "verified" ? (
                  <span className="flex items-center gap-1 text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm">
                    <CheckCircle size={14} /> Vérifié
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-orange-600 bg-orange-100 px-3 py-1 rounded-full text-sm">
                    <Clock size={14} /> En attente
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-8">
          {/* INFOS */}
          <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
            <h3 className="font-semibold">Informations personnelles</h3>

            <div className="flex gap-3">
              <Mail size={18} /> {user.email}
            </div>

            <div className="flex gap-3">
              <Phone size={18} /> {application.phone}
            </div>

            <div className="flex gap-3">
              <Calendar size={18} /> {application.birthDate}
            </div>
          </div>

          {/* ACADÉMIQUE */}
          <div className="bg-white p-6 rounded-xl shadow-sm space-y-2">
            <h3 className="font-semibold">Informations académiques</h3>
            <p>{application.faculty}</p>
            <p>{application.program}</p>
            <p>{application.level}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
