import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Admissions from "./components/Admissions";
import Academics from "./components/Academics";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <Admissions />
      <Academics />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
