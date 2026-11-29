import SmoothScroll from "@/components/SmoothScroll";
import Intro from "@/components/Intro";
import Effects from "@/components/Effects";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Intro />
      <Effects />
      <Nav />
      <main id="home">
        <Hero />
        <Marquee />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Fathul Qolby</span>
        <span>Dibangun bersama AI · Malang, Indonesia</span>
      </footer>
    </>
  );
}
