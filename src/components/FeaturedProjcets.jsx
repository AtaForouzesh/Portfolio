"use client";

import ButtonLink from "@/app/UI/ButtonLink";
import FilterButton from "@/app/UI/FilterButton";
import LanguagesField from "@/app/UI/LanguagesField";
import { useState } from "react";
import { FaLink, FaRegCircleCheck } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { GiPolarStar } from "react-icons/gi";
import { IoStarSharp } from "react-icons/io5";
import { PiMedalLight } from "react-icons/pi";
import { IoMdCheckmark } from "react-icons/io";
import ProjectCard from "@/app/UI/ProjectCard";
import { LuBookOpen, LuBrain } from "react-icons/lu";

const FeaturedProjects = () => {
  const [filter, setFilter] = useState("project-vision");

  const features = {
    bookWorm: [
      "Smart search, filtering & curated reading lists",
      "Clean card layouts with instant detail previews",
      "Responsive modern UI built with React & TailwindCSS",
    ],
    ai: [
      "Neural network training, evaluation & hyperparameter tuning",
      "Real-time OpenCV image processing, contour & object detection",
      "High-efficiency Python & C++ algorithmic implementations",
    ],
  };

  const skills = {
    bookWorm: ["react", "HTML/CSS", "compound patterns", "styled components"],
    ai: ["python", "open cv"],
  };

  return (
    <section id="featuredprojects" className="min-h-screen pt-40">
      <div className="border-cyber-blue border-b pb-6">
        <div className="text-cyber-yellow flex items-center justify-start gap-2 pb-2">
          <PiMedalLight />
          <span className="uppercase">Proudest Creations</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white capitalize">
          Featured Projects Spotlight
        </h2>
        <div className="flex items-center justify-between">
          <p className="max-w-2xl text-sm font-medium text-gray-400/90">
            A closer look at my favorite flagship project{" "}
            <span className="text-cyber-yellow text-sm font-bold">Aquea</span>,
            my latest release{" "}
            <span className="text-matrix-green text-sm font-bold">
              Bookworm
            </span>
            , and my{" "}
            <span className="text-sm font-bold text-white">
              AI Training & OpenCV Vision Suite
            </span>
            .
          </p>
          <ButtonLink
            href="https://github.com/AtaForouzesh"
            target="_blank"
            variant="secondary"
            rel="noopener noreferrer"
          >
            <FiGithub />
            view all on Github
          </ButtonLink>
        </div>
      </div>
      <div className="border-matrix-green hover:shadow-matrix-green/50 group from-cyber-blue/30 via-pitch-black to-cyber-blue/25 mt-8 flex flex-col rounded-3xl border bg-linear-135 from-0% via-50% to-100% p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_0px_20px_2px]">
        <div className="flex items-center gap-4">
          <div className="text-pitch-black bg-cyber-yellow flex items-center gap-2 rounded-2xl px-4 py-1 text-sm">
            <IoStarSharp />
            <span className="font-medium">
              Flagship Project — Personal Favorite
            </span>
          </div>
          <span className="text-matrix-green border-matrix-green bg-matrix-green/10 rounded-2xl border px-4 py-1 text-sm font-medium">
            Crafted by: Ata Forouzesh
          </span>
        </div>
        <div className="mt-6 flex items-center gap-8">
          <div className="flex max-w-[50%] flex-col items-start">
            <h3 className="group-hover:text-matrix-green text-4xl font-extrabold text-white transition-all duration-200">
              Aquea
            </h3>
            <p className="text-matrix-green mt-2 mb-6 text-lg font-medium">
              Modern Interactive Web Experience & Modular Frontend Architecture
            </p>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <FilterButton
                onClick={setFilter}
                filter="project-vision"
                isActive={filter === "project-vision"}
              >
                Project Vision
              </FilterButton>
              <FilterButton
                onClick={setFilter}
                filter="key-features"
                isActive={filter === "key-features"}
              >
                Key Features
              </FilterButton>
              <FilterButton
                onClick={setFilter}
                filter="architecture-stack"
                isActive={filter === "architecture-stack"}
              >
                Architecture & Stack
              </FilterButton>
            </div>
            <div className="border-cyber-blue/70 bg-pitch-black group-hover:border-matrix-green w-full max-w-full space-y-4 rounded-2xl border p-5 transition-all duration-300">
              {filter === "project-vision" && (
                <div className="space-y-4">
                  <p className="text-sm font-medium text-gray-400">
                    Aquea is my signature flagship project—designed from the
                    ground up to combine fluid user interactions, clean visual
                    hierarchy, and fast performance. It represents my approach
                    to modern web engineering: responsive layouts,
                    well-structured React components, and thoughtful attention
                    to every UI detail.
                  </p>
                  <p className="text-xs font-medium text-gray-400/80">
                    Built with scalability and user experience at its core,
                    Aquea showcases how I turn a creative concept into a
                    polished,production-grade web product that both users and
                    fellow programmers appreciate.
                  </p>
                </div>
              )}
              {filter === "key-features" && (
                <div className="flex flex-col items-start gap-4">
                  <div className="flex items-start gap-2">
                    <FaRegCircleCheck className="text-matrix-green mt-1 size-4 shrink-0" />
                    <p className="text-sm leading-relaxed font-medium text-gray-300/80">
                      <span className="font-bold text-white">
                        Fluid Interactive UI:{" "}
                      </span>
                      Smooth state transitions, responsive cards, and intuitive
                      navigation flows across desktop and mobile.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaRegCircleCheck className="text-matrix-green mt-1 size-4 shrink-0" />
                    <p className="text-sm leading-relaxed font-medium text-gray-300/80">
                      <span className="font-bold text-white">
                        Fluid Interactive UI:{" "}
                      </span>
                      Smooth state transitions, responsive cards, and intuitive
                      navigation flows across desktop and mobile.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaRegCircleCheck className="text-matrix-green mt-1 size-4 shrink-0" />
                    <p className="text-sm leading-relaxed font-medium text-gray-300/80">
                      <span className="font-bold text-white">
                        Fluid Interactive UI:{" "}
                      </span>
                      Smooth state transitions, responsive cards, and intuitive
                      navigation flows across desktop and mobile.
                    </p>
                  </div>
                </div>
              )}
              {filter === "architecture-stack" && (
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-cyber-yellow rounded-md bg-[#0f629266] px-2 py-1 text-sm font-medium">
                      01
                    </span>
                    <p className="text-sm font-medium text-gray-300/90">
                      Component-Driven Frontend Architecture (React / Next.js)
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyber-yellow rounded-md bg-[#0f629266] px-2 py-1 text-sm font-medium">
                      02
                    </span>
                    <p className="text-sm font-medium text-gray-300/90">
                      Custom Responsive Styling System with TailwindCSS & Modern
                      CSS
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyber-yellow rounded-md bg-[#0f629266] px-2 py-1 text-sm font-medium">
                      03
                    </span>
                    <p className="text-sm font-medium text-gray-300/90">
                      Component-Driven Frontend Architecture (React / Next.js)
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-1.5">
              <LanguagesField>React</LanguagesField>
              <LanguagesField>HTML/CSS</LanguagesField>
              <LanguagesField>Styled Components</LanguagesField>
              <LanguagesField>Compound Patterns</LanguagesField>
            </div>
          </div>
          <div className="border-cyber-blue/70 group-hover:border-matrix-green flex w-full max-w-[50%] flex-col overflow-hidden rounded-2xl border transition-all duration-300">
            <div className="bg-cyber-blue/20 border-cyber-blue flex items-center justify-between border-b px-4 py-2">
              <div className="flex items-center gap-1">
                <span className="bg-matrix-green h-3 w-3 rounded-full"></span>
                <span className="bg-cyber-yellow h-3 w-3 rounded-full"></span>
                <span className="bg-cyber-blue h-3 w-3 rounded-full"></span>
              </div>
              <span className="text-matrix-green text-sm font-medium">
                aquea.app
              </span>
              <span className="text-cyber-yellow">
                <GiPolarStar className="size-6" />
              </span>
            </div>
            <div className="flex flex-col gap-4 p-6">
              <div className="border-matrix-green from-cyber-blue/30 to-cyber-blue/5 flex w-full items-center justify-between rounded-2xl border bg-linear-90 from-0% to-100% px-4 py-6">
                <div className="flex flex-col gap-2">
                  <span className="text-cyber-yellow text-xs font-normal uppercase">
                    Aquea Core Engine
                  </span>
                  <h3 className="text-xl font-extrabold text-white capitalize">
                    Fluid Interactive Workspace
                  </h3>
                </div>
                <div className="text-pitch-black bg-matrix-green rounded-sm px-2 py-1 text-xs font-bold tracking-wider uppercase">
                  active
                </div>
              </div>
              <div className="flex w-full items-stretch gap-4">
                <div className="border-cyber-blue/70 bg-cyber-blue/10 flex flex-1 flex-col gap-2 rounded-xl border p-4">
                  <span className="text-xs font-medium text-nowrap text-gray-400/80 capitalize">
                    Seperate Components
                  </span>
                  <span className="text-matrix-green text-lg font-bold text-nowrap capitalize">
                    100% seperated
                  </span>
                </div>
                <div className="border-cyber-blue/70 bg-cyber-blue/10 flex flex-1 flex-col gap-2 rounded-xl border p-4">
                  <span className="text-xs font-medium text-nowrap text-gray-400/80 capitalize">
                    architecture
                  </span>
                  <span className="text-cyber-yellow text-lg font-bold text-nowrap capitalize">
                    modular
                  </span>
                </div>
              </div>
              <div className="border-cyber-blue/70 bg-pitch-black flex w-full flex-col gap-2 rounded-xl border p-4">
                <div className="text-matrix-green flex w-full items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <IoMdCheckmark className="size-4" />
                    <span className="text-sm font-medium capitalize">
                      Aquea UI Components
                    </span>
                  </div>

                  <span className="text-sm font-medium capitalize">ready</span>
                </div>
                <div className="text-cyber-yellow flex w-full items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <IoMdCheckmark className="size-4" />
                    <span className="text-sm font-medium capitalize">
                      Interactive State Flow
                    </span>
                  </div>
                  <span className="text-sm font-medium capitalize">
                    optimized
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-start">
          <ButtonLink
            variant="primary"
            href="https://aquea.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="text-pitch-black text-xl font-extrabold">
              <FaLink />
            </span>
            Aquea web Link
          </ButtonLink>
        </div>
      </div>
      <div className="flex items-stretch gap-8 pt-10">
        <ProjectCard
          theme="green"
          type="book library"
          category="modern web application"
          logo={<LuBookOpen className="text-matrix-green size-6" />}
          title="bookworm"
          description="my newest project built for seamless book discovery, reading collection management, and smart categorization. Designed with a clean, distraction-free interface and fast interactive search."
          features={features.bookWorm}
          skills={skills.bookWorm}
        />
        <ProjectCard
          theme="yellow"
          type="ai / open cv / python"
          category="artificial intelligence & computer vision"
          logo={<LuBrain className="text-cyber-yellow size-6" />}
          title="open cv vision"
          description="a collection of Machine Learning, Deep Learning model training pipelines, and real-time OpenCV computer vision implementations written in Python and C++."
          features={features.ai}
          skills={skills.ai}
        />
      </div>
    </section>
  );
};

export default FeaturedProjects;
