import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import FlavorMatrix from '../components/FlavorMatrix.jsx';
import BottleLoop from '../components/BottleLoop.jsx';
import ResearchBand from '../components/ResearchBand.jsx';
import Credits from '../components/Credits.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FlavorMatrix />
      <BottleLoop />
      <ResearchBand />
      <Credits />
    </>
  );
}
