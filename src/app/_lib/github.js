const AI_KEYWORDS = [
  "ai",
  "machine-learning",
  "deep-learning",
  "opencv",
  "cv",
  "computer-vision",
  "ml",
  "neural-network",
  "pytorch",
  "tensorflow",
];

const WEB_KEYWORDS = [
  "web",
  "frontend",
  "fullstack",
  "react",
  "nextjs",
  "tailwindcss",
  "threejs",
  "javascript",
  "typescript",
];

const getCategory = (repo) => {
  const topics = (repo.topics || []).map((t) => t.toLowerCase());
  const lang = (repo.language || "").toLowerCase();

  if (topics.some((t) => AI_KEYWORDS.includes(t))) {
    return "ai";
  }
  if (topics.some((t) => WEB_KEYWORDS.includes(t))) {
    return "web";
  }

  if (["python", "jupyter notebook", "c++"].includes(lang)) {
    return "ai";
  }
  if (
    [
      "javascript",
      "react",
      "html",
      "css",
      "next.js",
      "typescript",
      "tailwindcss",
    ].includes(lang)
  ) {
    return "web";
  }
  return "other";
};

export const getGithubRepos = async () => {
  const headers = {
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN && {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    }),
  };
  const res = await fetch(
    "https://api.github.com/users/AtaForouzesh/repos?sort=updated&per_page=100",
    {
      headers,
      next: { revalidate: 86400 },
    },
  );
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }
  const repos = await res.json();
  //   console.log(repos);
  return repos
    .filter((repo) => repo.name !== "AtaForouzesh")
    .map((repo) => ({
      id: repo.id,
      title: repo.name,
      description: repo.description || "No description added yet.",
      category: getCategory(repo),
      skills:
        repo?.topics.length > 0 ? repo.topics : [repo.language].filter(Boolean),
      stars: repo.stargazers_count,
      repoUrl: repo.html_url,
      liveUrl: repo.homepage,
    }));
};
