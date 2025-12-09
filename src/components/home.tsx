import Hero from './portfolio/Hero';
import WorkGrid from './portfolio/WorkGrid';
import About from './portfolio/About';
import Contact from './portfolio/Contact';
import FloatingNav from './portfolio/FloatingNav';

function Home() {
  return (
    <div className="relative">
      <FloatingNav />
      <Hero />
      <WorkGrid />
      <About />
      <Contact />
    </div>
  );
}

export default Home;
