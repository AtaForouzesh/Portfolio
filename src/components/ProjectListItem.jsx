import ButtonLink from "@/app/UI/ButtonLink";
import LanguagesField from "@/app/UI/LanguagesField";
import { FaFolderTree, FaRegStar } from "react-icons/fa6";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";

const ProjectListItem = ({ repo }) => {
  const isFrontEnd = repo.category === "web";

  return (
    <div
      className={`border-cyber-blue/70 group bg-cyber-blue/15 flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${isFrontEnd ? "hover:border-matrix-green hover:shadow-matrix-green/40 hover:shadow-[0px_0px_36px_0px]" : "hover:border-cyber-yellow hover:shadow-cyber-yellow/40 hover:shadow-[0px_0px_36px_0px]"} transition-all duration-300`}
    >
      <div className="flex items-center gap-4">
        <FaFolderTree className="text-matrix-green mt-1 size-4 shrink-0" />
        <h3
          className={`${isFrontEnd ? "group-hover:text-matrix-green" : "group-hover:text-cyber-yellow"} text-xl font-bold text-white transition-all duration-200`}
        >
          {repo.title}
        </h3>
      </div>
      <p className="mt-4 text-sm font-medium text-gray-300/80">
        {repo.description}
      </p>
      <div className="mt-4 mb-6 flex flex-wrap items-center gap-2">
        {repo.skills.map((skill) => (
          <LanguagesField key={skill}>{skill}</LanguagesField>
        ))}
      </div>
      <div className="border-cyber-blue mt-auto flex items-center justify-between border-t pt-6">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${isFrontEnd ? "bg-matrix-green" : "bg-cyber-yellow"}`}
          ></span>
          <span className="text-lg font-medium text-gray-200 capitalize">
            {repo.category}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FaRegStar className="text-cyber-yellow size-5" />
            {repo.stars}
          </div>
          <ButtonLink
            href={repo.repoUrl}
            rel="noopener noreferrer"
            size="small"
            variant="primary"
            target="_blank"
          >
            explore repo
            <HiMiniArrowTopRightOnSquare className="size-5" />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
};

export default ProjectListItem;
