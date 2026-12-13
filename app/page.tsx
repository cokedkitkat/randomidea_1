import Hero from "./components/hero/Hero";
import Statement from "./components/sections/Statement";
import Companions from "./components/sections/Companions";
import Whispers from "./components/sections/Whispers";
import Play from "./components/sections/Play";
import StepIn from "./components/sections/StepIn";
import Footer from "./components/footer/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Companions />
      <Whispers />
      <Play />
      <StepIn />
      <Footer />
    </>
  );
}
