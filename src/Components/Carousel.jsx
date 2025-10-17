import React, { useState, useEffect } from "react";

const images = [
  {
    src: "https://www.clarin.com/2018/11/23/Mu7yt0d-o_720x0__1.jpg",
    title: "El amor no tiene raza, sólo corazón ",
    text: "Acompáñanos en este viaje para ayudar a estos pequeños a encontrar un hogar.",
  },
  {
    src: "https://journal.iaabcfoundation.org/wp-content/uploads/2021/02/Flaisher-Grinberg-cover-1-1024x546.png",
    title: "Rescate y rehabilitación ",
    text: "Damos una segunda oportunidad a los perritos en situación de calle o maltrato.",
  },
  {
    src: "https://blog.gudog.com/wp-content/uploads/2019/08/dogs-with-bows-and-touch.jpg",
    title: "Adopta, no compres ",
    text: "Cada adopción cambia dos vidas: la del perrito y la tuya.",
  },
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  // Cambia de imagen automáticamente cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Funciones para botones
  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="relative w-full h-[500px] overflow-hidden rounded-2xl shadow-xl mt-6  ">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute w-full h-full transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={image.src}
            alt={image.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{image.title}</h2>
            <p className="text-sm md:text-base max-w-xl">{image.text}</p>
          </div>
        </div>
      ))}

      {/* Botón anterior */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/40 hover:bg-white/70 text-black rounded-full p-2"
      >
        ❮
      </button>

      {/* Botón siguiente */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/40 hover:bg-white/70 text-black rounded-full p-2"
      >
        ❯
      </button>

      {/* Indicadores (puntos) */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}

export default Carousel;