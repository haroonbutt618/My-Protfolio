
import Navbar from "./Components/Navbar"
import Home from "./Components/Home";
import About from "./Components/About";
import Learned from "./Components/Learned";
import Projects from "./Components/Projects";
import Footer from "./Components/Footer";

function App() {

  return (
    <>
      <div className='bg-[#0e1323] h-auto w-full overflow-hidden'>
        <Navbar />
        <Home />
        <About />
        <Learned />
        <Projects />
        <Footer/>
      </div>
    </>
  )
}

export default App;
