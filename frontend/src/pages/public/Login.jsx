import { useState } from "react";
import PublicHeader from "../../components/layout/PublicHeader";
import { Link } from "react-router-dom";
import { login } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth,
  );

  const [form, setForm] = useState({
    email: "",
    password: "",
    isAdmin: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      login({
        email: form.email,
        password: form.password,
      }),
    );
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <>
      <PublicHeader />

      <main className="flex justify-center bg-gray-50 px-4 pt-10 pb-16">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Title */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Connexion
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                Accédez à votre espace personnel
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Adresse email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="votre.email@exemple.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Mot de passe
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                />
              </div>

              {/* Admin */}
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="isAdmin"
                  checked={form.isAdmin}
                  onChange={handleChange}
                  className="rounded border-gray-300"
                />
                Connexion en tant qu’administrateur
              </label>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition font-medium disabled:opacity-50"
              >
                {loading ? "Connexion..." : "Se connecter"}
              </button>
              {error && (
                <p className="text-red-500 text-sm text-center mt-2">{error}</p>
              )}

              {/* Links */}
              <div className="text-center text-sm space-y-2 pt-2">
                <a href="#" className="text-blue-600 hover:underline">
                  Mot de passe oublié ?
                </a>
                <p className="text-gray-500">
                  Pas encore de compte ?{" "}
                  <Link
                    to="/student/application"
                    className="text-blue-600 hover:underline font-medium"
                  >
                    S’inscrire
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Demo accounts */}
          <div className="mt-6 bg-blue-50 border border-blue-200 text-sm p-4 rounded-xl text-blue-700">
            <p className="font-semibold mb-1">Comptes de démonstration :</p>
            <p>Étudiant : etudiant@demo.com</p>
            <p>Admin : admin@demo.com</p>
            <p>Mot de passe : demo123</p>
          </div>
        </div>
      </main>
    </>
  );
}
