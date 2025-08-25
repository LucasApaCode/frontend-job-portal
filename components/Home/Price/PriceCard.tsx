import React from "react";
import { BiCheck } from "react-icons/bi";
import { DiVim } from "react-icons/di";

type Props = {
  type: string;
  price: string;
};

const PriceCard = ({ type, price }: Props) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 p-10 rounded-lg relative">
      {type === "Estándar" && (
        <div className="absolute top-7 right-7 px-6 py-1.5 bg-green-800 text-white rounded-full text-xs">
          Recomendado
        </div>
      )}
      {/*Tipo*/}
      <h1 className="mt-6 text-xl font-bold text-blue-900 dark:text-blue-200">
        {type}
      </h1>
      {/*Precio*/}
      <div className="mt-3">
        <span className="text-4xl font-bold text-blue-950 dark:text-white">
          ${price}
        </span>{" "}
        / Mes
      </div>
      {/*Lista de Beneficios*/}
      <div className="mt-12">
        <div className="flex items-center mb-6 space-x-1">
          <BiCheck className="w-7 h-7" />
          <span className="text-gray-700 dark:text-gray-300">
            1 Publicación de empleo
          </span>
        </div>
        <div className="flex items-center mb-6 space-x-1">
          <BiCheck className="w-7 h-7" />
          <span className="text-gray-700 dark:text-gray-300">
            0 Empleos destacados
          </span>
        </div>
        <div className="flex items-center mb-6 space-x-1">
          <BiCheck className="w-7 h-7" />
          <span className="text-gray-700 dark:text-gray-300">
            Empleo visible durante 20 días
          </span>
        </div>
        <div className="flex items-center mb-6 space-x-1">
          <BiCheck className="w-7 h-7" />
          <span className="text-gray-700 dark:text-gray-300">
            Soporte premium 24/7
          </span>
        </div>
      </div>
      {/*Boton*/}
      <div className="mt-8 text-center">
        <button className="w-full py-3 bg-blue-900/15 dark:bg-gray-100 text-blue-700 rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300 cursor-pointer">
          Ver Perfil
        </button>
      </div>
    </div>
  );
};

export default PriceCard;
