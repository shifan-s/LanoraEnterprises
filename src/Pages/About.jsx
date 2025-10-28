const About = () => (
  <section className="relative bg-gradient-to-brfrom-gray-50 via-white to-gray-100 py-20 px-6">
    <div className="max-w-6xl mx-auto text-center">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
        About <span className="text-blue-700">Lanora Enterprises</span>
      </h2>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
        At Lanora Enterprises, we specialize in delivering world-class electroplating and surface finishing
        services. With a focus on precision, quality, and trust, we’ve become a reliable partner across multiple
        industries — from automotive to manufacturing.
      </p>
      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {/* Mission */}
        <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-8">
          <div className="flex items-center justify-center w-14 h-14 bg-blue-100 text-blue-700 rounded-full mx-auto mb-5 text-2xl">
            🎯
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h3>
          <p className="text-gray-600 text-base">
            To deliver precision electroplating services that consistently exceed client expectations through
            excellence and innovation.
          </p>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-8">
          <div className="flex items-center justify-center w-14 h-14 bg-green-100 text-green-700 rounded-full mx-auto mb-5 text-2xl">
            ✅
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Certifications</h3>
          <p className="text-gray-600 text-base">
            We are an <strong>ISO 9001:2015 certified facility</strong>, ensuring compliance, safety, and
            world-class operational standards.
          </p>
        </div>
        {/* Achievements */}
        <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 p-8">
          <div className="flex items-center justify-center w-14 h-14 bg-yellow-100 text-yellow-700 rounded-full mx-auto mb-5 text-2xl">
            🏆
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Achievements</h3>
          <p className="text-gray-600 text-base">
            Proudly partnered with leading automotive manufacturers and successfully expanded to international
            markets with trusted results.
          </p>
        </div>
      </div>

      {/* Footer tagline */}
      <div className="mt-16">
        <p className="text-gray-700 text-lg font-medium italic">
          “Driven by quality, sustained by trust.”
        </p>
      </div>
    </div>
  </section>
);

export default About;
