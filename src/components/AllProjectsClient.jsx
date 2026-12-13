"use client";

import FilterButton from "@/app/UI/FilterButton";
import Link from "next/link";
import { useState, useTransition } from "react";
import { FaFolderTree } from "react-icons/fa6";
import { LuRefreshCw } from "react-icons/lu";
import { IoMdSearch } from "react-icons/io";
import ProjectList from "./ProjectsList";
import { RefreshGithubRepos } from "@/app/_lib/actions";

const AllProjectsClient = ({ repos }) => {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const search = query.trim().toLowerCase();

  const filteredRepos = repos.filter((repo) => {
    const matchesCategory = filter === "all" || repo.category === filter;

    const matchesSearch =
      search === "" ||
      repo.title.toLowerCase().includes(search) ||
      repo.description.toLowerCase().includes(search) ||
      repo.skills.some((skill) => skill.toLowerCase().includes(search));

    return matchesCategory && matchesSearch;
  });

  const handleRefresh = () => {
    if (isPending) {
      return;
    }
    startTransition(async () => {
      await RefreshGithubRepos();
    });
  };

  return (
    <section id="allprojects" className="min-h-screen pt-40">
      <div className="flex items-center justify-start gap-2">
        <FaFolderTree className="text-matrix-green" />
        <h3 className="text-matrix-green text-sm font-normal uppercase">
          Open Source & Code Repositories
        </h3>
      </div>
      <div className="border-cyber-blue flex items-center justify-between border-b pb-6">
        <div className="flex flex-col items-start gap-2">
          <h2 className="text-4xl font-extrabold text-white capitalize">
            github repositories
          </h2>
          <p className="text-sm font-medium text-gray-400/90">
            Hover over any repository card to inspect my work. Connected
            directly to{" "}
            <Link
              className="text-matrix-green decoration-matrix-green hover:text-cyber-yellow hover:decoration-cyber-yellow underline"
              href="https://github.com/AtaForouzesh"
              target="_blank"
              rel="noopener noreferrer"
            >
              My Github
            </Link>
            .
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="border-cyber-blue/70 bg-cyber-blue/15 flex items-center gap-2.5 rounded-xl border px-4 py-2">
            <span className="bg-matrix-green h-2 w-2 animate-pulse rounded-full duration-300"></span>
            <p className="text-sm font-medium text-gray-300/90">
              Live Synced with @AtaForouzesh
            </p>
            <p className="bg-pitch-black text-cyber-yellow flex-1 rounded-sm px-2 capitalize">
              {/* {repos.length} */}
              public repos
            </p>
          </div>
          <FilterButton
            onClick={handleRefresh}
            className={`flex items-center gap-2 ${isPending ? "pointer-events-none opacity-60" : ""}`}
          >
            <LuRefreshCw
              className={`size-4 ${isPending ? "animate-spin" : ""}`}
            />
            {isPending ? "Syncing..." : "Refresh Github"}
          </FilterButton>
        </div>
      </div>
      <div className="flex items-center justify-between pt-8 pb-8">
        <div className="flex items-center justify-start gap-2">
          <FilterButton
            filter="all"
            isActive={filter === "all"}
            onClick={setFilter}
          >
            All
          </FilterButton>
          <FilterButton
            filter="web"
            isActive={filter === "web"}
            onClick={setFilter}
          >
            Web
          </FilterButton>
          <FilterButton
            filter="ai"
            isActive={filter === "ai"}
            onClick={setFilter}
          >
            Ai
          </FilterButton>
        </div>
        <div className="border-cyber-blue/70 focus-within:border-matrix-green flex w-full max-w-xs items-center rounded-xl border px-3 py-1.5 transition-colors duration-200">
          <IoMdSearch className="text-matrix-green size-6" />
          <input
            className="text-matrix-green w-full px-2 py-1 text-sm font-normal outline-none placeholder:text-gray-400/80 placeholder:capitalize"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
            }}
            placeholder="Search My Repos..."
          />
        </div>
      </div>
      <ProjectList repos={filteredRepos} />
    </section>
  );
};

export default AllProjectsClient;
