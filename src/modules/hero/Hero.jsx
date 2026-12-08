import Section from "../../shared/Section";
import HeroPanel from "./HeroPanel";
import HeroIntro from "./HeroIntro";
import "./hero.css";

export default function Hero() {
  return (
    <Section id="whoami" tone="hero">
      <div className="hero-grid">
        <HeroPanel />
        <HeroIntro />
      </div>
    </Section>
  );
}
