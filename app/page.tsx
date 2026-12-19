import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { HomeAbout } from "@/components/HomeAbout";
import { ListeningCard } from "@/components/ListeningCard";
import { WorkB } from "@/components/WorkB";

export default function HomePage() {
  return (
    <main id="main">
      <Hero mark="accent" />

      <HomeAbout />

      <WorkB />

      <ContactSection />

      <ListeningCard />
    </main>
  );
}
