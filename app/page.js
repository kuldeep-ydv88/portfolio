import Education from "@/components/Education";
import LenisScroll from "@/components/LenisScroll";
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <LenisScroll />
      <Navbar />
      <main>
        <Header />
        <About />
        <Work />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
