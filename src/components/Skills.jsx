"use client";

import FilterButton from "@/app/UI/FilterButton";
import { useState } from "react";
import { HiMiniCpuChip } from "react-icons/hi2";
import SkillsList from "./SkillsList";

const skills = [
  {
    name: "react",
    description:
      "Component-driven architecture, reusable UI systems, hooks, and interactive client-side state management.",
    category: "front-end",
    tag: "UI Library",
    usage: "Production Ready",
    project: "Aquea & BookWorm",
  },
  {
    name: "Next.js",
    description:
      "App Router architecture, Server & Client Components, optimized routing, and production-ready web apps.",
    category: "front-end",
    tag: "Full-Stack Framework",
    usage: "App Router & SSR",
    project: "Portfolio",
  },
  {
    name: "JavaScript (ES6+)",
    description:
      "Writing clean, modular asynchronous code, interactive animations, REST API integrations, and real-time client logic.",
    category: "front-end",
    tag: "UI Architecture",
    usage: "Advanced Async & DOM",
    project: "Aquea & BookWorm",
  },
  {
    name: "TailwindCSS & HTML/CSS",
    description:
      "Crafting pixel-accurate responsive layouts, custom neon glow themes, dark-mode design systems, and fluid animations.",
    category: "front-end",
    tag: "Modern Styling",
    usage: "Responsive & Neon UI",
    project: "Portfolio",
  },
  {
    name: "Three.js (3D WebGL)",
    description:
      "Rendering interactive 3D models, custom shaders, lighting, and camera animations directly inside the browser.",
    category: "front-end",
    tag: "3D Graphics",
    usage: "Interactive 3D Scenes",
    project: "Working...",
  },
  {
    name: "Python",
    description:
      "Primary language for Machine Learning pipelines, Deep Learning model training, computer vision, and backend automation.",
    category: "ai",
    tag: "AI & Automation",
    usage: "AI / Data / Scripting",
    project: "Too many, Check out Github",
  },
  {
    name: "Machine Learning & Deep Learning",
    description:
      "Training, fine-tuning, and evaluating neural networks and predictive models with structured dataset preprocessing.",
    category: "ai",
    tag: "ML & DL",
    usage: "Model Training & Evaluation",
    project: "Too many, Check out Github",
  },
  {
    name: "OpenCV (Computer Vision)",
    description:
      "Real-time image processing, object tracking, feature extraction, and live camera stream analysis in Python.",
    category: "ai",
    tag: "Computer Vision",
    usage: "Image & Video & Detect & Track Ai",
    project: "Too many Done(In Github In future)",
  },
];

const Skills = () => {
  const [filter, setFilter] = useState("all");
  const filteredSkills =
    filter === "all"
      ? skills
      : skills.filter((skill) => skill.category === filter);
  return (
    <section id="skills" className="min-h-screen pt-40">
      <div className="text-matrix-green flex items-center justify-start gap-2">
        <HiMiniCpuChip />
        <span className="text-sm tracking-wide">TECHNICAL ARSENAL</span>
      </div>
      <div className="border-cyber-blue/70 mt-2 flex items-center gap-10 border-b pb-6">
        <div className="flex max-w-2xl flex-col items-start gap-1">
          <h2 className="text-4xl font-extrabold text-white">
            Programming Languages, Web & Ai Skills
          </h2>
          <span className="text-sm font-medium text-gray-400/90">
            Hover over any skill card to see how I apply it across modern web
            apps, 3D scenes, and AI / OpenCV systems.
          </span>
        </div>
        <div className="flex items-center justify-end gap-2">
          <FilterButton
            filter="all"
            isActive={filter === "all"}
            onClick={setFilter}
          >
            All Skills
          </FilterButton>
          <FilterButton
            filter="ai"
            isActive={filter === "ai"}
            onClick={setFilter}
          >
            Ai & Computer Vision
          </FilterButton>
          <FilterButton
            filter="front-end"
            isActive={filter === "front-end"}
            onClick={setFilter}
          >
            Front-End & 3D Web
          </FilterButton>
        </div>
      </div>
      <SkillsList skills={filteredSkills} />
    </section>
  );
};

export default Skills;
