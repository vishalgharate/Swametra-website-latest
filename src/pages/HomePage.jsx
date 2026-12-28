import Hero from "../components/Hero";
import Statistics from "../components/Statistics";
import Services from "../components/Services";
import About from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import Portfolio from "../components/Portfolio";
import DevelopmentProcess from "../components/DevelopmentProcess.jsx";
import Technologies from "../components/Technologies";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function HomePage({ onOpenEnquiry, onOpenService }) {
  return (
    <main>
      <Hero onOpenEnquiry={onOpenEnquiry} />
      <Statistics />
      <Services onOpenService={onOpenService} />
      <div className="container-x grid items-center gap-5 py-5 xl:grid-cols-[2.2fr_1fr]">
        <About />
        <WhyChooseUs />
      </div>
      <Portfolio onOpenEnquiry={onOpenEnquiry} />
      <DevelopmentProcess />
      <Technologies />
      <Testimonials />
      <Contact />
    </main>
  );
}