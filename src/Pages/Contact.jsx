import { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_1z8cn7e",
        "template_o7cqasf",
        form,
        "qi_Ycbi_dMFnvoHJp"
      )
      .then(() => {
        setSubmitted(true);
      })
      .catch((error) => {
        console.error("Email send error:", error);
        alert("Failed to send message. Please try again.");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-l from-white to-gray-400 font-poppins flex items-center justify-center">
      <section className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-lg text-center">
        <h2 className="text-4xl font-extrabold mb-8 text-gray-900">Contact Us</h2>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            />
            <textarea
              name="message"
              placeholder="Message"
              required
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-xl h-32 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-red-500 to-green-500 hover:scale-105 transform transition"
            >
              Send Message
            </button>
          </form>
        ) : (
          <p className="text-green-700 font-semibold mt-4 text-lg">
            Thank you, {form.name}! Your message has been sent successfully!!.
          </p>
        )}
      </section>
    </div>
  );
};

export default Contact;
