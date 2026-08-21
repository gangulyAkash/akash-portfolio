import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import EngineeringBackground from "./components/EngineeringBackground";

function App() {
  return (
    <div className="relative min-h-screen bg-[#08090a] overflow-x-hidden">

      {/* =====================================================
          CIVIL ENGINEERING / CAD BACKGROUND
      ===================================================== */}
      <EngineeringBackground />

      {/* =====================================================
          ENGINEERING LABELS
      ===================================================== */}
      <div className="engineering-labels" aria-hidden="true">

        <span className="dimension dimension-1">
          4500 mm
        </span>

        <span className="dimension dimension-2">
          3000 mm
        </span>

        <span className="dimension dimension-3">
          6000 mm
        </span>

        <span className="drawing-label label-1">
          PLAN
        </span>

        <span className="drawing-label label-2">
          RCC
        </span>

        <span className="drawing-label label-3">
          BIM / STRUCTURAL
        </span>

        <span className="drawing-label label-4">
          DETAIL A
        </span>

        <span className="drawing-label label-5">
          SECTION A-A
        </span>

      </div>

      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <Navbar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}
      <main className="relative z-10">

        <Hero />

        <About />

        <Skills />

        <Experience />

        <Projects />

        <Contact />

      </main>
      {/* FOOTER */}
      <Footer />


    </div>
  );
}

export default App;