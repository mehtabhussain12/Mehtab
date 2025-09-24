import React from 'react'
import Projects from './Projects'
// import Aboutme from './Aboutme'

const Hero = () => {
  return (
    <>
      <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-gradient-to-b from-gray-900 via-gray-800 to-black">
        {/* Profile Image (optional) */}
        <div className="mb-8">
          {/* Uncomment if you want profile image */}
          {/* <img 
            src="/hero.png" 
            alt="Mehtab Hussain" 
            className="w-40 h-40 rounded-full shadow-lg border-4 border-gray-700 object-cover"
          /> */}
        </div>

        {/* Heading */}
        <h1 className="text-2xl md:text-3xl text-gray-300 font-medium">
          Hey, my name is
        </h1>
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mt-2">
          Mehtab <span className="text-indigo-400">Hussain</span>
        </h2>

        {/* Subtext */}
        <h3 className="text-lg md:text-xl text-gray-400 mt-4 max-w-2xl">
          I create <span className="text-indigo-300 font-semibold">visually pleasing</span> 
          interfaces for the web.
        </h3>
        <p className="text-gray-400 mt-6 max-w-3xl leading-relaxed">
          I am a front-end developer specializing in building (and occasionally designing) 
          exceptional digital experiences. Currently, I am focused on building responsive 
          front-end web applications while learning back-end technologies.
        </p>

        {/* Skills */}
        <p className="text-gray-400 mt-6">Here are a few technologies I’ve been working with recently:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-4 text-gray-300 text-sm md:text-base">
          <ul className="list-disc list-inside space-y-2">
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>Firebase</li>
          </ul>
          <ul className="list-disc list-inside space-y-2">
            <li>Next.js</li>
            <li>Tailwind CSS</li>
            <li>React.js</li>
          </ul>
          <ul className="list-disc list-inside space-y-2">
            <li>HTML & CSS</li>
            <li>Git & GitHub</li>
            <li>Figma</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="https://drive.google.com/file/d/1f0XYsefuQ_dEjXILP6dxfLt8q6LmDYKW/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-700 transition text-white font-bold py-3 px-6 rounded-full shadow-lg"
          >
            Download Resume
          </a>
          <a
            href="mailto:mehtabmughal688@gmail.com"
            className="bg-gray-700 hover:bg-gray-800 transition text-white font-bold py-3 px-6 rounded-full shadow-lg"
          >
            Contact Me
          </a>
        </div>

        <p className="text-gray-400 mt-6">
          Feel free to reach out if you'd like to collaborate on a project or just want to chat!
        </p>
      </main>

      <Projects />
    </>
  )
}

export default Hero
