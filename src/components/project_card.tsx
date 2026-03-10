import { MoveUpRight } from "lucide-react";

interface props {
  name: string;
  description: string;
  demo: string;
  github: string;
  imgpath: string;
}
export default function ProjectCard({
  demo,
  description,
  github,
  imgpath,
  name,
}: props) {
  return (
    <>
      <div className="flex shadow flex-col w-full md:w-[48%] md:max-w-88 rounded-md overflow-hidden border border-black/20">
        <img src={imgpath} className="w-full h-48 object-cover" alt="" />
        <div className="p-3">
          <h1 className="font-medium text-lg">{name}</h1>
          <p className="text-sm text-black/80 ">{description}</p>
          <div className="flex gap-2 *:text-blue-600 mt-5">
            <div
              onClick={() => window.open(github, "_blank")}
              className="flex items-center gap-0.5 cursor-pointer"
            >
              <a>github</a>
              <MoveUpRight className="size-3" />
            </div>
            <div
              onClick={() => window.open(demo, "_blank")}
              className="flex items-center gap-0.5 cursor-pointer"
            >
              <a>demo</a>
              <MoveUpRight className="size-3" />
            </div>
          </div>
        </div>
      </div>{" "}
    </>
  );
}
