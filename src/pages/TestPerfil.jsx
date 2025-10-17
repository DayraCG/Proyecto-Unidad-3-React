import React, { useState } from "react";
import Navbar from "../Components/Navbar";

function TestPerfil() {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [resultado, setResultado] = useState("");

  const preguntas = [
    {
      texto: "¿Qué esperas de un perro?",
      opciones: [
        { texto: "Amor y compañía constante", tipo: "cariñoso" },
        { texto: "Alegría y juego", tipo: "juguetón" },
        { texto: "Aventura y protección", tipo: "valiente" },
      ],
    },
    {
      texto: "¿Dónde te gustaría pasar más tiempo con tu mascota?",
      opciones: [
        { texto: "En casa viendo películas", tipo: "cariñoso" },
        { texto: "En el parque jugando", tipo: "juguetón" },
        { texto: "Explorando la naturaleza", tipo: "valiente" },
      ],
    },
    {
      texto: "¿Qué te describe mejor?",
      opciones: [
        { texto: "Tranquilo y hogareño", tipo: "cariñoso" },
        { texto: "Activo y alegre", tipo: "juguetón" },
        { texto: "Valiente y aventurero", tipo: "valiente" },
      ],
    },
  ];

  const [respuestas, setRespuestas] = useState([]);

  const manejarRespuesta = (tipo) => {
    const nuevasRespuestas = [...respuestas, tipo];

    if (preguntaActual + 1 < preguntas.length) {
      setRespuestas(nuevasRespuestas);
      setPreguntaActual(preguntaActual + 1);
    } else {
      // Calcular resultado final
      const conteo = nuevasRespuestas.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
      }, {});
      const tipoGanador = Object.keys(conteo).reduce((a, b) =>
        conteo[a] > conteo[b] ? a : b
      );

      let mensaje = "";
      switch (tipoGanador) {
        case "cariñoso":
          mensaje = "🐶 Tu perro ideal es un Golden Retriever o un Pug: amoroso y fiel.";
          break;
        case "juguetón":
          mensaje = "🐕 Tu compañero perfecto es un Beagle o un Labrador: divertido y activo.";
          break;
        case "valiente":
          mensaje = "🐾 Te iría bien con un Pastor Alemán o un Husky: protector y aventurero.";
          break;
        default:
          mensaje = "✨ Eres único, ¡cualquier perrito sería feliz contigo!";
      }

      setResultado(mensaje);
      setMostrarResultado(true);
    }
  };

  const reiniciarTest = () => {
    setPreguntaActual(0);
    setRespuestas([]);
    setMostrarResultado(false);
    setResultado("");
  };

  return (
    <div className="text-center p-6 md:p-10 bg-amber-100 shadow-md px-5 py-3 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-700 mb-4">
        ¡Descubre tu tipo de perro ideal! 🐕
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-10">
        Encontrar a tu perrito ideal no es cuestión de suerte, ¡es cuestión de
        conexión! 💖 Haz este test y descubre qué amigo de cuatro patas está
        esperando conocerte.
      </p>

      {!mostrarResultado ? (
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-xl mx-auto">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            {preguntas[preguntaActual].texto}
          </h3>
          <div className="flex flex-col gap-4">
            {preguntas[preguntaActual].opciones.map((opcion, i) => (
              <button
                key={i}
                onClick={() => manejarRespuesta(opcion.tipo)}
                className="bg-amber-400 hover:bg-amber-500 text-white font-medium py-3 px-6 rounded-lg transition-all"
              >
                {opcion.texto}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Resultado 🐾
          </h3>
          <p className="text-gray-600 mb-6">{resultado}</p>
          <button
            onClick={reiniciarTest}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
          >
            Reintentar Test
          </button>
        </div>
      )}

      <footer className="mt-16 text-gray-500 text-sm">
        <img
          src="https://scontent.flim29-1.fna.fbcdn.net/v/t1.15752-9/527744243_1140233031257441_5558189852697203946_n.png?_nc_cat=109&ccb=1-7&_nc_sid=0024fc&_nc_ohc=r2EhP5MYGm4Q7kNvwFVv8Rr&_nc_oc=AdmN1s7EGV_UzNN4OZSVUEuWckqu6S6pL8VILTtB_lFGM9hWd7VQqFjcL9-P2teFrPDd63HV-QUD0L1asDnz4OO_&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.flim29-1.fna&oh=03_Q7cD3QH1HZ_4tPPaTBCFXKg1S5Aqzj25r52CJq5SzhGgRD4-Rw&oe=68F01547"
          alt="Logo"
          className="mx-auto mb-3 w-16 h-16 rounded-full"
        />
        <p>© 2025 PatitasFelices</p>
        <p>Cuidando siempre con amor y dedicación 💕</p>
      </footer>
    </div>
  );
}

export default TestPerfil;