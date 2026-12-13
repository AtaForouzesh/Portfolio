import Link from "next/link";

const NavLink = ({ children, href }) => {
  return (
    <Link
      href={href}
      className="active:bg-matrix-green active:text-pitch-black hover:bg-cyber-blue/30 hover:text-cyber-yellow cursor-pointer rounded-lg px-4 py-2 font-medium tracking-tight transition-all duration-300"
    >
      {children}
    </Link>
  );
};

export default NavLink;
