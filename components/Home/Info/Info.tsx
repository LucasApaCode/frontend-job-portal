import Image from "next/image";
import React from "react";
import { BiCheck } from "react-icons/bi";

const Info = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Imagen */}
        <div data-aos="fade-left" data-aos-anchor-placement="top-center">
          <Image src="/images/a.png" alt="img" width={1000} height={1000} />
        </div>
        {/* Texto */}
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay={150}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-8 lg:leading-16">
            Accede a postulaciones de profesionales destacados a nivel global
          </h1>
          <p className="mt-6 text-gray-700 dark:text-gray-300">
            Encuentra vacantes, conoce tu salario estimado y descubre reseñas de
            miles de empresas en todo el mundo.
          </p>
          <div className="mt-8">
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Genera soluciones en las que todos ganen
              </span>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Aprovecha las oportunidades inmediatas
              </span>
            </div>
            <div className="flex items-center space-x-2 mb-4">
              <BiCheck className="w-7 h-7 text-pink-600" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Pero debo explicarte cómo funciona todo esto…
              </span>
            </div>
          </div>
          <div className="mt-8">
            <button className="px-10 py-3 bg-blue-800 rounded-lg text-white text-center cursor-pointer hover:bg-blue-950 transition-all duration-300">
              Publicar Empleo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
