"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Product", href: "/product" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
  { name: "About Us", href: "/aboutus" },
];

const NavLinks = ({ onNavigate }: { onNavigate: () => void }) => {
  const path = usePathname();

  return (
    <>
      {navLinks.map((nav, i) => {
        const isActive = path === nav.href;

        return (
          <li key={nav.name} className={`${i === 0 ? "md:ml-auto" : ""}`}>
            <Link
              href={nav.href}
              onClick={onNavigate}
              className={`${isActive ? "text-text-main" : ""} hover:text-main`}
            >
              {nav.name}
            </Link>
          </li>
        );
      })}
      <li className="md:ml-auto">
        <Link href="/login" className="hover:text-main">
          Login
        </Link>
      </li>
      <li className="">
        <Link
          href="/signup"
          className="md:bg-main md:text-white md:p-2 md:rounded-xl md:hover:bg-main-hovered md:hover:text-white!"
        >
          Sign Up
        </Link>
      </li>
    </>
  );
};
export default NavLinks;
