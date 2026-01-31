import Image from "next/image";
import { PrimaryButton } from "../Buttons";
import { Reveal } from "../Reveal";

const Features = () => {
  return (
    <section className="px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-20 md:gap-10">
        <Reveal delay={0.2}>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <h2 className="">Our Features you can get</h2>
            <p className="">
              We offer a variety of interesting features that you can help
              increase yor productivity at work and manage your projrct esaly
            </p>
            <PrimaryButton>Get Started</PrimaryButton>
          </div>
        </Reveal>
        <div className="flex flex-col md:flex-row gap-20 md:gap-10">
          <Reveal delay={0.4}>
            <div className="w-full flex flex-col items-center gap-5">
              <Image
                className=""
                src="/images/Features/teams.png"
                alt="teams vector image"
                width={364}
                height={430}
                priority
              />
              <h3 className="">Collaboration Teams</h3>
              <p className="">
                Here you can handle projects together with team virtually
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="w-full flex flex-col items-center gap-5">
              <Image
                className=""
                src="/images/Features/storage.png"
                alt="teams vector image"
                width={364}
                height={430}
                priority
              />
              <h3 className="">Cloud Storage</h3>
              <p className="">
                No nedd to worry about storage because we provide storage up to
                2 TB
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.8}>
            <div className="w-full flex flex-col items-center gap-5">
              <Image
                className=""
                src="/images/Features/analytics.png"
                alt="teams vector image"
                width={364}
                height={430}
                priority
              />
              <h3 className="">Daily Analytics</h3>
              <p className="">
                We always provide useful informatin to make it easier for you
                every day
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
export default Features;
