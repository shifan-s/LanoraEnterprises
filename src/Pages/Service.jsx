import React from "react";

const Services = () => {
  const services = [
    { title: "Nickel Plating", desc: "Durable and corrosion-resistant finishing." },
    { title: "Zinc Plating", desc: "Protective coating with excellent adhesion." },
    { title: "Chrome Plating", desc: "Aesthetic and high-luster surface finish." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200">
      <section className="py-16 px-6">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl shadow-lg transform transition duration-300 hover:shadow-2xl hover:scale-105"
            >
              <h3 className="font-bold text-2xl mb-4 text-gray-800">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
