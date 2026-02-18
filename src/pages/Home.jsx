import { AboutSection } from "../components/AboutSection";
import { HeroSection } from "../components/HeroSection";
import { Navbar } from "../components/NavBar";
import { StarBackGround } from "../components/StarBackGround";
import { ThemeToggle } from "../components/ThemeToggle";
import SkillSection from "../components/SkillSection";
import ProjectSection from "../components/ProjectSection";
import { ContactSection } from "../components/ContactSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div
      style={{
        backgroundColor: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        transition: "background-color 0.3s ease, color 0.3s ease"
      }}
      className="min-h-screen overflow-x-hidden relative"
    >
      <ThemeToggle />
      <StarBackGround />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillSection />
      <ProjectSection />
      <ContactSection />
      <Footer />
    </div>
  );
};


export default Home;
