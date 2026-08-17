import BackgroundOrbs from "@/components/BackgroundOrbs";
import Hero from "@/components/Hero";
import ToolsBentoGrid from "@/components/ToolsBentoGrid";
import HowItWorks from "@/components/HowItWorks";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <div className="relative z-10">
        <Hero />
        <ToolsBentoGrid />
        <HowItWorks />
      </div>
    </main>
  );
}
