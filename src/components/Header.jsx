import About from "./About";
import Schedule from "./Schedule";
import Tickets from "./Tickets";
import Hero from "./Hero";

function Header() {
  return (
    <header className="w-screen h-10 bg-transparent backdrop-blur-sm flex justify-center items-center shadow-xl">
      <div className="flex text-1xs text-stone-900 font-mono gap-7 ">
        <a href="#hero">
          <h1>Início</h1>
        </a>
        <a href="#about">
          <h1>Sobre</h1>
        </a>
        <a href="#schedule">
          <h1>Programação</h1>
        </a>
        <a href="#tickets">
          <h1>Ingressos</h1>
        </a>
      </div>
    </header>
  );
}

export default Header;
