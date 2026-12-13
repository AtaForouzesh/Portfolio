import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";
import ButtonLink from "./ButtonLink";
import LanguagesField from "./LanguagesField";

const ProjectCard = ({ theme = "green", type, category, logo, title, description, features, skills }) => {
  const isGreen = theme === "green";
  return (
    <div className={`border-cyber-blue/70 group bg-cyber-blue/10 flex flex-1 flex-col border p-8 transition-all duration-300 hover:-translate-y-1 ${isGreen ? "hover:border-matrix-green hover:shadow-matrix-green/50 hover:shadow-[0px_0px_24px_0px]" : "hover:border-cyber-yellow hover:shadow-cyber-yellow/50 hover:shadow-[0px_0px_24px_0px]"} rounded-2xl`}>
      <div className="flex items-center justify-between pb-6">
        <div className={`text-pitch-black rounded-3xl text-sm capitalize ${isGreen ? "bg-matrix-green" : "bg-cyber-yellow"} px-4 py-1 font-medium`}>{type}</div>
        <div className="text-sm font-medium text-gray-400/80 capitalize">{category}</div>
      </div>
      <div className="flex items-center gap-2 pb-6">
        <div className="border-cyber-blue/70 bg-pitch-black group-hover:border-matrix-green rounded-xl border p-4 transition-all duration-300">{logo}</div>
        <h3 className={`text-4xl font-extrabold text-white ${isGreen ? "group-hover:text-matrix-green" : "group-hover:text-cyber-yellow"} capitalize transition-all duration-200`}>{title}</h3>
      </div>
      <p className="pb-6 text-sm font-medium text-gray-400 first-letter:uppercase">{description}</p>
      <div className="border-cyber-blue border-b pb-10">
        <div className="border-cyber-blue/70 bg-pitch-black flex flex-col gap-2 rounded-xl border p-4">
          {features?.map((feature) => (
            <div className="flex items-center justify-start gap-2" key={feature}>
              <span className={`h-1.5 w-1.5 rounded-full ${isGreen ? "bg-matrix-green" : "bg-cyber-yellow"}`}></span>
              <p className="text-xs text-gray-300/90 first-letter:uppercase">{feature}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between pt-6">
        <div className="flex items-center gap-1 pb-4">
          {skills?.map((skill) => (
            <LanguagesField key={skill}>{skill}</LanguagesField>
          ))}
        </div>
        <ButtonLink href="https://github.com/AtaForouzesh?tab=repositories" variant={isGreen ? "primary" : "secondary"} rel="noopener noreferrer" target="_blank" size="small">
          Explore My Repos
          <HiMiniArrowTopRightOnSquare className="size-5" />
        </ButtonLink>
      </div>
    </div>
  );
};

export default ProjectCard;
