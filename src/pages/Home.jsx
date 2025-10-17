import React from "react";
import Navbar from "../Components/Navbar";
import Carousel from "../Components/Carousel";
import HeroSection from "../Components/HeroSection";
import Card from "../Components/Card";
function Home() {
  return (
    <>
      

      {/* Carrusel */}
      <Carousel />

      {/* Sección Hero */}
      <HeroSection />

      {/* Sección de servicios */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-16  bg-amber-100 shadow-md
      ">
        <Card
          title="Adopciones Responsables"
          text="Conectamos a nuestros perritos rescatados con familias amorosas que les brinden un hogar seguro y feliz."
        />
        <Card
          title="Rescate y Rehabilitación"
          text="Rescatamos perritos en situación de calle o maltrato, brindándoles atención médica, alimentación y mucho cariño."
        />
        <Card
          title="Voluntariado y Donaciones"
          text="Ofrecemos espacios para que voluntarios apoyen en el cuidado de los perritos y recibimos donaciones para su bienestar."
        />
      </section>
    </>
  );
}

export default Home;