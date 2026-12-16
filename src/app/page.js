import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Zone from "../components/Zone";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import MobileBar from "../components/MobileBar";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Zone />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
