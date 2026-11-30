import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { Navigation } from "./components/common/Navigation";
import { Favicon } from "./components/common/Favicon";
import { ScrollProgress } from "./components/common/ScrollProgress";
import { Hero } from "./components/sections/Hero";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { Contact } from "./components/sections/Contact";
import { useSectionTitle } from "./hooks/useSectionTitle";

const SECTION_TITLES = [
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills & Education" },
  { id: "contact", title: "Contact" },
];

const App = () => {
  useSectionTitle(SECTION_TITLES);

  return (
    <>
      <Favicon />
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <SpeedInsights />
      <Analytics />
    </>
  );
};

export default App;
