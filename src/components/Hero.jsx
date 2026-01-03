import heroDesktop from "../assets/hero.svg";
import heroMobile from "../assets/hero-mobile.svg";

function Hero() {
  return (
    <section id="hero">
      <img
        src={heroDesktop}
        alt="Hero desktop"
        className="hidden md:block w-full shadow-2xl"
      />

      <img
        src={heroMobile}
        alt="Hero mobile"
        className="block md:hidden w-full shadow-2xl"
      />
    </section>
  );
}

export default Hero;