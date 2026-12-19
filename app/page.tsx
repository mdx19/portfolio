import { ContactSection } from "@/components/ContactSection";
import { Dock } from "@/components/Dock";
import { Hello } from "@/components/Hello";
import { Hero } from "@/components/Hero";
import { HomeAbout } from "@/components/HomeAbout";
import { ListeningCard } from "@/components/ListeningCard";
import { WorkB } from "@/components/WorkB";

export default function HomePage() {
  return (
    <main id="main">
      <Hello />
      <Hero />

      <HomeAbout />

      <WorkB />

      <ContactSection />

      <ListeningCard />
      <Dock />
    </main>
  );
}
