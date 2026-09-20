import { Nav } from "@/components/layout/Nav";
import { AncoraHash } from "@/components/layout/AncoraHash";
import { Hero } from "@/components/layout/Hero";
import { Historia } from "@/components/sections/Historia";
import { Informacoes } from "@/components/sections/Informacoes";
import { ManualConvidados } from "@/components/sections/ManualConvidados";
import { Presentes } from "@/components/presentes/Presentes";
import { Rsvp } from "@/components/rsvp/Rsvp";
import { Mural } from "@/components/recados/Mural";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <AncoraHash />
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
