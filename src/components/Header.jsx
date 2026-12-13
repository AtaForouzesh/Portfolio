import { FiGithub } from "react-icons/fi";
import NavList from "./NavList";
import { FaSuitcase } from "react-icons/fa";
import Logo from "./Logo";
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-pitch-black/85 border-cyber-blue fixed top-0 left-0 z-50 w-full border-b transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
        <div className="group flex items-center justify-center gap-4">
          <Logo />
          <div className="flex flex-col items-start">
            <h1 className="group-hover:text-matrix-green flex items-center gap-2 font-extrabold text-white transition-all duration-300">
              Ata Forouzesh
              <span className="bg-matrix-green h-2 w-2 rounded-full"></span>
            </h1>
            <span className="text-sm font-medium tracking-normal text-gray-400">
              Web, 3D, AI and Computer Vision
            </span>
          </div>
        </div>
        <div>
          <NavList />
        </div>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="https://github.com/AtaForouzesh"
            target="_blank"
            rel="noopener noreferrer"
            className="border-cyber-blue/70 bg-cyber-blue/15 hover:border-matrix-green hover:text-matrix-green hover:shadow-matrix-green/45 hover:bg-cyber-blue/30 cursor-pointer rounded-xl border p-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_0px_16px_1px]"
          >
            <FiGithub />
          </Link>
          <Link
            href="#contact"
            className="bg-matrix-green text-pitch-black hover:shadow-matrix-green flex cursor-pointer items-center justify-center gap-3 rounded-xl px-4 py-2 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_0px_16px_0px]"
          >
            <FaSuitcase />
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
