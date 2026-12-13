import ButtonLink from "@/app/UI/ButtonLink";
import Image from "next/image";
import myImage from "../../public/me.jpg";
import { FiGithub } from "react-icons/fi";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";

const AboutMe = () => {
  return (
    <section id="aboutme" className="flex min-h-screen items-center gap-20">
      <div className="flex flex-col gap-4">
        <div className="border-matrix-green text-matrix-green bg-cyber-blue/20 flex w-fit items-center justify-center gap-2 rounded-3xl border px-4 py-2 font-medium tracking-normal">
          <span className="bg-matrix-green h-2 w-2 animate-pulse rounded-full duration-300"></span>
          Available for Freelance Projects & Developer Collaborations
        </div>
        <div className="text-5xl font-extrabold text-white">
          Hi, I&apos;m <span className="text-matrix-green decoration-cyber-blue animate-pulse underline underline-offset-8 duration-1000">Ata Forouzesh</span>
        </div>
        <div className="text-cyber-yellow text-2xl font-bold">Full Stack Web Developer(Next.js, React, Three) and AI / computer vision engineer</div>
        <div className="my-2 text-lg leading-relaxed text-gray-300">
          I am a multidisciplinary software developer passionate about <span className="text-cyber-yellow text-xl font-bold">uniting modern web development (React, Next.js, TailwindCSS, Three.js)</span> with <span className="text-matrix-green text-xl font-bold">Artificial Intelligence, Deep Learning, and OpenCV computer vision (Python). </span>
          From crafting my flagship web experience <span className="text-cyber-yellow text-xl font-bold">Aquea</span> and my latest release <span className="text-cyber-yellow text-xl font-bold">Bookworm</span> to training <span className="text-matrix-green text-xl font-bold">neural networks</span>, I love turning ambitious ideas into clean, high-performance applications.
        </div>
        <div className="flex w-full items-stretch gap-4">
          <div className="border-cyber-blue/70 bg-cyber-blue/15 hover:border-matrix-green flex flex-1 flex-col justify-start rounded-xl border p-5 transition-all duration-300">
            <h3 className="text-matrix-green mb-2 text-lg font-semibold">For Freelance Clients</h3>
            <span className="text-sm text-gray-300">End-to-end delivery from sleek React/Next.js interfaces and 3D visuals to smart Python/AI automation—delivered with clear communication.</span>
          </div>
          <div className="border-cyber-blue/70 bg-cyber-blue/15 hover:border-cyber-yellow flex flex-1 flex-col justify-start rounded-xl border p-5 transition-all duration-300">
            <h3 className="text-cyber-yellow mb-2 text-lg font-semibold">For Programmers</h3>
            <span className="text-sm text-gray-300">Modular codebases, strong Python fundamentals, OpenCV vision pipelines, and active open-source repositories on GitHub.</span>
          </div>
        </div>
        <div className="flex w-full items-center gap-4">
          <ButtonLink href="#featuredprojects" variant="primary">
            Explore My Featured Projects (Aquea, etc)
            <HiMiniArrowTopRightOnSquare className="size-5" />
          </ButtonLink>
          <ButtonLink href="https://github.com/AtaForouzesh" variant="secondary" target="_blank" rel="noopener noreferrer">
            <FiGithub />
            Github @AtaForouzesh
          </ButtonLink>
        </div>
      </div>
      <div className="relative ml-2 h-100 w-400 overflow-hidden rounded-xl p-2">
        <Image src={myImage} alt="Ata Forouzesh" fill className="object-cover" priority />
      </div>
    </section>
  );
};

export default AboutMe;
