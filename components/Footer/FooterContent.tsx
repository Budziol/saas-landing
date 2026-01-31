import Logo from "../Logo";
import { Reveal } from "../Reveal";
import MenuCard from "./MenuCard";

const FooterContent = () => {
  return (
    <div className="flex flex-col gap-20">
      <div className="flex flex-col md:flex-row gap-20 md:gap-10 lg:gap-20">
        <Reveal delay={0.2}>
          <div className="flex flex-col gap-5 items-center md:items-start">
            <Logo />
            <p className="">Get started and try our product</p>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="w-full"
            />
          </div>
        </Reveal>
        <div className="md:ml-auto flex flex-col md:flex-row gap-10">
          <MenuCard />
        </div>
      </div>
    </div>
  );
};
export default FooterContent;
