import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TrustedBy from "./sections/TrustedBy";
import FeatureGrid from "./sections/FeatureGrid";
import Elevate from "./sections/Elevate";
import Testimonials from "./sections/Testimonials";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";


export default function App() {


  return (
    <div>
      <Navbar />
      <Hero />
      <TrustedBy />
      <FeatureGrid />
      <Elevate />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />

    </div>
  )
}
