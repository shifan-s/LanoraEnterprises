
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css'
import Home from "./Pages/Home";
import About from "./Pages/About";
import Facilities from "./Pages/Facilities";
import Services from "./Pages/Service";
import Clients from "./Pages/Clients";
import Contact from "./Pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
 
      <div className="flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar/>
     

        {/* Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/services" element={<Services />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
  
  );
}

export default App;
