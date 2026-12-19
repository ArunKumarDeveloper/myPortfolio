import  Loader  from './Components/Loader';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Projects from './Components/Projects';
import Skills from './Components/Skills';
import Resume from './Components/Resume';
import Certificates from './Components/Certificates'
import './App.css';
import Footer from './Components/Footer';

function App() {
  return (
    <div className="portfolio-viewport"> 
      <Loader>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Resume />
      <Certificates />
      <Footer />
      </Loader>
    </div>
  );
}

export default App;

