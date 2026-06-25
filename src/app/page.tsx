import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RatingBand from "@/components/RatingBand";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RatingBand />
        <Services />
        <WhyUs />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
