import { useTheme } from './hooks/useTheme';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CVSection from './components/CVSection';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Certificates from './components/Certificates';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme}>
      <LoadingScreen />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <CVSection />   {/* CV section right after Hero */}
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
