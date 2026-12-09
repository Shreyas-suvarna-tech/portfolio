import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import { About, Skills, Projects, Education, Achievements } from "./components/Sections.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-violet-600 focus:px-3 focus:py-2">Skip to content</a>
      <Navbar />
      <main><Hero /><About /><Skills /><Projects /><Education /><Achievements /><Contact /></main>
      <Footer />
    </>
  );
}
