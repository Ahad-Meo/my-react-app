import { ArrowUpRight } from "lucide-react";
import image1 from "../Images/myportfolio.png";
import image2 from "../Images/portfolio2.jpg";
import { Link, } from "react-router-dom";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


const Home = () => {
  
 useEffect(() => {
  AOS.init({
    duration: 1000, // animation duration in ms
    once: true, // run animation only once
    easing: "ease-in-out",
  });
}, []);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center bg-black text-white overflow-hidden px-6 lg:px-16">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-100"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60"></div>

        {/* Left Side Text */}
         <div
    className="relative z-10 leading-[1.05] w-full lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0 space-y-3"
    data-aos="fade-up"
  >
    <p className="text-2xl italic text-gray-300">
      I’m a{" "}
      <span className="text-4xl sm:text-5xl lg:text-7xl not-italic text-white inline-block border-2 border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-4 py-1">
        FRONT-END
      </span>
    </p>

    <div
      className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 lg:ml-32"
      data-aos="fade-up"
      data-aos-delay="200"
    >
      <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif inline-block border-2 border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-4 py-1">
        DEVELOPER
      </h1>
      <span className="text-4xl sm:text-5xl font-serif">&</span>
    </div>

    <h1
      className="text-4xl sm:text-5xl lg:text-7xl font-serif inline-block border-2 border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-4 py-1"
      data-aos="fade-up"
      data-aos-delay="400"
    >
      SOFTWARE
    </h1>

    <h1
      className="text-4xl sm:text-5xl lg:text-7xl font-serif inline-block lg:ml-32 border-2 border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-4 py-1"
      data-aos="fade-up"
      data-aos-delay="600"
    >
      ENGINEER
    </h1>
  </div>

  {/* Image */}
  <div
    className="relative z-10 w-full lg:w-1/2 flex justify-center lg:justify-end mt-10 lg:mt-0"
    data-aos="fade-left"
    data-aos-delay="100"
  >
    <img
      src={image1}
      alt="Abdul Ahad"
      className="w-52 h-52 sm:w-64 sm:h-64 lg:w-[400px] lg:h-[400px] object-cover rounded-full border-4 border-white shadow-lg transition-transform duration-500 hover:scale-105"
    />
  </div>
      </section>
      

      {/* ================= ABOUT SECTION ================= */}
      <div
  className="bg-black text-white text-center py-20 flex flex-col items-center justify-center w-full px-6"
  
>
  <div className="flex flex-col items-center justify-center max-w-5xl" data-aos="fade-up">
     <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed">
            I have been working with front-end technologies for the past few
            years. I specialize in building responsive and user-friendly
            interfaces using{" "}
            <b>React.js, Tailwind CSS, and Bootstrap</b>. I focus on clean,
            reusable code and creating modern designs that enhance the user
            experience.
          </p>
  </div>

  <div
    className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mt-10"
    data-aos="fade-up"
    data-aos-delay="300"
  >
    <div className="flex space-x-2 px-6 py-2 items-center cursor-pointer text-black bg-white hover:bg-transparent hover:text-white border-2 border-white transition-all duration-500 rounded-full">
      <Link to={'/about'} className="text-[18px] font-medium">Know More</Link>
      <ArrowUpRight />
    </div>

    <div className="flex space-x-2 px-6 py-2 items-center cursor-pointer text-white border-2 border-gray-400 hover:border-white transition-all duration-500 rounded-full">
      <Link to={"/contact"} className="text-[18px] font-medium">Contact</Link>
      <ArrowUpRight />
    </div>
  </div>
</div>


      {/* ================= INNOVATION SECTION ================= */}
     <section
  className="relative min-h-screen bg-black flex items-center justify-center text-white overflow-hidden"
  
>
  <div
    className="absolute right-0 top-0 h-full w-full lg:w-1/2"
    data-aos="fade-left"
    data-aos-delay="400"
  >
    <img
      src={image2}
      alt="Innovation"
      className="h-full w-full object-cover opacity-80"
    />
  </div>

  <div className="absolute inset-0 bg-gradient-to-l from-black via-black/70 to-transparent"></div>

  <div
    className="relative z-10 w-full lg:w-1/2 text-center lg:text-left px-6 lg:px-16 leading-[1.05] space-y-3"
    data-aos="fade-right"
    data-aos-delay="200"
  >
    <p className="text-xl sm:text-3xl italic text-gray-300">
      where{" "}
      <span className="text-4xl sm:text-5xl lg:text-9xl not-italic text-white inline-block border border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-2">
        EXPERTISE
      </span>
    </p>

    <h1 className="text-5xl sm:text-6xl lg:text-9xl inline-block border border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-2">
      MEETS
    </h1>

    <h1 className="text-5xl sm:text-6xl lg:text-9xl lg:ml-44 inline-block border border-transparent hover:border-white transition-all duration-500 ease-in-out hover:scale-105 px-2">
      INNOVATION
    </h1>
  </div>
</section>


      {/* ================= FRONT-END INFO SECTION ================= */}
     <section className="min-h-screen bg-black text-white flex items-center justify-end px-6 md:px-16 py-16">
  <div className="w-full lg:w-1/2 space-y-16">
    
    {/* Development Section */}
    <div className="space-y-6 flex flex-col lg:flex-row lg:justify-between lg:space-x-20 text-center lg:text-left" data-aos="fade-up">
      <h2 className="text-3xl font-semibold pb-2 lg:w-1/3">
        Development
      </h2>
      <p className="text-gray-300 text-lg sm:text-xl md:text-2xl lg:w-2/3 leading-relaxed">
        Craft visually stunning and highly responsive websites using modern front-end technologies. 
        Build clean, reusable, and optimized components with React.js, Tailwind CSS, and JavaScript to deliver smooth user experiences. 
        Focus on performance, accessibility, and responsive design to ensure your websites look perfect on every device. 
        Bring ideas to life through creative layouts, animations, and interactive user interfaces that engage users effectively.
      </p>
    </div>
   <hr className="border-gray-700" data-aos="slide-right" />

    {/* Mentorship Section */}
    <div className="space-y-6 flex flex-col lg:flex-row lg:justify-between lg:space-x-20 text-center lg:text-left"data-aos="fade-up">
      <h2 className="text-3xl font-semibold pb-2 lg:w-1/3">
        Mentorship
      </h2>
      <p className="text-gray-300 text-lg sm:text-xl md:text-2xl lg:w-2/3 leading-relaxed">
        Gain hands-on guidance in mastering front-end technologies like React.js, Tailwind CSS, and JavaScript. 
        Receive personalized one-on-one sessions designed to match your learning goals and pace. 
        Learn how to write clean, reusable code and build modern, responsive UIs with real-world projects. 
        Understand industry best practices, UI/UX principles, and performance optimization techniques.
        Whether you're just starting out or refining your skills, this mentorship will help you grow into a confident front-end developer ready for professional success.
      </p>
    </div>
   <hr className="border-gray-700" data-aos="slide-right" />

    {/* Consultations Section */}
    <div className="space-y-6 flex flex-col lg:flex-row lg:justify-between lg:space-x-20 text-center lg:text-left"data-aos="fade-up">
      <h2 className="text-3xl font-semibold pb-2 lg:w-1/3">
        Consultations
      </h2>
      <p className="text-gray-300 text-lg sm:text-xl md:text-2xl lg:w-2/3 leading-relaxed">
        Get expert advice to bring your front-end ideas to life with clean, modern, and efficient solutions. 
        We’ll review your projects, identify improvement areas, and help you overcome coding challenges. 
        Whether you need guidance on React components, responsive design, or UI optimization, each session focuses on practical problem-solving. 
        Turn challenges into learning opportunities and take your front-end development skills to the next level.
      </p>
    </div>
   <hr className="border-gray-700" data-aos="slide-right" />

    {/* Next-Level Success Section */}
    <div className="space-y-6 flex flex-col lg:flex-row lg:justify-between lg:space-x-20 text-center lg:text-left"data-aos="fade-up">
      <h2 className="text-3xl font-semibold pb-2 lg:w-1/3">
        Next-Level Success
      </h2>
      <p className="text-gray-300 text-lg sm:text-xl md:text-2xl lg:w-2/3 leading-relaxed">
        Take your front-end projects to the next level with modern, efficient, and visually stunning interfaces. 
        With a deep understanding of React.js, Tailwind CSS, and UI/UX principles, I help transform simple ideas into polished, high-performing web experiences. 
        Let’s collaborate to craft interactive, responsive, and engaging designs that truly stand out on every screen.
      </p>
    </div>
    <hr className="border-gray-700" data-aos="slide-right" />
  </div>
</section>

    </>
  );
};

export default Home;
