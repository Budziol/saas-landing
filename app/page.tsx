import Benefits from "@/components/Home/Benefits";
import Features from "@/components/Home/Features";
import KV from "@/components/Home/KV";
import PartnerCarousel from "@/components/Home/PartnerCarousel";
import PartnerSupport from "@/components/Home/PartnerSupport";
import Plans from "@/components/Home/Plans";

export default function Home() {
  return (
    <main className="flex flex-col gap-30">
      <KV />
      <PartnerCarousel />
      <PartnerSupport />
      <Features />
      <Benefits />
      <Plans />
    </main>
  );
}
