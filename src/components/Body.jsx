import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import image3 from "../Images/portfolio3.jpg";
import image4 from "../Images/portfolio4.jpg";
import { Palette, Code, LayoutGrid, User, Mail, MessagesSquare } from "lucide-react";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaWind } from "react-icons/fa";

const Body = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      {/* ================= MY SERVICES ================= */}
      <div className="relative w-full min-h-screen bg-black text-white px-6 lg:px-16 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={image3} alt="service" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <h1
          className="relative z-10 text-4xl sm:text-5xl lg:text-7xl font-serif text-center mb-14"
          data-aos="fade-up"
        >
          My Services
        </h1>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {/* Each Service Card */}
          <div data-aos="zoom-in" data-aos-delay="100" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <div className="flex justify-center mb-6">
              <Palette className="w-14 h-14 text-gray-300" />
            </div>
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">Website Design</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I create visually appealing, user-friendly, and fully responsive website designs...
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="200" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <div className="flex justify-center mb-6">
              <Code className="w-14 h-14 text-gray-300" />
            </div>
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">Website Development</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I build high-performance, secure, and scalable websites using modern technologies...
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="300" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <div className="flex justify-center mb-6">
              <LayoutGrid className="w-14 h-14 text-gray-300" />
            </div>
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">Pixel Perfect Elements</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I design every interface with precision and attention to detail...
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="400" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <Palette className="w-14 h-14 text-gray-300 mx-auto mb-6" />
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">Responsiveness</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I ensure every website adapts seamlessly to all screen sizes and devices...
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="500" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <Code className="w-14 h-14 text-gray-300 mx-auto mb-6" />
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">UI/UX Design</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I craft intuitive and engaging user interfaces that prioritize usability...
            </p>
          </div>

          <div data-aos="zoom-in" data-aos-delay="600" className="border-2 border-white p-8 rounded-2xl bg-black/70 hover:scale-105 transition-transform duration-500 ease-in-out text-center">
            <FaReact className="w-14 h-14 text-blue-400 mx-auto mb-6" />
            <h2 className="text-gray-400 text-2xl sm:text-3xl mb-4 font-semibold">Logic into Reality</h2>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
              I transform creative ideas and complex concepts into functional digital solutions...
            </p>
          </div>
        </div>
      </div>

      {/* ================= MY SKILLS ================= */}
      <div className="relative w-full min-h-screen bg-black text-white px-6 lg:px-16 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={image4} alt="skills" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <h1
          className="relative z-10 text-4xl sm:text-5xl lg:text-7xl font-serif text-center mb-14"
          data-aos="fade-up"
        >
          My Skills
        </h1>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 max-w-7xl mx-auto text-center">
          <div data-aos="fade-up" data-aos-delay="100" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaHtml5 className="w-14 h-14 text-orange-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">HTML5</h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="200" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaCss3Alt className="w-14 h-14 text-blue-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">CSS3</h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="300" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaJs className="w-14 h-14 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">JavaScript</h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="400" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaReact className="w-14 h-14 text-blue-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">React.js</h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="500" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaBootstrap className="w-14 h-14 text-purple-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">Bootstrap 5</h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="600" className="p-6 border-2 border-white rounded-2xl bg-black/70 hover:scale-105 transition duration-500">
            <FaWind className="w-14 h-14 text-cyan-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-300">Tailwind CSS</h2>
          </div>
        </div>
      </div>

      {/* ================= CONTACT ================= */}
      <div className="relative w-full min-h-screen bg-black text-white px-6 lg:px-16 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-90"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center" data-aos="fade-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-10">
            Contact <span className="text-cyan-400">Me</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-12">
            Let’s connect! Whether you have a project in mind or just want to say hello...
          </p>

          <form data-aos="zoom-in" data-aos-delay="200" className="bg-black/70 border border-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition-all duration-500 space-y-6">
            <div className="relative" data-aos="fade-right" data-aos-delay="300">
              <User className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Your Name"
                className="w-full pl-12 pr-4 py-3 bg-transparent border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
              />
            </div>

            <div className="relative" data-aos="fade-right" data-aos-delay="400">
              <Mail className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full pl-12 pr-4 py-3 bg-transparent border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
              />
            </div>

            <div className="relative" data-aos="fade-right" data-aos-delay="300">
              <MessagesSquare className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full pl-12 pr-4 py-3 bg-transparent border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              data-aos="fade-up"
              data-aos-delay="400"
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-cyan-400/40 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Body;
