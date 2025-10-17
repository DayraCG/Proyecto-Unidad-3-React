import React from "react";
import Navbar from "../Components/Navbar";

function SobreNosotras() {
  return (
    <>
      

      {/* Sección principal */}
      <section className="bg-amber-100 shadow-md px-5 py-3">
        <div className="text-center max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
            CONOCE A NUESTRO EQUIPO Y LA HISTORIA DE ESTE PROYECTO
          </h3>
          <p className="mt-6 text-gray-700 leading-relaxed">
            “Patitas Felices” nació con el propósito de rescatar y proteger a los perros
            que fueron abandonados o maltratados. Lo que comenzó como un pequeño gesto
            de compasión, hoy es un refugio donde cada lomito recibe atención médica,
            alimento, cuidados y, sobre todo, mucho amor.
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            A lo largo del camino hemos visto cómo perros temerosos vuelven a confiar,
            cómo los que llegaron débiles recuperan su fuerza y cómo aquellos que alguna
            vez estuvieron solos encuentran finalmente un hogar lleno de cariño.
          </p>
        </div>

        {/* Grid del equipo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition hover:-translate-y-1 transition-transform">
            <img
              src="https://scontent.flim29-1.fna.fbcdn.net/v/t1.15752-9/549723475_1929912531128084_1761677539785903706_n.png?_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_ohc=8MQ1-lYMTbIQ7kNvwEbdrzq&_nc_oc=AdmMaiuSGMntiKk8d_gfr_IhG3eZgyadIwwTJ8M5ZbOfHWGvtxOdycoxwprrsoCR7lC0ddvI_3B3s37z5V7b0Y_L&_nc_zt=23&_nc_ht=scontent.flim29-1.fna&oh=03_Q7cD3QHS9u_nqiwdDjFShEtC0v2DedVWxWtkZH9agQD-Mz43Bg&oe=68F1993A"
              alt="Dayra Carhuatanta"
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Dayra Carhuatanta
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Planificación del Sitio
            </p>
            <p className="text-gray-600 text-sm">
              Organizada y estratégica, Dayra se encarga de estructurar cada etapa
              del proyecto, asegurando que el sitio tenga coherencia, claridad y cumpla con nuestros objetivos.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition hover:-translate-y-1 transition-transform">
            <img
              src="https://scontent.flim29-1.fna.fbcdn.net/v/t1.15752-9/550372082_2666499947033194_2046007092645152518_n.png?_nc_cat=105&ccb=1-7&_nc_sid=9f807c&_nc_ohc=7mTs7Ge5e8AQ7kNvwHcxRIB&_nc_oc=AdmRKPsedZYLfxZ0pODZ52sctg2OpwjC6TFwlMyYn2GoicMiC2Ag3guowojkYBfElXqvP6tHLCd0NjRB_FHE9Mgm&_nc_zt=23&_nc_ht=scontent.flim29-1.fna&oh=03_Q7cD3QEWLNfNUdJlq1uW0st1FV56QaiZV8AnQRzBGw_74D6oJg&oe=68F195BD"
              alt="Mariana Jurado"
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Mariana Jurado
            </h3>
            <p className="text-sm text-gray-500 mb-2">Diseño Visual</p>
            <p className="text-gray-600 text-sm">
              Creativa por naturaleza, Mariana transforma ideas en experiencias
              visuales. Se encarga de la estética del sitio, eligiendo colores y tipografías
              que reflejan la esencia de <strong>Patitas Felices</strong>.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition hover:-translate-y-1 transition-transform">
            <img
              src="https://scontent.flim29-1.fna.fbcdn.net/v/t1.15752-9/549038928_1081123507141926_5663040552132832151_n.png?_nc_cat=108&ccb=1-7&_nc_sid=9f807c&_nc_ohc=TB7fptU4nk0Q7kNvwH9o6CW&_nc_oc=AdlW-HxTRWZXGfF3u7bl6-Drka7zbByB-cJweMR2K6zlpP7z_VUSi3CyPIOFe4rL33kdfwc-7omFbiGYcElD63jh&_nc_zt=23&_nc_ht=scontent.flim29-1.fna&oh=03_Q7cD3QGMZY8n82DPeMoQKb9Tw_KKTCurF1OAhEx5RAmaQS5BRA&oe=68F197FF"
              alt="Carol Hidalgo"
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              Carol Hidalgo
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              Maquetación y Estilo Web
            </p>
            <p className="text-gray-600 text-sm">
              Con pasión por el desarrollo web, Carol convierte los diseños en código
              funcional y atractivo. Logra que la página sea responsiva, dinámica y accesible.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default SobreNosotras;