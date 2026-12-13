import SkillsListItem from "./SkillsListItem";

const SkillsList = ({ skills }) => {
  return (
    <div className="mt-8 grid grid-cols-3 gap-x-6 gap-y-5">
      {skills.map((skill) => (
        <SkillsListItem skill={skill} key={skill.name} />
      ))}
    </div>
  );
};

export default SkillsList;
