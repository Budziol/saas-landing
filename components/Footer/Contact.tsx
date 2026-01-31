"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PrimaryButton } from "../Buttons";
import Link from "next/link";
import { opinions } from "@/utils/data";
import { Reveal } from "../Reveal";

const Contact = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = opinions[selectedIndex];

  return (
    <div className="text-white flex flex-col md:flex-row justify-start md:justify-between gap-20 md:gap-10 lg:gap-20 w-full">
      <Reveal delay={0.2}>
        <div className="flex flex-col items-center md:items-start justify-between gap-10">
          <h2 className="">People are Saying About DoWhith</h2>
          <p className="">
            Everything you need to accept to payment and grow your money of
            manage anywhere on planet
          </p>
          <Image
            src="/images/Contact/quote.png"
            alt="text"
            width={45}
            height={38}
          />
          <div className="flex flex-col items-start gap-10">
            <p className="">{selected.text}</p>
            <p>{selected.name}</p>
          </div>
          <div className="w-full flex gap-5">
            {opinions.map((o, i) => (
              <Image
                key={o.name}
                src={`/images/Contact/${o.image}`}
                alt=""
                width={66}
                height={66}
                onClick={() => setSelectedIndex(i)}
                className="cursor-pointer w-full flex-1 min-w-0 max-w-[66px] h-auto object-contain"
              />
            ))}
            <Image
              src="/images/Contact/play.png"
              alt=""
              width={66}
              height={66}
              className="cursor-pointer w-full flex-1 min-w-0 max-w-[66px] h-auto object-contain"
            />
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.4}>
        <div className="bg-[#222938] p-4 md:p-8 lg:p-16 flex flex-col items-center gap-5 w-full rounded-3xl min-w-[450px]">
          <div className="flex flex-col items-center gap-5">
            <Image
              src="/images/Contact/formIcon.png"
              alt="icon"
              width={70}
              height={70}
              className=""
            />
            <h3 className="">Get Started</h3>
          </div>
          <form className="flex flex-col items-center gap-5 w-full">
            <div className="flex flex-col gap-5 w-full">
              <label className="" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className=""
              />
            </div>
            <div className="flex flex-col gap-5 w-full">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="What do you say?"
                rows={3}
                required
                className="resize-none overflow-auto"
              ></textarea>
            </div>
            <PrimaryButton className="w-full">Request Demo</PrimaryButton>
            <p className="ml-auto">
              or{" "}
              <Link href="/" className="text-white">
                Start Free Trial
              </Link>
            </p>
          </form>
        </div>
      </Reveal>
    </div>
  );
};
export default Contact;
