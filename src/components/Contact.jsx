import ButtonLink from "@/app/UI/ButtonLink";
import { BiLogoGmail } from "react-icons/bi";
import { FiGithub } from "react-icons/fi";
import { HiMiniArrowTopRightOnSquare } from "react-icons/hi2";
import { LuUserCheck } from "react-icons/lu";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen pt-40">
      <div className="border-cyber-blue/70 from-cyber-blue/30 via-pitch-black to-cyber-blue/30 hover:border-matrix-green flex flex-col gap-4 rounded-2xl border bg-linear-to-br from-0% via-50% to-100% p-10 transition-all duration-300">
        <div className="border-matrix-green bg-matrix-green/10 text-matrix-green flex max-w-md items-center justify-center gap-2 rounded-2xl border px-4 py-1.5">
          <LuUserCheck className="size-4" />
          <span className="text-xs font-normal tracking-wide uppercase">
            OPEN FOR FREELANCE CONTRACTS & DEV COLLABORATIONS
          </span>
        </div>
        <h2 className="text-4xl font-extrabold text-white capitalize">
          Let&apos;s build your next{" "}
          <span className="text-matrix-green">Web, 3D</span> or{" "}
          <span className="text-cyber-yellow">AI / OpenCV</span>
          project.
        </h2>
        <p className="text-sm font-medium text-gray-300/80">
          Looking for a developer who can build a responsive{" "}
          <span className="text-lg font-bold text-white">
            React / Next.js / Three.js
          </span>{" "}
          frontend or engineer a custom{" "}
          <span className="text-lg font-bold text-white">
            Python, C++, Machine Learning & OpenCV{" "}
          </span>
          solution? Reach out directly or connect with me on GitHub and
          freelance platforms.
        </p>
        <ButtonLink
          href="mailto:revteriun@gmail.com"
          rel="noopener noreferrer"
          target="_blank"
          variant="primary"
          size="normal"
          className="max-w-md capitalize"
        >
          <BiLogoGmail className="size-6" />
          Email me : revteriun@gmail.com
          <HiMiniArrowTopRightOnSquare className="size-5" />
        </ButtonLink>
        <ButtonLink
          href="https://github.com/AtaForouzesh"
          rel="noopener noreferrer"
          size="normal"
          target="_blank"
          variant="secondary"
          className="max-w-xs capitalize"
        >
          <FiGithub />
          My Github: AtaForouzesh
          <HiMiniArrowTopRightOnSquare className="size-5" />
        </ButtonLink>
      </div>
    </section>
  );
};

export default Contact;
