import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { Experience, Skills, Contact } from "@/components/InfoSections";
import { getProjects } from "@/lib/notion";
import AboutMe from "@/components/AboutMe";

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      <Hero />
      <AboutMe />
      <div id="journey">
        <Experience />
      </div>
      <div id="portfolio">
        <Projects projects={projects} />
        <Skills />
      </div>
      <Contact />
    </main>
  );
}