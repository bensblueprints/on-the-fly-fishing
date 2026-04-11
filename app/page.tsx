import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Crew from "./components/Crew";
import Fleet from "./components/Fleet";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import BookingCTA from "./components/BookingCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <div className="cinema-bar" />
      <Services />
      <div className="cinema-bar" />
      <WhyChooseUs />
      <div className="cinema-bar" />
      <Gallery />
      <div className="cinema-bar" />
      <Crew />
      <div className="cinema-bar" />
      <Fleet />
      <div className="cinema-bar" />
      <HowItWorks />
      <div className="cinema-bar" />
      <Testimonials />
      <div className="cinema-bar" />
      <FAQ />
      <div className="cinema-bar" />
      <BookingCTA />
      <Footer />
    </>
  );
}
