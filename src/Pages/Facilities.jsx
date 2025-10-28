import React from "react";

const Facilities = () => (
  <div className="min-h-screen bg-gradient-to-r from-green-200 via-teal-200 to-blue-200">
    <section className="py-16 px-6">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-gray-900">
        Our Facilities
      </h2>
      <p className="max-w-3xl mx-auto text-gray-700 mb-12 text-center text-lg">
        Equipped with cutting-edge automation systems and eco-friendly plating units to ensure efficiency and sustainability.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {["Automation", "Quality Control", "Eco-Friendly"].map((item, i) => (
          <div
            key={i}
            className="bg-white bg-opacity-90 p-8 rounded-3xl shadow-lg transform transition duration-300 hover:shadow-2xl hover:scale-105"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800">{item}</h3>
            <p className="text-gray-600 leading-relaxed">
              State-of-the-art systems for optimized production and zero-defect output.
            </p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Facilities;
