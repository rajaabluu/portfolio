import Marquee from "react-fast-marquee";

export default function HeroSection() {
  const images = [
    {
      file: "react.svg",
      link: "https://react.dev",
    },
    {
      file: "tailwind.svg",
      link: "https://tailwindcss.com",
    },
    {
      file: "node.svg",
      link: "https://nodejs.org",
    },
    {
      file: "mongo.svg",
      link: "https://mongodb.org",
    },
    {
      file: "sql.svg",
      link: "https://mysql.com",
    },
    {
      file: "laravel.svg",
      link: "https://laravel.com",
    },
  ];
  return (
    <>
      <section className=" relative flex flex-col pt-28 lg:pt-40 min-h-dvh ">
        {/*  */}
        <div className="absolute top-0 left-0 bg-[url(img/mesh.png)] opacity-60 z-0 bg-no-repeat bg-cover bg-center w-full h-full "></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-b from-transparent to-white"></div>
        {/* Hero Section */}
        <div className="mt-8 lg:max-w-full relative z-10 px-[6%]">
          <div className="flex max-lg:flex-col lg:justify-between gap-12 lg:gap-20 mb-12">
            <div className="lg:max-w-[45%]">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
                hello, i'm{" "}
                <span className="relative ml-1.5">
                  <span className="absolute w-28 md:w-36 -left-1.5 top-0 z-0 bg-linear-to-r h-full from-indigo-600 to-slate-50"></span>
                  <span className=" relative z-10 invert">rajaa.</span>
                </span>
              </h1>
              <p className=" lg:text-lg text-justify md:mt-2 md:leading-6 mt-1 text-black/90">
                a passionate web developer with a solid understanding of modern
                web technologies, dedicated to turning ideas into functional and
                scalable applications.
              </p>
            </div>
            {/* Code Block */}
            <div className="w-full lg:mr-8 lg:max-w-135 rounded-xl border border-white/10 bg-black/90 backdrop-blur shadow-lg">
              {/* header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                <span className="w-3 h-3 bg-green-400 rounded-full"></span>
              </div>

              {/* code */}
              <pre className="p-4 text-sm font-jetbrains text-white/80">
                {`$ whoami
rajaanr

$ echo "building cool things..."
building cool things...`}
              </pre>
            </div>
            {/* End Code Block */}
          </div>
        </div>
        <div className="relative z-10 mt-auto mb-20">
          <h1 className="font-semibold text-xl md:text-2xl px-[6%] mb-6">
            my tech stack
          </h1>
          <div className="border-y-[1.5px] border-black/20 py-6 z-8 relative">
            <Marquee
              pauseOnHover
              autoFill
              className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
            >
              {images.map((image, i) => (
                <a key={i} href={image.link}>
                  <img
                    className="w-auto grayscale duration-100 ease-in-out hover:grayscale-0 mx-8 h-10 md:h-12 object-contain"
                    src={"/img/" + image.file}
                    alt={image.file}
                  />
                </a>
              ))}
            </Marquee>
          </div>
        </div>
      </section>
    </>
  );
}
