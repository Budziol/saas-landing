"use client";
import Link from "next/link";
import NavLinks from "./NavLinks";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import MenuIcon from "../Icons/MenuIcon";
import Logo from "../Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 10);
  });

  return (
    <motion.nav
      className="fixed top-0 w-full z-50"
      initial={false}
      animate={
        isScrolled
          ? {
              backgroundColor: "rgba(255, 255, 255, 1)",
              boxShadow: "rgba(0, 0, 0, 0.2) 1px 1px 10px 0px", // Bez średnika!
            }
          : {
              backgroundColor: "rgba(255, 255, 255, 0)",
              boxShadow: "rgba(0, 0, 0, 0) 1px 1px 10px 0px", // Bez średnika!
            }
      }
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 relative z-20">
        <div className="">
          <Logo />
        </div>
        <ul className="hidden md:flex w-full gap-6 text-text-secondary">
          <NavLinks onNavigate={() => setIsOpen(false)} />
        </ul>
        <button
          className="flex md:hidden cursor-pointer"
          onClick={() => setIsOpen((o) => !o)}
        >
          <MenuIcon open={isOpen} />
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-120%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="flex md:hidden absolute left-0 top-0 w-full bg-white z-10  min-h-screen"
          >
            <ul className="flex flex-col gap-4 mt-[64px] p-4 text-text-secondary">
              <NavLinks onNavigate={() => setIsOpen(false)} />
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
export default Navbar;
