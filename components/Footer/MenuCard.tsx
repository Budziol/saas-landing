"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { footerMenuContent } from "@/utils/data";
import { FaAngleUp } from "react-icons/fa6";
import { Reveal } from "../Reveal";

const MenuCard = () => {
  const [choosedCat, setChoosedCat] = useState<string | null>(null);

  return footerMenuContent.map((f, i) => (
    <Reveal key={f.category} delay={0.4 + 0.2 * i}>
      <div className="flex flex-col gap-5">
        <div
          className="flex items-center justify-between gap-5 cursor-pointer md:cursor-default"
          onClick={() =>
            setChoosedCat((prev) => (prev === f.category ? null : f.category))
          }
        >
          <h3 className="text-white">{f.category}</h3>
          <motion.div
            className="md:hidden"
            initial={{ rotate: 0 }}
            animate={
              f.category === choosedCat ? { rotate: 180 } : { rotate: 0 }
            }
          >
            <FaAngleUp color="white" />
          </motion.div>
        </div>
        <div className="hidden md:flex flex-col gap-5">
          {f.links.map((l) => (
            <Link
              key={l.headline}
              href={l.href}
              className="text-text-secondary"
            >
              {l.headline}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <AnimatePresence>
            {f.category === choosedCat && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden flex flex-col gap-5"
              >
                {f.links.map((l) => (
                  <Link
                    key={l.headline}
                    href={l.href}
                    className="text-text-secondary"
                  >
                    {l.headline}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  ));
};

export default MenuCard;
