import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Study from "./components/Study";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Rotta principale — single page con tutte le sezioni */}
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <About />
              <Study />
              <Skills />
              <Projects />
              <Contact />
            </main>
          }
        />

        {/* Rotta principale — single page con tutte le sezioni */}
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
