"use client";

import { use, useEffect, useState } from "react";
import Card from "./Card";
import { plans } from "@/utils/data";
import { Reveal } from "@/components/Reveal";

const Switcher = () => {
  const [isMonthly, setIsmMonthly] = useState(true);

  return (
    <div className="w-full flex flex-col items-center gap-20">
      <Reveal delay={0.4}>
        <div className="p-1 shadow-xl rounded-xl">
          <button
            className={`w-[120px] py-3 cursor-pointer hover:bg-main-hovered hover:text-white rounded-xl ${isMonthly ? "bg-main text-white" : ""}`}
            onClick={() => setIsmMonthly(true)}
          >
            Bill Monthly
          </button>
          <button
            className={`w-[120px] py-3 cursor-pointer hover:bg-main-hovered hover:text-white rounded-xl ${isMonthly ? "" : "bg-main text-white"}`}
            onClick={() => setIsmMonthly(false)}
          >
            Bill Yearly
          </button>
        </div>
      </Reveal>
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 items-center justify-between gap-5">
        {plans.map((plan, i) => (
          <Reveal key={plan.id} delay={0.6 + 0.2 * i}>
            <Card plan={plan} isMonthly={isMonthly} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};
export default Switcher;
