import NavLink from "./NavLink";

const NavList = () => {
  return (
    <nav className="border-cyber-blue/70 flex list-none items-center justify-center gap-1.5 rounded-2xl border bg-inherit p-1">
      <NavLink href="#aboutme">About Me</NavLink>
      <NavLink href="#skills">Skills</NavLink>
      <NavLink href="#featuredprojects">Featured Projects</NavLink>
      <NavLink href="#allprojects">All Projects</NavLink>
      <NavLink href="#contact">Contact & Hire</NavLink>
    </nav>
  );
};

export default NavList;
