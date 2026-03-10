import "./App.css";
import Navbar from "./components/navbar";
import AboutSection from "./sections/about";
import ContactSection from "./sections/contact";
import HeroSection from "./sections/hero";
import ProjectSection from "./sections/project";

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-dvh bg-cover bg-center">
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <ContactSection />
      </main>
    </>
  );
}

export default App;
