import { PrimaryButton, SecondaryButton } from "@/components/Buttons";
import { Plan } from "@/utils/types";
import { FaCircleCheck } from "react-icons/fa6";

const Card = ({ plan, isMonthly }: { plan: Plan; isMonthly: boolean }) => {
  return (
    <div
      className={`w-full p-4 flex flex-col gap-5 items-center text-center rounded-xl shadow-md z-10 ${plan.id === 1 ? "bg-main text-white" : "bg-white"}`}
    >
      <h3 className="">{plan.name}</h3>
      <p className={`text-center ${plan.id === 1 && "text-white"}`}>
        {plan.description}
      </p>
      <div className="relative">
        <h3
          className={`text-center ${plan.id === 1 ? "text-white" : "text-text-main"}`}
        >
          {isMonthly ? plan.monthly : plan.yearly}
        </h3>
        <p
          className={`absolute top-0 left-0 -translate-x-full -translate-y-1/2 font-bold ${plan.id === 1 && "text-white"}`}
        >
          $
        </p>
      </div>
      {plan.id === 1 && (
        <div className="bg-main-hovered p-3 font-bold rounded-xl text-sm">
          Save $50 a year
        </div>
      )}
      <div
        className={`flex flex-col gap-5 p-4 rounded-xl w-full ${plan.id === 1 && "bg-white text-text-main"}`}
      >
        {plan.benefits.map((b, i) => (
          <div
            key={i}
            className="flex items-center justify-start gap-5 text-left"
          >
            <FaCircleCheck color="#54BD95" size={26} />
            {b}
          </div>
        ))}
        <div className="mt-5 w-full">
          {plan.id === 1 ? (
            <PrimaryButton className="w-full">Go to {plan.name}</PrimaryButton>
          ) : (
            <SecondaryButton className="w-full">
              Go to {plan.name}
            </SecondaryButton>
          )}
        </div>
      </div>
    </div>
  );
};
export default Card;
