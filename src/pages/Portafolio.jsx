import React from "react";
import { useNavigate } from "react-router-dom";

export default function Portafolio() {
  const navigate = useNavigate();

  const proyectos = [
    {
      id: 1,
      titulo: "Rescate y rehabilitación de perritos",
      descripcion:
        "Proyecto enfocado en rescatar perritos en situación de calle, brindarles atención médica, cuidado y un hogar temporal.",
      imagen:
        "https://cdn.pixabay.com/photo/2017/02/20/18/03/dog-2083492_1280.jpg",
      tecnologias: ["React", "Node.js", "Express"],

      cliente: "Refugio Patitas Felices",
    },
    {
      id: 2,
      titulo: "Educación sobre adopción responsable",
      descripcion:
        "Campaña educativa que busca crear conciencia sobre la importancia de adoptar mascotas y promover la tenencia responsable.",
      imagen:
        " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6hqYRVH4gQRz7_WfZZXPo0vaRGD92mAVgJEflhjXANQYyHvgVgRLTTVSZRZNZCFGH3N0&usqp=CAU",
      tecnologias: ["React", "Node.js", "Express"],

      cliente: "Refugio Patitas Felices",
    },
    {
      id: 3,
      titulo: "Cuidado veterinario digital",
      descripcion:
        "Plataforma con cursos interactivos y recursos educativos para dueños responsables, sobre salud y bienestar canino.",
      imagen:
        " https://unifranz.edu.bo/wp-content/uploads/2025/05/veterinaria-1.jpg",
      tecnologias: ["React", "Node.js", "Express"],

      cliente: "Colegio San Miguel",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-white to-amber-200 py-10 px-5 space-y-24">


      {/* 1️⃣ SERVICIOS / HABILIDADES */}
      <section className="text-center">
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              titulo: "Diseño web animalista",
              descripcion:
                "Creamos sitios web y aplicaciones que ayudan a refugios, adopciones y campañas educativas sobre perritos.",
            },
            {
              titulo: "Educación responsable",
              descripcion:
                "Desarrollamos materiales digitales para enseñar sobre el cuidado, nutrición y respeto hacia los animales.",
            },
            {
              titulo: "Campañas de rescate",
              descripcion:
                "Organizamos misiones de rescate y rehabilitación en conjunto con veterinarios y voluntarios.",
            },
            {
              titulo: "Branding y fotografía canina",
              descripcion:
                "Diseñamos identidades visuales y capturamos imágenes para fomentar la empatía y adopción de mascotas.",
            },
            {
              titulo: "Desarrollo ",
              descripcion:
                "Construimos plataformas interactivas que conectan familias con perritos que buscan hogar.",
            },
            {
              titulo: "Gestión de datos veterinarios",
              descripcion:
                "Usamos bases de datos seguras para registrar historial médico y seguimiento de adopciones.",
            },
          ].map((servicio, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-amber-700 mb-2">
                {servicio.titulo}
              </h3>
              <p className="text-gray-600">{servicio.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2️⃣ PROYECTOS */}
      <section>
        <h2 className="text-3xl font-bold text-center text-amber-700 mb-8">
          Trabajos Realizados
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {proyectos.map((proyecto) => (
            <div
              key={proyecto.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform hover:-translate-y-1"
            >
              <img
                src={proyecto.imagen}
                alt={proyecto.titulo}
                className="w-full h-52 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-amber-700 mb-2">
                  {proyecto.titulo}
                </h3>
                <p className="text-gray-600 mb-4">{proyecto.descripcion}</p>
                <p className="text-sm text-gray-500 mb-2">
                  <strong>Tecnologías:</strong> {proyecto.tecnologias.join(", ")}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  <strong>Cliente:</strong> {proyecto.cliente}
                </p>
                
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ EXPERIENCIAS Y LOGROS */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-amber-700 mb-8">🏆 Experiencias y Logros</h2>
        <div className="max-w-4xl mx-auto space-y-6 text-gray-700">

          <p>
            💻 Desarrollamos <strong>sitios web</strong> para refugios locales,
            ayudando a visibilizar a más de 150 perritos en busca de hogar.
          </p>
          <p>
            🏅 Colaboramos con <strong>veterinarios y voluntarios</strong> en campañas de
            rescate y educación sobre bienestar animal.
          </p>
        </div>
      </section>




    </div>
  );
}