
import Navbar from './components/Navbar';
import Curosel from './components/Curosel';
import Hotel_Resorts from '../components/Hotel_Resorts';
import About from '../components/About';
import Curatedoffers from '../components/Curatedoffers';
import Experience from '../components/Experience';
import Loyalty from '../components/Loyalty';
import Footer from '../components/Footer';
import FAQ from '../components/FAQ';
// import Contact_us from '../pages/Contact_us';
import Sidebar from '../components/Sidebar';
import "@fortawesome/fontawesome-free/css/all.min.css";
function App() {
  return (
    <>
      <Navbar />
      <Curosel />
      <Hotel_Resorts/>
      <About/>
      <Curatedoffers/>
      <Experience/>
      <FAQ/>
      <Loyalty/>
      {/* <Contact_us/> */}
      <Footer/>
    </>
  );
}

export default App;
