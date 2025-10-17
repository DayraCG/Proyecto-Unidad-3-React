import React from "react";

function HeroSection() {
  return (
    <section className="text-center py-16 bg-cover bg-center" style={{ backgroundImage: "url('https://media.istockphoto.com/id/1086924562/es/vector/impresiones-de-la-pata-y-huesos-en-beige-de-patrones-sin-fisuras.jpg?s=612x612&w=0&k=20&c=bzQ_XwX6CNTQd_vyhjacZaVZXjBQPoLFf3qGrxlPx5c=')" }}>
      <div className="container mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
          Bienvenidos a nuestro refugio digital
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Somos <strong>Patitas Felices</strong>, un refugio dedicado a rescatar, cuidar y encontrar hogares amorosos
          para perritos en situación de abandono. ¡Cada patita cuenta!
        </p>
        <img
          src="https://cdn.leonardo.ai/users/f16ea461-ef8e-4737-8b94-f9068e9202ac/generations/3b6ed8a0-ea5d-41b9-a5e3-c108287c15f9/segments/3:4:1/Lucid_Origin_Crea_una_imagen_donde_se_observen_varios_perritos_2.jpg"
          alt="perritos"
          className="mx-auto rounded-xl shadow-lg w-full max-w-3xl"
        />
      </div>
    </section>
  );
}

export default HeroSection;