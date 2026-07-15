import { Link } from "react-router-dom";
import { useState } from "react";

export default function PublicHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 text-white flex items-center justify-center rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 14l6.16-3.422A12.083 12.083 0 0112 20.5
                   a12.083 12.083 0 01-6.16-9.922L12 14z"
              />
            </svg>
          </div>

          <div>
            <h1 className="font-bold text-base sm:text-lg uppercase tracking-wide">
              Université Excellence
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
              Plateforme d’inscription en ligne
            </p>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/login"
            className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition"
          >
            Se connecter
          </Link>
          <Link
            to="/student/application"
            className="px-4 py-2 text-sm sm:text-base border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
          >
            S’inscrire
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-600"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3">
          <Link to="/login" className="block text-gray-600 hover:text-blue-600">
            Se connecter
          </Link>
          <Link
            to="/student/application"
            className="block px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            S’inscrire
          </Link>
        </div>
      )}
    </header>
  );
}
