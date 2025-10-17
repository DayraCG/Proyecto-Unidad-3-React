import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-amber-200 shadow-md px-5 py-3">
      <div className="container mx-auto flex flex-wrap items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src=" https://static.vecteezy.com/system/resources/thumbnails/014/536/757/small_2x/dog-and-cat-paws-with-sharp-claws-cute-animal-footprints-png.png"
            alt="Logo"
            width="55"
            height="55"
            className="rounded-full"
          />
          <span className="text-gray-600 font-semibold text-xl">
            PatitasFelices
          </span>
        </Link>

        {/* Botón menú móvil */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden block text-gray-600 hover:text-yellow-600 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Links de navegación */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } w-full md:flex md:items-center md:w-auto mt-3 md:mt-0`}
        >
          <div className="flex flex-col md:flex-row md:space-x-8 text-center text-gray-700 font-medium">
            <Link
              to="/"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              to="/sobre-nosotras"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Sobre Nosotras
            </Link>
            <Link
              to="/contacto"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Contacto
            </Link>

            <Link
              to="/portafolio"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Portafolio
            </Link>

            <Link
              to="/habilidades"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Habilidades
            </Link>



            <Link
              to="/test-de-perfil"
              className="hover:text-yellow-600 transition py-2 md:py-0"
              onClick={() => setMenuOpen(false)}
            >
              Test de Perfil
            </Link>

            

          </div>
        </div>

        


        
      </div>
    </nav>
  );
}

export default Navbar;