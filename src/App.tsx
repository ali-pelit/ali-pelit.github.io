import { MotionConfig } from 'framer-motion';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg-primary text-text-primary">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <Projects />
          <ExperienceEducation />
          <Skills />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
