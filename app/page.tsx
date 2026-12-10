import HeroSlider from "./home/HeroSlider";
import AboutSection from "./home/AboutSection";
import PartnersSection from "./home/PartnersSection";
import LeadershipSection from "./home/LeadershipSection";
import WhyChooseUs from "./home/WhyChooseUs";
import TeamSection from "./home/TeamSection";
import ProjectsSection from "./home/ProjectsSection";
import AwardsSection from "./home/AwardsSection";
import MediaSection from "./home/MediaSection";
import TestimonialsSection from "./home/TestimonialsSection";

export default function Home() {
  return (
    <main className="flex flex-col flex-1 w-full">
      <HeroSlider />
      <AboutSection />
      <PartnersSection />
      <LeadershipSection />
      <WhyChooseUs />
      <TeamSection />
      <ProjectsSection />
      <AwardsSection />
      <MediaSection />
      <TestimonialsSection />
    </main>
  );
}
