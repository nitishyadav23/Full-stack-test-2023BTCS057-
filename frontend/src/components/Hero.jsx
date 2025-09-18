import React from "react";

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center min-h-screen flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://www.sviet.org.in/_next/image?url=https%3A%2F%2Fi.postimg.cc%2FyN01c2B2%2Fimage.png&w=3840&q=75')",
      }}
    >
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative text-center px-6 max-w-2xl text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-10 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
          Welcome to Our Batch
        </h1>

        <p className="text-lg md:text-xl mb-8 text-black">
          Join our batch and explore the journey of learning and growth together.  
          Built with React and Tailwind CSS to provide a modern, clean, and responsive experience for every student.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition shadow-md">
            Get Started
          </button>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition shadow-md">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
