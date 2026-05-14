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
      <Navbar></Navbar>
      <main>
        <Hero />
        <About />
        <Study />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
