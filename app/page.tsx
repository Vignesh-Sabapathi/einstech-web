import Hero from "../components/Hero";
import Section from "../components/Section";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />

      <Section title="Who We Are">
        <p>
          We are engineers, learners, and builders driven by curiosity and
          first-principles thinking.
        </p>
        <p>
          Einstech was born from a deep interest in Artificial Intelligence,
          Quantum computing, and foundational software systems.
        </p>
      </Section>

      <Section title="What We Are Working Towards">
        <p>• Applied Artificial Intelligence</p>
        <p>• Quantum-inspired computation</p>
        <p>• Secure and scalable systems</p>
        <p>• Automation that amplifies human capability</p>
      </Section>

      <Footer />
    </main>
  );
}