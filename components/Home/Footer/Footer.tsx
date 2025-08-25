import Link from "next/link";
import React from "react";
import { LuNetwork } from "react-icons/lu";

const Footer = () => {
  return (
    <div className="pt-16 pb-16 bg-gray-200 dark:bg-gray-900">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10 items-start">
        {/*Primera Sección*/}
        <div className="xl:col-span-2">
          {/*Logo*/}
          <Link href="/">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-cyan-800 dark:bg-white rounded-full flex items-center justify-center flex-col">
                <LuNetwork className="w-5 h-5 text-white dark:text-black" />
              </div>
              <h1 className="text-xl hidden sm:block md:text-2xl text-cyan-800 font-bold dark:text-white">
                EmpleaYa
              </h1>
            </div>
          </Link>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            pariatur dolorem quaerat accusantium id facere atque quo maiores?
          </p>
          {/*Contacto*/}
          <div className="mt-5">
            <h1 className="lg:text-xl text-base text-gray-700 dark:text-gray-300 font-medium">
              Contáctanos
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-300 lg:text-lg text-base font-bold">
              +56912345678
            </p>
          </div>
          {/*Dirección*/}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Chile</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Santiago, Región Metropolitana
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            ejemplo@gmail.com
          </p>
        </div>
        {/*Segunda Sección*/}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Para Postulantes
          </h1>
          <p className="footer__link">Buscar Empleos</p>
          <p className="footer__link">Buscar Categorias</p>
          <p className="footer__link">Panel de Postulante</p>
          <p className="footer__link">Alertas de Empleo</p>
          <p className="footer__link">Mis Guardados</p>
        </div>
        {/*Tercera Sección*/}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Para Empresas
          </h1>
          <p className="footer__link">Buscar Postulantes</p>
          <p className="footer__link">Panel de Empresa</p>
          <p className="footer__link">Publicar Empleo</p>
          <p className="footer__link">Planes de Publicación</p>
        </div>
        {/*Cuarta Sección*/}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Acerca de nosotros
          </h1>
          <p className="footer__link">Portal de Empleo</p>
          <p className="footer__link">Perfil Profesional</p>
          <p className="footer__link">Blog</p>
          <p className="footer__link">Contacto</p>
        </div>
        {/*Quinta Sección*/}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Recursos Útiles
          </h1>
          <p className="footer__link">Mapa Web</p>
          <p className="footer__link">Terminos y Condiciones</p>
          <p className="footer__link">Privacidad</p>
          <p className="footer__link">Seguridad</p>
          <p className="footer__link">Accesibilidad</p>
        </div>
      </div>
      <div className="pt-6 mt-10 border-t w-[90%] mx-auto border-gray-300 dark:border-gray-800">
        <p className="text-gray-500">
          © 2023 EmpleaYa. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
};

export default Footer;
