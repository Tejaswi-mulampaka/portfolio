import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Arsenal from "../components/Arsenal";
import FeaturedWork from "../components/FeaturedWork";
import Certifications from "../components/Certifications";
import Connect from "../components/Connect";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Journey />
      <Arsenal />
      <FeaturedWork />
      <Certifications />
      <Connect />
      <Footer />
    </>
  );
}

export default Home;