import About from "@/components/About";
import Activities from "@/components/Activities";
import BookingCTA from "@/components/BookingCTA";
import Culinary from "@/components/Culinary";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Host from "@/components/Host";
import Outdoor from "@/components/Outdoor";
import Products from "@/components/Products";
import Sustainability from "@/components/Sustainability";
import Testimonials from "@/components/Testimonials";
import TransitionVideo from "@/components/TransitionVideo";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Host />
      <Outdoor />
      <Culinary />
      <Activities />
      <TransitionVideo />
      <Sustainability />
      <Products />
      <Gallery />
      <Testimonials />
      <BookingCTA />
      <Footer />
    </>
  );
}
