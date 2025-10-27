import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaWind,
} from "react-icons/fa";
import image4 from "../Images/portfolio4.jpg"; // 👈 apni skills image ka path yahan daalna
import image5 from "../Images/portfolio5.jpg";
import image6 from "../Images/portfolio6.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* ================= NAVBAR ================= */}
      <nav className="bg-black shadow-md fixed w-full top-0 left-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="font-serif text-white border-2 border-white rounded-3xl px-3 py-1">
            Abdul Ahad
          </h1>

          <ul className="hidden md:flex space-x-8 text-white font-medium">
            <Link
              to="/"
              className="relative cursor-pointer transition-all duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="relative cursor-pointer transition-all duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="relative cursor-pointer transition-all duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              Contact
            </Link>
          </ul>

          <div className="md:hidden">
            {open ? (
              <X
                size={28}
                onClick={() => setOpen(false)}
                className="cursor-pointer text-white"
              />
            ) : (
              <Menu
                size={28}
                onClick={() => setOpen(true)}
                className="cursor-pointer text-white"
              />
            )}
          </div>
        </div>

        {open && (
          <div className="md:hidden bg-black/90 shadow-lg">
            <ul className="flex flex-col items-center py-4 space-y-4 text-white font-medium">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="hover:text-gray-400 cursor-pointer"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="hover:text-gray-400 cursor-pointer"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="hover:text-gray-400 cursor-pointer"
              >
                Contact
              </Link>
            </ul>
          </div>
        )}
      </nav>

      {/* ================= ABOUT SECTION ================= */}
      <section className="relative min-h-screen bg-black flex items-center justify-center text-white overflow-hidden">
        <div
          className="absolute right-0 top-0 h-full w-full lg:w-1/2"
          data-aos="fade-right"
          data-aos-delay="400"
        >
          <img
            src={image5}
            alt="Innovation"
            className="h-full w-full object-cover opacity-20"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-0"></div>

        <div
          className="relative z-10 w-full lg:w-1/2 text-center lg:text-left px-6 lg:px-16 leading-[1.05] space-y-3 lg:mr-auto"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <p className="text-5xl sm:text-5xl italic text-white">hi there im</p>

          <h1 className="text-5xl sm:text-6xl lg:text-9xl inline-block border border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-2">
            Abdul, Ahad
          </h1>
        </div>
      </section>

      <div className="bg-black text-white text-center py-20 flex flex-col items-center justify-center w-full px-6">
        <div
          className="flex flex-col items-center justify-center max-w-5xl"
          data-aos="fade-up"
        >
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed">
            I have been working with front-end technologies for the past few
            years. I specialize in building responsive and user-friendly
            interfaces using <b>React.js, Tailwind CSS, and Bootstrap</b>. I
            focus on clean, reusable code and creating modern designs that
            enhance the user experience.
          </p>
        </div>
      </div>

      <section className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">
        <div className="relative">
          <img
            src={image6}
            alt="Laptop Glow"
            className="w-[80vw] max-w-4xl rounded-lg shadow-[0_0_100px_rgba(0,255,255,0.4)] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60 rounded-lg"></div>
        </div>
      </section>

      {/* ================= MY SKILLS ================= */}
      <div className="relative w-full min-h-screen bg-black text-white px-6 lg:px-16 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={image4}
            alt="skills"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <h1
          className="relative z-10 text-4xl sm:text-5xl lg:text-7xl font-serif text-center mb-14"
          data-aos="fade-up"
        >
          My Skills
        </h1>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 max-w-7xl mx-auto text-center">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaHtml5 className="w-14 h-14 text-orange-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">HTML5</h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaCss3Alt className="w-14 h-14 text-blue-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">CSS3</h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaJs className="w-14 h-14 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">JavaScript</h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaReact className="w-14 h-14 text-blue-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">React.js</h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaBootstrap className="w-14 h-14 text-purple-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">Bootstrap 5</h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="600"
            className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500"
          >
            <FaWind className="w-14 h-14 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">Tailwind CSS</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
