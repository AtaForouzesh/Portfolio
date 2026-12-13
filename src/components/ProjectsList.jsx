import ProjectListItem from "./ProjectListItem";

const ProjectList = ({ repos }) => {
  return (
    <div className="grid grid-cols-3 gap-x-6 gap-y-6">
      {repos.map((repo) => (
        <ProjectListItem repo={repo} key={repo.id} />
      ))}
    </div>
  );
};

export default ProjectList;
