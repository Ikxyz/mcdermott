import { MainNavigation } from "@/components/layout/main-navigation";
import { HeroSection } from "@/components/home/hero-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <MainNavigation />
      <main className="flex-1">
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}
