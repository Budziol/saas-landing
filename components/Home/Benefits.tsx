import Image from "next/image";
import { FaCircleCheck } from "react-icons/fa6";
import { Reveal } from "../Reveal";

const BenefitsItems = [
  { name: "Free Consulting With Experet Saving Money" },
  { name: "Online Banking" },
  { name: "Investment Report Every Month" },
  { name: "Saving Money For The Future" },
  { name: "Online Transection" },
];

const Benefits = () => {
  return (
    <section className="px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-20 md:gap-10 lg:gap-20">
        <Reveal delay={0.2}>
          <div className="flex flex-col gap-10 min-w-[250px]">
            <h2 className="">What Benifit Will You Get</h2>
            <div className="flex flex-col gap-5">
              {BenefitsItems.map((item, i) => (
                <div key={i} className="flex gap-5">
                  <FaCircleCheck color="#54BD95" className="shrink-0 mt-1" />
                  <p className="text-text-main">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="">
            <img
              className="w-100% h-auto"
              src="/images/Benefits/benefitImg.png"
              alt=""
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
export default Benefits;
