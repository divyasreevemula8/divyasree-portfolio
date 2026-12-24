import { FixedRoadBackdrop } from "@/components/FixedRoadBackdrop";
import { CornerScrollNav } from "@/components/CornerScrollNav";
import { SnowPhysicsCanvas } from "@/components/SnowPhysicsCanvas";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Testimonials } from "@/components/Testimonials";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <FixedRoadBackdrop />
      <SnowPhysicsCanvas />
      <CornerScrollNav />
      <div className="relative z-10">
        <main>
          <Hero />
          <Projects />
          <Experience />
          <Testimonials />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
