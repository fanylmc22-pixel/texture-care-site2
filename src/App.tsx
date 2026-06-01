import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HairTypes from './components/HairTypes';
import BestSellers from './components/BestSellers';
import Treatments from './components/Treatments';
import WashDay from './components/WashDay';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-surface text-on-surface font-body-md smooth-scroll min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <HairTypes />
        <BestSellers />
        <Treatments />
        <WashDay />
        <About />
      </main>
      <Footer />
    </div>
  );
}

