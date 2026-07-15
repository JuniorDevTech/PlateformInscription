import Stat from "../../components/ui/Stat";
import FeatureCard from "../../components/ui/FeatureCard";
import Footer from "../../components/layout/Footer";
import campus from "../../assets/camp.jfif";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">
      {/* ===== HERO ===== */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Texte */}
        <div>
          <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full bg-blue-100 text-blue-600">
            Plateforme officielle d’inscription
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Bienvenue à l’Université <br />
            <span className="text-blue-600">Excellence</span>
          </h1>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Simplifiez vos démarches d'inscription grâce à notre plateforme
            numérique moderne. Inscrivez-vous en ligne en quelques minutes et
            suivez l'évolution de votre dossier en temps réel.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/student/application"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Nouvelle inscription →
            </Link>

            <Link
              to="/login"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
            >
              Espace étudiant
            </Link>
          </div>

          <div className="flex gap-10 mt-12">
            <Stat value="15K+" label="Étudiants inscrits" />
            <Stat value="50+" label="Filières disponibles" />
            <Stat value="98%" label="Taux de satisfaction" />
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src={campus}
            alt="Campus universitaire"
            className="rounded-2xl shadow-lg w-full h-105 object-cover"
          />

          <div className="absolute bottom-6 left-6 bg-white rounded-xl px-5 py-3 shadow flex items-center gap-3">
            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">
              ✓
            </span>
            <div>
              <p className="text-sm text-gray-500">Dossiers validés</p>
              <p className="font-bold text-lg">2,547</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Une plateforme complète et intuitive
          </h2>
          <p className="text-gray-600 mb-14">
            Profitez d'une expérience d'inscription moderne, sécurisée et
            accessible 24h/24
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              title="Inscription simplifiée"
              description="Processus d'inscription guidé étape par étape pour tous les niveaux académiques"
            />
            <FeatureCard
              title="Suivi en temps réel"
              description="Consultez l'état de votre dossier à tout moment depuis votre tableau de bord"
            />
            <FeatureCard
              title="Gestion centralisée"
              description="Interface administrative complète pour gérer efficacement tous les dossiers"
            />
            <FeatureCard
              title="Statistiques détaillées"
              description="Analyses et rapports pour optimiser le processus d'admission"
            />
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-2xl bg-linear-to-r from-blue-700 to-green-700 text-white text-center py-16 px-6">
            <h3 className="text-3xl font-bold mb-4">
              Prêt à commencer votre inscription ?
            </h3>
            <p className="mb-8 text-white/90">
              Rejoignez des milliers d'étudiants qui ont choisi l’Université
              Excellence pour leur parcours académique
            </p>
            <Link
              to="/student/application"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Démarrer mon inscription →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
