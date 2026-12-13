import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="#aboutme"
      className="border-matrix-green text-matrix-green bg-cyber-blue/30 group-hover:bg-matrix-green group-hover:text-pitch-black group-hover:shadow-matrix-green/50 flex h-10 w-10 items-center justify-center rounded-xl border p-2.5 text-sm font-bold transition-all duration-300 group-hover:shadow-[0px_0px_20px_1px]"
    >
      AF
    </Link>
  );
};

export default Logo;
