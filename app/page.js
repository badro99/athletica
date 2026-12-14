import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import NewCollection from "@/components/home/NewCollection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import SignatureSpotlight from "@/components/home/SignatureSpotlight";
import About from "@/components/home/About";
import LifestyleGallery from "@/components/home/LifestyleGallery";
import FAQ from "@/components/home/FAQ";
import ClosingCTA from "@/components/home/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProps />
      <NewCollection />
      <FeaturedProducts />
      <SignatureSpotlight />
      <About />
      <LifestyleGallery />
      <FAQ />
      <ClosingCTA />
    </>
  );
}
