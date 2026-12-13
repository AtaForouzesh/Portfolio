const SkillsListItem = ({ skill }) => {
  const isFrontEnd = skill.category === "front-end";
  return (
    <div
      className={`group border-cyber-blue/70 bg-cyber-blue/15 flex flex-col gap-1 rounded-2xl border p-6 hover:-translate-y-1 ${isFrontEnd ? "hover:border-matrix-green hover:shadow-matrix-green/40 hover:shadow-[0px_0px_36px_0px]" : "hover:border-cyber-yellow hover:shadow-cyber-yellow/40 hover:shadow-[0px_0px_36px_0px]"} transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-300 capitalize">
          {skill.category}
        </span>
        <span
          className={`rounded-3xl border px-3 py-1 text-sm font-normal tracking-wide capitalize ${isFrontEnd ? "text-matrix-green border-matrix-green" : "text-cyber-yellow border-cyber-yellow"}`}
        >
          {skill.tag}
        </span>
      </div>
      <div className="border-cyber-blue/70 flex-1 space-y-3 border-b pb-2">
        <h3
          className={`text-xl font-extrabold text-white capitalize ${isFrontEnd ? "group-hover:text-matrix-green" : "group-hover:text-cyber-yellow"} transition-all duration-200`}
        >
          {skill.name}
        </h3>
        <p className="text-sm font-medium text-gray-300">{skill.description}</p>
      </div>
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center justify-center gap-2">
          <span className="bg-matrix-green h-1.5 w-1.5 shrink-0 rounded-full"></span>
          <span className="text-matrix-green text-sm font-medium">
            {skill.usage}
          </span>
        </div>
        <span className="border-cyber-blue/70 bg-pitch-black text-cyber-yellow rounded-md border px-2 py-1 text-xs font-medium">
          {skill.project}
        </span>
      </div>
    </div>
  );
};

export default SkillsListItem;
