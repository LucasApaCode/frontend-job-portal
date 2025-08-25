import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import JobCard from "./JobCard";

const jobs = [
  {
    id: 1,
    image: "/images/j1.png",
    title: "Ingeniero de Software",
    location: "Huechuraba, Chile",
    jobType: "Full Time",
    urgency: "Urgente",
  },
  {
    id: 2,
    image: "/images/j2.png",
    title: "Coordinador(a) de Reclutamiento",
    location: "Providencia, Chile",
    jobType: "Part Time",
    urgency: "Urgente",
  },
  {
    id: 3,
    image: "/images/j3.png",
    title: "Product Manager - Studio",
    location: "Las Condes, Chile",
    jobType: "Por Contrato",
    urgency: "Urgente",
  },
  {
    id: 4,
    image: "/images/j4.png",
    title: "Diseñador(a) UX/UI Senior",
    location: "Providencia, Chile",
    jobType: "Full Time",
    urgency: "Urgente",
  },
  {
    id: 5,
    image: "/images/j5.png",
    title: "Product Manager - Gestión de Riesgos",
    location: "Viña del Mar, Chile",
    jobType: "Por Contrato",
    urgency: "Confidencial",
  },
  {
    id: 6,
    image: "/images/j6.png",
    title: "Arquitecto(a) de Software",
    location: "Las Condes, Chile",
    jobType: "Full Time",
    urgency: "Confidencial",
  },
  {
    id: 7,
    image: "/images/j7.png",
    title: "Desarrollador Web",
    location: "Maipú, Chile",
    jobType: "Part Time",
    urgency: "Urgente",
  },
  {
    id: 8,
    image: "/images/j8.png",
    title: "Product Designer Senior",
    location: "Las Condes, Chile",
    jobType: "Por Contrato",
    urgency: "Confidencial",
  },
  {
    id: 9,
    image: "/images/j9.png",
    title: "Analista BI Senior",
    location: "Providencia, Chile",
    jobType: "Full Time",
    urgency: "Confidencial",
  },
];

const Job = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Empleos Destacados"
        subHeading="Conoce tu valor y encuentra el trabajo ideal"
      />
      <div className="w-[95%] sm:w-[80%] mt-16 mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center">
        {jobs.map((job, index) => {
          return (
            <div
              key={job.id}
              data-aos="fade-up"
              data-aos-anchor-placement="top-center"
              data-aos-delay={index * 100}
            >
              <JobCard job={job} />
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <button className="px-10 py-4 bg-blue-700 text-white cursor-pointer rounded-lg hover:bg-blue-800 transition-all duration-200">
          Ver más empleos
        </button>
      </div>
    </div>
  );
};

export default Job;
