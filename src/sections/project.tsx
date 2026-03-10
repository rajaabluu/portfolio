import ProjectCard from "../components/project_card";

export default function ProjectSection() {
  const projects = [
    {
      name: "keluhin",
      description:
        "anonymous sharing platform where users can freely express their thoughts, feelings, or concerns without revealing their identity",
      github: "https://github.com/rajaabluu/keluhin",
      demo: "https://keluhin.vercel.app",
      img: "/img/keluhin.png",
    },
    {
      name: "netters",
      description:
        "mini social networking platform where users can create posts and interact with others in a simple and streamlined environment.",
      github: "https://github.com/rajaabluu/netters",
      demo: "https://netters.vercel.app",
      img: "/img/netters.png",
    },
  ];
  return (
    <>
      <section id="projects" className="px-[6%] pt-32 pb-12 min-h-dvh">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
          things i've built
        </h1>
        <p className="mt-2 lg:text-lg">
          a selection of projects I've built while exploring modern web
          technologies.
        </p>
        <div className="flex flex-wrap mt-12 gap-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={i}
              github={project.github}
              imgpath={project.img}
              demo={project.demo}
              description={project.description}
              name={project.name}
            />
          ))}
        </div>
      </section>
    </>
  );
}
