import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Historia } from "@/components/Historia";
import { Informacoes } from "@/components/Informacoes";
import { ManualConvidados } from "@/components/ManualConvidados";
import { Presentes } from "@/components/Presentes";
import { Rsvp } from "@/components/Rsvp";
import { Mural } from "@/components/Mural";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Historia />
        <Informacoes />
        <ManualConvidados />
        <Presentes />
        <Rsvp />
        <Mural />
      </main>
      <Footer />
    </>
  );
}
