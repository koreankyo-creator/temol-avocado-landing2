import Nav from './components/Nav';
import Hero from './components/Hero';
import Features from './components/Features';
import Nutrition from './components/Nutrition';
import BuyCTA from './components/BuyCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#f6f3ec]">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Nutrition />
        <BuyCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
