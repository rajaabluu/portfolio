export default function ContactSection() {
  return (
    <>
      <section
        className="px-[6%] py-12 border-t border-t-black/30"
        id="contact"
      >
        <div className="flex flex-col w-full">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            get in touch
          </h1>
          <p className="lg:text-lg">wanna talk?</p>
          <div className="mt-6 flex justify-between items-center">
            <div>
              <h1>lets connect</h1>
              <div className="flex [&_img]:size-8 items-center gap-2 mt-2">
                <a href="https://github.com/rajaabluu" target="_blank">
                  <img src="/img/logo-github.svg" alt="" />
                </a>
                <a href="https://linkedin.com/in/rajaanr" target="_blank">
                  <img src="/img/logo-linkedin.svg" alt="" />
                </a>
                <a href="https://instagram.com/rajaabluu" target="_blank">
                  <img src="/img/logo-instagram.svg" alt="" />
                </a>
              </div>
            </div>
            <div>
              <h1 className="text-black/70">made by</h1>
              <div className="relative">
                <span className="absolute w-28 md:w-36 -left-1.5 top-0 z-0 bg-linear-to-r h-full from-indigo-600 to-slate-50"></span>
                <h1 className="font-bold relative z-10 text-white text-lg md:text-xl lg:text-2xl">
                  rajaabluu
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
