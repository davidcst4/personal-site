import { FaGithub } from "react-icons/fa";
import { ImArrowUpRight2 } from "react-icons/im";

export function ProjectCard() {
  return (
    <div className="w-full border border-zinc-900 flex items-center justify-between p-4 text-sm rounded">
      <div className="flex flex-col gap-1 item">
        <span className="font-semibold">Name</span>
        <span className="text-zinc-300">Description</span>
      </div>
      <div className="flex gap-2">
        <a
          className="p-2 bg-zinc-800 hover:bg-zinc-900 flex items-center rounded"
          href=""
        >
          <FaGithub />
        </a>
        <a
          className="p-2 bg-zinc-800 hover:bg-zinc-900 flex items-center rounded"
          href=""
        >
          <ImArrowUpRight2 />
        </a>
      </div>
    </div>
  );
}
