import Hero from "./Components/App-Components/Body/Hero";
import SectionFour from "./Components/App-Components/Body/SectionFour";
import Services from "./Components/App-Components/Body/Services";
import Testimonial from "./Components/App-Components/Body/Testimonial";
import Footer from "./Components/App-Components/Footer/Footer";
import Navbar from "./Components/App-Components/Header/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Testimonial />
      <SectionFour />
      <Footer />
    </>
  );
}

export default App;
