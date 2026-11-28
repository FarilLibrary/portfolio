import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Journey from "@/components/Journey";
import Portfolio from "@/components/Portfolio";
import { Contact } from "@/components/InfoSections";
import { getProjects } from "@/lib/notion";

export default async function Home() {
  const projects = await getProjects();

  return (
    <main>
      <Hero />
      <AboutMe />
      <Journey />
      <Portfolio projects={projects} />
      <Contact />
    </main>
  );
}