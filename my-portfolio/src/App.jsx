import { NavbarDemo } from "./components/NavbarDemo";
import Home from "./components/Home";
import About from "./components/About";
import Banner from "./components/Banner";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Project from "./components/Project";
import Coding from "./components/Coding";

function App() {
  return (
    <div className="min-h-screen bg-[#05070d] text-white overflow-x-hidden">

      <NavbarDemo />

      <Home />

      <Banner />

      <About />

      <Gallery />

      <Experience />

      <Project />

      <Coding />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;