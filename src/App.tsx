import Header from "./components/Header";
import Hero from "./components/Hero";
import InstitutionalIdentity from "./components/InstitutionalIdentity";
import SocialLinks from "./components/SocialLinks";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <div className="bg-layer" aria-hidden="true" />
      <a href="#links" className="skip-link">
        پرش به پیوندها
      </a>
      <Header />
      <main>
        <Hero />
        <SocialLinks />
        <InstitutionalIdentity />
      </main>
      <Footer />
    </div>
  );
}
