import Image from "next/image";
import { StarIcon } from "./StarIcon";
import { Reveal } from "../Reveal";

const PartnerSupport = () => {
  return (
    <section className="px-4 bg-[#F9F8FE] py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-20">
        <Reveal delay={0.2}>
          <div className="flex flex-col gap-5">
            <h2 className="">How we support our pratner all over the world</h2>
            <p className="">
              SaaS become a common delivery model for many business application,
              including office software, messaging software, payroll processing
              software, DBMS software, management software
            </p>
            <div className="mt-5 md:mt-auto flex flex-col xs:flex-row items-center justify-center md:justify-start gap-20 md:gap-10 lg:gap-20">
              <div className="flex flex-col gap-5 items-center xl:items-start">
                <div className="flex gap-1">
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon />
                </div>
                <p className="text-text-main">
                  <span className="font-bold">4</span> / 5 rating
                </p>
                <p className="font-bold">databricks</p>
              </div>
              <div className="flex flex-col gap-5 items-center xl:items-start">
                <div className="flex gap-1">
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                  <StarIcon
                    initial={{ fill: "none" }}
                    animate={{ fill: "#FFC728" }}
                  />
                </div>
                <p className="text-text-main">
                  <span className="font-bold">5</span> / 5 rating
                </p>
                <p className="font-bold">Chainalysis</p>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="md:min-w-[250px] flex flex-col gap-10">
          <Reveal delay={0.4}>
            <div className="flex flex-col md:flex-row items-center gap-5 md:gap-10">
              <Image
                src="/images/PartnerSupport/publishing.png"
                alt=""
                width={28}
                height={28}
                className=""
              />
              <div className="flex flex-col items-center md:items-start gap-5">
                <h3 className="">Publishing</h3>
                <p className="">
                  Plan, collaborate, and publishing your contetn that drivees
                  meaningful engagement and growth for your barnd
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="flex flex-col md:flex-row items-center gap-5 md:gap-10">
              <Image
                src="/images/PartnerSupport/analytics.png"
                alt=""
                width={28}
                height={28}
                className=""
              />
              <div className="flex flex-col items-center md:items-start gap-5">
                <h3 className="">Analytics</h3>
                <p className="">
                  Analyze your performance and create goegeous report
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.8}>
            <div className="flex flex-col md:flex-row items-center gap-5 md:gap-10">
              <Image
                src="/images/PartnerSupport/engagement.png"
                alt=""
                width={28}
                height={28}
                className=""
              />
              <div className="flex flex-col items-center md:items-start gap-5">
                <h3 className="">Engagement</h3>
                <p className="">
                  Quiuckly navigate you anda engage with your adience
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
export default PartnerSupport;
