import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Apps from "@/components/Apps";
import StyleMate from "@/components/StyleMate";
import SubmitProblem from "@/components/SubmitProblem";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-zinc-950 min-h-screen">
      <Navbar />
      <Hero />
      <Mission />
      <Apps />
      <StyleMate />
      <SubmitProblem />
      <Footer />
    </main>
  );
}
