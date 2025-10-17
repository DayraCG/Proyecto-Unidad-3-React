import React from "react";

export default function Habilidades() {
  
  const habilidades = [
    {
      id: 1,
      nombre: "Gestión y Rescate Animal",
      descripcion:
        "Coordinamos operativos de rescate, rehabilitación y adopción de perritos en situación de abandono, asegurando su bienestar físico y emocional.",
      tecnologias: ["Cuidado veterinario", "Rescate en campo", "Rehabilitación", "Adopción responsable"],
      nivel: 95,
      color: "bg-amber-500",
    },
    {
      id: 2,
      nombre: "Diseño y Desarrollo Web Solidario",
      descripcion:
        "Creamos plataformas digitales enfocadas en promover la adopción y el apadrinamiento de animales mediante interfaces accesibles y amigables.",
      tecnologias: ["React", "Tailwind CSS", "Vite", "Diseño UX", "JavaScript"],
      nivel: 85,
      color: "bg-green-500",
    },
    {
      id: 3,
      nombre: "Comunicación y Marketing Animalista",
      descripcion:
        "Diseñamos campañas visuales y estrategias digitales para sensibilizar sobre la adopción y el cuidado responsable de mascotas.",
      tecnologias: ["Redes sociales", "Canva", "Fotografía animal", "Edición de video"],
      nivel: 80,
      color: "bg-pink-500",
    },
    {
      id: 4,
      nombre: "Educación y Voluntariado",
      descripcion:
        "Fomentamos la empatía y el respeto hacia los animales mediante talleres, charlas educativas y actividades comunitarias con voluntarios.",
      tecnologias: ["Educación animalista", "Gestión de equipos", "Charlas educativas", "Eventos solidarios"],
      nivel: 90,
      color: "bg-blue-500",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-amber-50 to-amber-100">
      <h2 className="text-4xl font-bold text-center text-amber-700 mb-12">
        🐾 Habilidades y Valores del Equipo
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {habilidades.map((habilidad) => (
          <div
            key={habilidad.id}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-transform duration-300"
          >
            <h3 className="text-2xl font-semibold text-amber-700 mb-2">
              {habilidad.nombre}
            </h3>
            <p className="text-gray-600 mb-3">{habilidad.descripcion}</p>

            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-1 font-semibold">Áreas relacionadas:</p>
              <div className="flex flex-wrap gap-2">
                {habilidad.tecnologias.map((tec, index) => (
                  <span
                    key={index}
                    className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tec}
                  </span>
                ))}
              </div>
            </div>

            {/* Barra de progreso */}
            <div>
              <div className="flex justify-between text-sm font-medium text-gray-600 mb-1">
                <span>Nivel de dominio</span>
                <span>{habilidad.nivel}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`${habilidad.color} h-3 rounded-full transition-all`}
                  style={{ width: `${habilidad.nivel}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}