import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProyectoDetalle() {
  const { id } = useParams();

  const proyectos = [
    {
      id: 1,
      titulo: "Rescate y rehabilitación de perritos",
      detalle:
        "Este proyecto se centra en la recuperación y rehabilitación de perros en situación de calle, brindándoles atención médica y un hogar temporal.",
      imagen:
        "https://cdn.pixabay.com/photo/2017/02/20/18/03/dog-2083492_1280.jpg",
    },
    {
      id: 2,
      titulo: "",
      detalle:
        "EcoMarket fomenta el consumo responsable mediante un sistema de compra ecológica. Implementado con React, Node.js y MongoDB para máxima eficiencia.",
      imagen:
        " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6hqYRVH4gQRz7_WfZZXPo0vaRGD92mAVgJEflhjXANQYyHvgVgRLTTVSZRZNZCFGH3N0&usqp=CAU ",
    },
    {
      id: 3,
      titulo: "EduSmart",
      detalle:
        "EduSmart ofrece un entorno educativo digital con seguimiento personalizado, reportes de progreso y contenido interactivo.",
      imagen:
        "https://cdn.pixabay.com/photo/2017/02/05/09/16/learn-2042299_1280.jpg",
    },
  ];

  const proyecto = proyectos.find((p) => p.id === parseInt(id));

  if (!proyecto) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-red-500">Proyecto no encontrado</h2>
        <Link to="/" className="text-amber-700 underline">
          Volver al Portafolio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 py-10 px-5 text-center">
      <img
        src={proyecto.imagen}
        alt={proyecto.titulo}
        className="w-full max-w-3xl mx-auto rounded-xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-amber-800 mb-4">
        {proyecto.titulo}
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
        {proyecto.detalle}
      </p>
      <Link
        to="/"
        className="bg-amber-600 text-white px-5 py-2 rounded-full hover:bg-amber-700 transition"
      >
        ⬅ Volver al Portafolio
      </Link>
    </div>
  );
}