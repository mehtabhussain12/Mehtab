"use client";
import React, { FC } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { PiHandSwipeRightLight } from "react-icons/pi";
import Contact from "./Contact";

const Skills: FC = () => {
  const languages = [
    { name: "HTML", img: "/html.png" },
    { name: "CSS", img: "/css.png" },
    { name: "Tailwind", img: "/tailwind.png" },
    { name: "JavaScript", img: "/js.png" },
    { name: "TypeScript", img: "/typescript.png" }, // 🆕
    { name: "React.js", img: "/react.png" },
    { name: "Next.js", img: "/next.png" },
    { name: "Firebase", img: "/firebase.png" }, // 🆕
  ];

  return (
    <>
      <div className="mt-24">
        {/* Section Title */}
        <div className="sm:mx-44 mx-12 border-b-8 border-[#7733FF] pb-2">
          <h1 className="text-white text-2xl font-bold tracking-wide">
            Skills
          </h1>
        </div>

        {/* Subheading */}
        <div className="flex justify-center pt-12 text-2xl text-white font-semibold">
          <h1>Languages & Frameworks</h1>
        </div>

        {/* Mobile Swiper */}
        <div className="sm:hidden">
          <Swiper loop slidesPerView={1} spaceBetween={20} modules={[Navigation]}>
            {languages.map((language) => (
              <SwiperSlide key={language.name}>
                <div className="flex justify-center mt-8">
                  <div className="rounded-lg overflow-hidden w-44 h-44 flex items-center justify-center shadow-custom bg-[#232732] hover:scale-105 transition-transform duration-300">
                    <Image
                      src={language.img}
                      alt={language.name}
                      width={100}
                      height={100}
                    />
                  </div>
                </div>
                <p className="text-white text-xl font-semibold mt-6 text-center">
                  {language.name}
                </p>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Swipe Icon */}
          <div className="flex justify-end mr-6 mt-6">
            <PiHandSwipeRightLight className="text-white text-4xl animate-pulse" />
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:flex flex-wrap justify-center gap-12 mt-12">
          {languages.map((language) => (
            <div
              key={language.name}
              className="group w-44 h-44 flex flex-col items-center"
            >
              <div className="rounded-lg overflow-hidden w-44 h-44 flex items-center justify-center shadow-custom bg-[#232732] group-hover:scale-105 transition-transform duration-300">
                <Image
                  src={language.img}
                  alt={language.name}
                  width={100}
                  height={100}
                />
              </div>
              <p className="text-white text-xl font-semibold mt-6 text-center group-hover:text-[#7733FF] transition-colors">
                {language.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <Contact />
    </>
  );
};

export default Skills;
