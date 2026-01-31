import Image from "next/image";
import Switcher from "./Plans/Switcher";
import { Reveal } from "../Reveal";

const Plans = () => {
  return (
    <section className="px-4 relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-20 md:gap-10">
        <Reveal delay={0.2}>
          <div className="">
            <h2 className="">Choose Plan That’s Right For You</h2>
            <p className="font-bold text-center">
              Choose plan that works best for you, feel free to contact us
            </p>
          </div>
        </Reveal>
        <Switcher />
      </div>
      <Image
        src="/images/plansBG.png"
        alt=""
        width={634}
        height={634}
        className="absolute right-0 top-0 -translate-y-1/2 z-0 pointer-events-none"
      />
    </section>
  );
};
export default Plans;
