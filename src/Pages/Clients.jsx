

const Clients = () => {
  const clients = [  
    "Tata Motors",
    "Bosch",
    "Mahindra",
    "Bajaj",
    "TVS",
    "Maruti Suzuki",
    "Hero MotoCorp",
    "Ashok Leyland",
    "Ford India",
    "Hyundai Motors"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-l from-purple-500 via-pink-700 to-orange-500 font-poppins">
      <section className="py-16 px-6 text-center">
        <h2 className="text-5xl font-extrabold mb-12 text-gray-900">Our Family</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {clients.map((client, i) => (
            <div
              key={i}
              className="bg-white bg-opacity-90 p-6 shadow-lg rounded-2xl w-48 transform transition duration-300 hover:shadow-2xl hover:scale-105"
            >
              <p className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-pink-500 to-yellow-400 transition-all duration-300 hover:scale-105 hover:tracking-wide">
                {client}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Clients;
