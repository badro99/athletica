import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import NewCollection from "@/components/home/NewCollection";
import About from "@/components/home/About";
import Bestsellers from "@/components/home/Bestsellers";
import SignatureSpotlight from "@/components/home/SignatureSpotlight";
import LifestyleGallery from "@/components/home/LifestyleGallery";
import ClosingCTA from "@/components/home/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProps />
      <NewCollection />
      <About />
      <Bestsellers />
      <SignatureSpotlight />
      <LifestyleGallery />
      <ClosingCTA />
    </>
  );
}
