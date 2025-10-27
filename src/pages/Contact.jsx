import React, { useState, useEffect } from "react";
import { Menu, X, User, Mail, MessagesSquare } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="bg-black shadow-md fixed w-full top-0 left-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          {/* Left Side: Name */}
          <h1 className="font-serif text-white border-2 border-white rounded-3xl px-3 py-1">
            Abdul Ahad
          </h1>

          {/* Right Side: Desktop Links */}
          <ul className="hidden md:flex space-x-8 text-white font-medium">
            <Link
              to="/"
              className="relative cursor-pointer transition-all duration-300 
              after:content-[''] after:absolute after:left-0 after:bottom-0 
              after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
              after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="relative cursor-pointer transition-all duration-300 
              after:content-[''] after:absolute after:left-0 after:bottom-0 
              after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
              after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="relative cursor-pointer transition-all duration-300 
              after:content-[''] after:absolute after:left-0 after:bottom-0 
              after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
              after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
            >
              Contact
            </Link>
          </ul>

          {/* Mobile Menu Icon */}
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

        {/* Mobile Menu */}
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

      {/* ================= CONTACT SECTION ================= */}
      <div className="relative w-full min-h-screen bg-black text-white px-6 lg:px-16 pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-90"></div>

        <div
          className="relative z-10 max-w-4xl mx-auto text-center"
          data-aos="fade-up"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-10">
            Contact <span className="text-cyan-400">Me</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-12">
            Let’s connect! Whether you have a project in mind or just want to say
            hello...
          </p>

          {/* Contact Form */}
          <form
            data-aos="zoom-in"
            data-aos-delay="200"
            className="bg-black/70 border border-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition-all duration-500 space-y-6"
          >
            <div
              className="relative"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              <User className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Your Name"
                className="w-full pl-12 pr-4 py-3 bg-transparent border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
              />
            </div>

            <div
              className="relative"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <Mail className="absolute left-4 top-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full pl-12 pr-4 py-3 bg-transparent border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
              />
            </div>

            <div
              className="relative"
              data-aos="fade-right"
              data-aos-delay="500"
            >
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
              data-aos-delay="600"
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

export default Contact;
