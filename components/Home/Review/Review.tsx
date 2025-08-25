"use client";

import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const Review = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Testimonios de Clientes"
        subHeading="Conoce las experiencias de empresas y profesionales que ya han utilizado nuestra plataforma"
      />
      <div className="w-[80%] mx-auto mt-16">
        <Carousel
          showDots={false}
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          <ReviewCard
            image="/images/u1.png"
            title="Excelente calidad"
            username="Andrea Muñoz"
            userRole="Desarrolladora de Aplicaciones"
          />
          <ReviewCard
            image="/images/u2.png"
            title="Gran trabajo!"
            username="Felipe Vargas"
            userRole="Desarrollador Web"
          />
          <ReviewCard
            image="/images/u3.png"
            title="Los mejores"
            username="Josefina Pérez"
            userRole="Diseñadora Gráfica"
          />
        </Carousel>
      </div>
    </div>
  );
};

export default Review;
