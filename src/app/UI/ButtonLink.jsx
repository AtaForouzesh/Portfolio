import Link from "next/link";

const ButtonLink = ({
  children,
  variant,
  href,
  className,
  target,
  rel,
  size,
}) => {
  const isSmall = size === "small";
  const baseStyle = `flex items-center justify-center ${isSmall ? "px-4 py-2 text-sm" : "px-6 py-3"} gap-2 transition-all hover:-translate-y-1 duration-300 rounded-xl cursor-pointer disabled:cursor-not-allowed font-bold disabled:opacity-50 capitalize`;
  const variants = {
    primary:
      "bg-matrix-green text-pitch-black hover:shadow-matrix-green hover:shadow-[0px_0px_16px_0px]",
    secondary:
      "border-cyber-yellow bg-cyber-blue/15 text-cyber-yellow hover:shadow-cyber-yellow/55 border hover:shadow-[0px_0px_20px_1px,inset_0px_0px_3px_0px] hover:bg-cyber-yellow/10",
  };

  return (
    <Link
      href={href}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      target={target}
      rel={rel}
    >
      {children}
    </Link>
  );
};

export default ButtonLink;
