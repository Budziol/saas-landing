import Image from "next/image";
import { GhostButton, PrimaryButton } from "../Buttons";
import { Reveal } from "../Reveal";

const KV = () => {
  return (
    <section className="min-h-screen md:min-h-auto flex justify-center pt-[94px] px-4">
      <div className="max-w-6xl mx-auto w-full md:mx-0 flex flex-col md:flex-row gap-10 justify-between relative">
        <Reveal delay={0.2}>
          <div className="w-full flex flex-col text-center gap-10 mx-auto md:mx-0 mt-auto md:mt-0 max-w-[405px] md:max-w-[241px] lg:max-w-[401px]">
            <h1 className="text-4xl lg:text-6xl font-bold md:text-left">
              We’re here to Increase your Productivity
            </h1>
            <Image
              className=""
              src="/images/KV/KVgap.png"
              alt="Hero image"
              width={465}
              height={465}
            />
            <p className="text-text-main">
              Let's make your work more organize and easily using the Taskio
              Dashboard with many of the latest featuresin managing work every
              day.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <PrimaryButton>Try free trial</PrimaryButton>
              <GhostButton className="flex gap-2 items-center justify-center">
                <Image
                  src="/images/KV/play.png"
                  alt=""
                  width={28}
                  height={28}
                  className=""
                />
                View Demo
              </GhostButton>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-auto md:mt-0 mx-auto md:mx-0 w-fit relative">
            <img className="w-100% h-auto" src="/images/KV/kv.png" alt="" />
            <div className="absolute top-[5%] -right-[1%] w-[20%]">
              <Image
                className="w-auto"
                src="/images/KV/db.png"
                alt="Hero image"
                width={38}
                height={38}
              />
            </div>
            <div className="absolute top-[50%] left-[10%] w-[20%]">
              <Image
                className="w-auto"
                src="/images/KV/check.png"
                alt="Hero image"
                width={38}
                height={38}
              />
            </div>
            <div className="absolute -bottom-[10%] right-[10%] w-[20%]">
              <Image
                className="w-auto"
                src="/images/KV/message.png"
                alt="Hero image"
                width={30}
                height={30}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
export default KV;
