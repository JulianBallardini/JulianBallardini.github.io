import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProjectFilmstrip } from '@/components/ProjectFilmstrip';
import { CopperSpineTimeline } from '@/components/CopperSpineTimeline';
import { Footer } from '@/components/Footer';

export default function RootPage() {
  return (
    <div className="min-h-screen">
      <Navbar locale="en" />
      <main>
        <Hero locale="en" />
        <ProjectFilmstrip locale="en" />
        <CopperSpineTimeline locale="en" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
