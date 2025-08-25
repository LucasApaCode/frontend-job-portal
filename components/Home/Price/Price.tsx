import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import PriceCard from "./PriceCard";

const Price = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Planes y Tarifas"
        subHeading="Publica empleos y atrae talento con el plan ideal para ti"
      />
      <div className="w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay={200}
        >
          <PriceCard type="Basico" price="199" />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay={0}
        >
          <PriceCard type="Estándar" price="399" />
        </div>
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay={200}
        >
          <PriceCard type="Extendido" price="799" />
        </div>
      </div>
    </div>
  );
};

export default Price;
