import React from "react";

const Home = () => {
  return (
    <section className="p-10 text-center bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 min-h-screen">
      {/* Header */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-800">
        Welcome to <span className="text-purple-600">Lanora Enterprises</span>
      </h2>
      <p className="max-w-3xl mx-auto mb-10 text-gray-600 text-lg md:text-xl">
        We specialize in high-quality electroplating services for the automotive and manufacturing industries.
      </p>

      {/* Features Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transform transition duration-300">
          <h3 className="font-semibold text-xl mb-3 text-purple-600">Quality Service</h3>
          <p className="text-gray-700">
            Delivering top-notch electroplating solutions with precision and reliability.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transform transition duration-300">
          <h3 className="font-semibold text-xl mb-3 text-purple-600">Advanced Technology</h3>
          <p className="text-gray-700">
            Using the latest automation and eco-friendly technologies for plating processes.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transform transition duration-300">
          <h3 className="font-semibold text-xl mb-3 text-purple-600">Trusted by Industry Leaders</h3>
          <p className="text-gray-700">
            Our clients include major automotive and manufacturing brands worldwide.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Home;
