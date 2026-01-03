import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Schedule from "./components/Schedule";
import Tickets from "./components/Tickets";
import Footer from "./components/Footer";
import CardNavHeader from "./components/CardNav/CardNavHeader";

function App() {
  return (
    <div className="w-screen h-auto bg-stone-300 m-0 p-0">
      <CardNavHeader />
      <Hero />
      <About />
      <Schedule />
      <Tickets />
      <Footer />
    </div>
  );
}

export default App;
