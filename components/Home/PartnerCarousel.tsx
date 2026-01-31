"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../Reveal";

const sponsorImages = [
  { path: "unsplash.png" },
  { path: "notion.png" },
  { path: "intercom.png" },
  { path: "descript.png" },
  { path: "grammarly.png" },
];

const PartnerCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (trackRef.current) {
      setWidth(trackRef.current.scrollWidth / 2);
    }
  }, []);

  const duplicated = [...sponsorImages, ...sponsorImages];

  return (
    <section className="px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full bg-white py-10">
        <Reveal delay={0.2}>
          <h2 className="text-center mb-10">
            More than 25,000 teams use Collabs
          </h2>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex overflow-hidden" ref={trackRef}>
            <motion.div
              className="flex items-center w-max"
              animate={{ x: [0, -width] }}
              transition={{
                ease: "linear",
                duration: 15,
                repeat: Infinity,
              }}
            >
              {duplicated.map((item, i) => (
                <div key={i} className="px-10 shrink-0">
                  <Image
                    src={`/images/KV/teams/${item.path}`}
                    alt={item.path}
                    width={180}
                    height={36}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default PartnerCarousel;
