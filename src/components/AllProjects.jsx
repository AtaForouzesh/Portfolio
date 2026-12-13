import { getGithubRepos } from "@/app/_lib/github";
import AllProjectsClient from "./AllProjectsClient";

const AllProjects = async () => {
  const repos = await getGithubRepos();
  return <AllProjectsClient repos={repos} />;
};

export default AllProjects;
