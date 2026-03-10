import clsx from "clsx";
import { Menu } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

export default function Navbar() {
  const ref = useRef<HTMLDivElement | null>(null);
  const links = [
    {
      label: "about",
      to: "#about",
    },
    {
      label: "projects",
      to: "#projects",
    },
    {
      label: "contact",
      to: "#contact",
    },
  ];

  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => console.log(isOpen), [isOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (isOpen && ref.current && !ref.current.contains(e.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick as any);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick as any);
    };
  }, [isOpen]);

  return (
    <div
      ref={ref}
      className="flex z-999 fixed bg-white/20 shadow-sm w-full backdrop-blur-sm sm:items-center top-0 max-sm:flex-col sm:justify-between sm:px-[6%]"
    >
      <div className=" flex justify-between items-center py-4 sm:py-5 grow max-sm:px-6">
        <a href="#">
          <h1 className="font-medium text-lg">rajaanr.</h1>
        </a>
        <span className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <Menu className="size-6 sm:hidden" />
        </span>
      </div>
      <div
        className={clsx(
          "flex max-sm:flex-col *:px-6 max-sm:top-0 *:max-sm:py-2 max-sm:border-b *:max-sm:text-lg py-3 max-sm:shadow-sm *:sm:px-3 max-sm:fixed max-sm:bg-white max-sm:w-screen border-b-slate-200 *:max-sm:hover:bg-slate-100 duration-300 ease-in-out",
          !isOpen && "max-sm:-translate-y-full",
        )}
      >
        {links.map((link, i) => (
          <a onClick={() => setIsOpen(false)} key={i} href={link?.to}>
            {" "}
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
