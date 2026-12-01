import HomeHero from "./components/HomeHero";
import AboutPage from "./components/About";
import ProjectsPage from "./components/Projects";
import Highlights from "./components/Highlights";
import ContactPage from "./components/Contact";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main>
      <HomeHero />
      <AboutPage />
      <ProjectsPage />
      <Highlights />
      <ContactPage />
      <Footer />
    </main>
  );
}
