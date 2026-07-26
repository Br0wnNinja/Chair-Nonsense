import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import AISection from "../components/AISection/AISection";
import Features from "../components/Features/Features";
import Stats from "../components/Stats/Stats";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AISection />
      <Features />
      <Stats />
      <Footer />
    </>
  );
}