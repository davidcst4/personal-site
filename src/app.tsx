import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ImArrowUpRight2 } from "react-icons/im";

export function App() {
  return (
    <>
      <div className="max-w-2xl px-4 pb-16 mx-auto">
        <div className="flex items-center justify-between py-4 border-b border-zinc-800">
          <div className="flex items-center gap-4">
            <img
              className="rounded-full"
              src="https://placehold.co/36"
              alt=""
            />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">David Araújo</span>
              <span className="text-zinc-300 text-xs">
                Help Desk IT, Ceilândia/DF
              </span>
            </div>
          </div>

          <span className="text-sm">
            <strong className="font-semibold">15:34</strong> BRT
          </span>
        </div>
        <div className="mt-8 space-y-4">
          <p className="text-sm text-balance">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magnam
            illo ducimus, distinctio perferendis rerum quo, maxime minima odio
            quod iusto laborum doloremque assumenda earum voluptatem!
            <br />
            <br />
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut modi
            praesentium excepturi culpa nam iure.
          </p>
          <div className="flex gap-4">
            <a
              className="bg-zinc-800 hover:bg-zinc-900 rounded py-2 px-4 flex items-center gap-2"
              href="https://github.com/davidcst4"
            >
              <FaGithub />
              <span className="text-sm font-semibold">Github</span>
            </a>
            <a
              className="bg-zinc-800 hover:bg-zinc-900 rounded py-2 px-4 flex items-center gap-2"
              href="https://linkedin.com/in/davidcsta"
            >
              <FaLinkedin />
              <span className="text-sm font-semibold">Linkedin</span>
            </a>
          </div>
          <div>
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
          </div>
        </div>
      </div>
    </>
  );
}
