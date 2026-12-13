import AboutMe from "@/components/AboutMe";
import AllProjects from "@/components/AllProjects";
import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjcets";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <AboutMe />
      <Skills />
      <FeaturedProjects />
      <AllProjects />
      <Contact />
    </div>
  );
}
