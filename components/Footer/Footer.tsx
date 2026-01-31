import Link from "next/link";
import Contact from "./Contact";
import FooterContent from "./FooterContent";
import { Reveal } from "../Reveal";

const Footer = () => {
  return (
    <footer className="bg-[#161C28] pt-20 pb-8 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-20 px-4">
        <Contact />
        <FooterContent />
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-10">
          <p className="order-3 md:order-1">
            © 2022 Biccas Inc. Copyright and rights reserved
          </p>
          <Link href="/terms" className="md:ml-auto text-white md:order-2">
            Terms and Conditions
          </Link>
          <Link href="/privacy" className="text-white md:order-3">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
