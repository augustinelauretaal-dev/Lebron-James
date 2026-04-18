import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { SectionWrapper } from '../components/SectionWrapper';
import { SectionContainer } from '../components/SectionContainer';
import { CareerTimeline } from '../components/CareerTimeline';
import { StatsDashboard } from '../components/StatsDashboard';
import { Achievements } from '../components/Achievements';
import { Highlights } from '../components/Highlights';
import { Gallery } from '../components/Gallery';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-secondary selection:text-black">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>

        <SectionWrapper id="career" className="bg-black/20">
          <SectionContainer>
            <CareerTimeline />
          </SectionContainer>
        </SectionWrapper>

        <SectionWrapper id="stats">
          <SectionContainer>
            <StatsDashboard />
          </SectionContainer>
        </SectionWrapper>

        <SectionWrapper id="achievements" className="bg-black/20">
          <SectionContainer>
            <Achievements />
          </SectionContainer>
        </SectionWrapper>

        <SectionWrapper id="highlights">
          <SectionContainer>
            <Highlights />
          </SectionContainer>
        </SectionWrapper>

        <SectionWrapper id="gallery" className="bg-black/20">
          <SectionContainer>
            <Gallery />
          </SectionContainer>
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}
