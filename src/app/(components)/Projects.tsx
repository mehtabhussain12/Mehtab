"use client";
import React, { useState, useEffect } from "react";
import Skills from "./Skills";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const data = [
    {
      id: 1,
      img: "Project1.png",
      name: "Ecobazar",
      description:
        "An eco-friendly e-commerce platform built with React and Tailwind CSS.",
      github: "https://github.com/mehtabhussain12/eCommerce-Shop-Website",
      live: "https://e-commerce-shop-website-l1io.vercel.app/",
      stack: ["React", "Tailwind CSS"],
    },
    {
      id: 2,
      img: "Project2.png",
      name: "Fasco",
      description:
        "Modern fashion store web app with responsive UI and smooth interactions.",
      github: "https://github.com/mehtabhussain12/FASCO",
      live: "https://fasco-35cu.vercel.app/",
      stack: ["React", "Tailwind CSS"],
    },
    {
      id: 3,
      img: "Screenshot 2024-11-27 142913.png",
      name: "Toutem",
      description:
        "Discover natural beauty at Toutem — an elegant UI for an online store.",
      github: "https://github.com/mehtabhussain12/School",
      live: "https://school-umber-ten.vercel.app/",
      stack: ["React", "CSS"],
    },
    {
      id: 4,
      img: "Screenshot 2025-09-24 104913.png",
      name: "OLX Clone",
      description:
        "A functional OLX clone for buying & selling goods with authentication features.",
      github: "https://github.com/mehtabhussain12/olx-auth",
      live: "https://olx-auth-self.vercel.app/index.html",
      stack: ["HTML", "CSS", "JS"],
    },
    {
      id: 5,
      img: "Screenshot 2025-09-24 105239.png",
      name: "MarshTech",
      description:
        "A modern platform concept for food delivery services, built with React.",
      github: "https://github.com/mehtabhussain12/itsmarshtech.com",
      live: "https://itsmarshtech-com.vercel.app/",
      stack: ["React", "Tailwind CSS"],
    },
  ];

  useEffect(() => {
    setSelectedProject(data[0]?.id ?? null);
  }, []);

  return (
    <>
      <section id="projects" className="py-16 bg-gradient-to-b from-black via-gray-900 to-gray-800">
        <div className="container mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">
              My <span className="text-indigo-400">Projects</span>
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Here are some projects I’ve built to sharpen my skills and explore new
              technologies. Each project helped me practice different aspects of
              front-end development.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((project) => (
              <div
                key={project.id}
                className="bg-[#232732] rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300"
              >
                {/* Image */}
                <div className="relative group">
                  <img
                    src={project.img}
                    alt={project.name}
                    className="w-full h-48 object-cover group-hover:opacity-80 transition"
                  />
                  <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-full font-semibold shadow-md"
                    >
                      View Live
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 text-center">
                  <h3 className="text-xl font-bold text-white">{project.name}</h3>
                  <p className="text-gray-400 text-sm mt-2">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {project.stack.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 flex justify-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-700 hover:bg-gray-800 text-white py-2 px-4 rounded-full text-sm font-semibold"
                    >
                      View Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-full text-sm font-semibold"
                    >
                      Visit Site
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Skills />
    </>
  );
};

export default Projects;
