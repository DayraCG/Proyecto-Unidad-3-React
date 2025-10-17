import React from "react";
import Navbar from "../Components/Navbar";

function Contacto() {
  return (
    <section className="bg-amber-100 shadow-md px-5 py-3">
      {/* Encabezado */}
      <div className="container mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold text-center mb-4">¡Contáctanos!</h2>
        <p className="text-center max-w-2xl mx-auto mb-3">
          Si deseas adoptar, apoyar o conocer más sobre nuestro trabajo, escríbenos.
          Juntos podemos darles a los perritos una segunda oportunidad.
          Cada mensaje suma esperanza 🐶
        </p>
        <p className="text-center max-w-2xl mx-auto mb-10">
          Síguenos en nuestras redes sociales y sé parte de la familia que ayuda a transformar
          huellitas en sonrisas 🐾
        </p>

        {/* Redes sociales */}
        <div className="grid md:grid-cols-3 gap-8 justify-center ">
          {/* Facebook */}
          <div className="bg-white shadow-lg rounded-xl text-center p-6 transition hover:-translate-y-1 transition-transform">
            <i className="bi bi-facebook text-blue-600 text-5xl mb-4"></i>
            <h5 className="text-xl font-semibold mb-2">Facebook</h5>
            <p className="text-gray-600 mb-4">
              Entérate de nuestras actividades y campañas en tiempo real.
            </p>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Ir a Facebook
            </a>
          </div>

          {/* Instagram */}
          <div className="bg-white shadow-lg rounded-xl text-center p-6 transition hover:-translate-y-1 transition-transform">
            <i className="bi bi-instagram text-pink-600 text-5xl mb-4"></i>
            <h5 className="text-xl font-semibold mb-2">Instagram</h5>
            <p className="text-gray-600 mb-4">
              Descubre historias y fotos de nuestros perritos rescatados.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
            >
              Ir a Instagram
            </a>
          </div>

          {/* TikTok */}
          <div className="bg-white shadow-lg rounded-xl text-center p-6 transition hover:-translate-y-1 transition-transform">
            <i className="bi bi-tiktok text-gray-800 text-5xl mb-4"></i>
            <h5 className="text-xl font-semibold mb-2">TikTok</h5>
            <p className="text-gray-600 mb-4">
              Mira nuestros videos más divertidos y llenos de amor perruno.
            </p>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
            >
              Ir a TikTok
            </a>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="container mx-auto px-5 pb-16">
        <h2 className="text-3xl font-bold text-center mb-6">
          ¡Queremos escucharte!
        </h2>
        <p className="text-center max-w-2xl mx-auto mb-10">
          Tu mensaje nos inspira, sea grande o pequeño. Escríbenos con confianza:
          siempre tendrás una respuesta llena de calidez y entusiasmo 💫
        </p>

        <form className="max-w-2xl mx-auto bg-gray-50 shadow-lg rounded-2xl p-8 space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Nombre completo *</label>
            <input
              type="text"
              placeholder="Escribe tu nombre"
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Correo electrónico *</label>
            <input
              type="email"
              placeholder="Ejemplo: bb.lindo@miweb.pe"
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Teléfono *</label>
            <input
              type="number"
              placeholder="+51 987 654 321"
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Ciudad *</label>
            <input
              type="text"
              placeholder="Lima, Cusco, Arequipa..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Tipo de solicitud *</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500">
              <option>Selecciona una opción</option>
              <option>Adopción</option>
              <option>Apadrinamiento</option>
              <option>Voluntariado</option>
              <option>Donación</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">Disponibilidad de tiempo *</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500">
              <option>Selecciona una opción</option>
              <option>Fines de semana</option>
              <option>Tiempo completo</option>
              <option>Algunas horas por semana</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">Cuéntanos más *</label>
            <textarea
              rows="3"
              placeholder="¿Por qué quieres adoptar o ayudar en el refugio?"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="noticias"
              className="mr-2 accent-yellow-500"
            />
            <label htmlFor="noticias" className="text-sm">
              Quiero recibir noticias y actualizaciones del refugio 🐾
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="privacidad"
              required
              className="mr-2 accent-yellow-500"
            />
            <label htmlFor="privacidad" className="text-sm">
              Acepto la política de privacidad y el tratamiento de mis datos *
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Enviar solicitud
          </button>

        </form>

       

      </div>
    </section>
  );
}

export default Contacto;