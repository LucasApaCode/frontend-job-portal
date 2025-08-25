import React from "react";
import JobSearchBar from "./JobSearchBar";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="relative w-full h-screen flex justify-center flex-col">
      <div className="w-[90%] md:w-[80%] mx-auto items-center grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/*Texto*/}
        <div data-aos="fade-right">
          {/*Header*/}
          <h1 className="text-3xl sm:text-6xl font-bold">
            Únete a nosotros y encuentra miles de oportunidades
          </h1>
          {/*Subheader*/}
          <p className="mt-4 text-sm sm:text-lg font-medium">
            Descubre trabajos y oportunidades para tu futuro profesional
          </p>
          {/*Jobsearchbar*/}
          <JobSearchBar />
          {/*Busquedas Populares*/}
          <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-6 flex items-center space-x-6">
            <span>Busquedas Populares: </span>
            <span className="text-sm text-gray-700 dark:text-gray-300 font-light">
              Diseñador, Desarrollador, Web, iOS, PHP, Senior, Ingeniero,{" "}
            </span>
          </div>
        </div>
        {/*Imagen*/}
        <div
          data-aos="fade-left"
          data-aos-delay="150"
          className="mx-auto hidden xl:block"
        >
          <Image src="/images/hero.png" alt="hero" width={900} height={900} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
