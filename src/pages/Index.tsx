import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import DevelopmentServices from "@/components/DevelopmentServices";
import MarketingServices from "@/components/MarketingServices";
import Differentials from "@/components/Differentials";
import Portfolio from "@/components/Portfolio";
import Authority from "@/components/Authority";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <DevelopmentServices />
        <MarketingServices />
        <Differentials />
        <Portfolio />
        <Authority />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
