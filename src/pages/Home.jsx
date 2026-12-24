import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ClientTypes from "../components/ClientTypes";
import Services from "../components/Services";
import Work from "../components/Work";
import Ongoing from "../components/Ongoing";
import Team from "../components/Team";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientTypes />
      <Services />
      <Work />
      <Ongoing />
      <Team />
      <Process />
      <Testimonials />
      <Contact />
    </>
  );
}
