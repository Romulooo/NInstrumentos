import HeroScroll from './components/HeroScroll/HeroScroll.jsx';
import Service from './components/Service/Service.jsx'
import ProductSlider from './components/ProductsSlider/ProductSlider.jsx';
import About from './components/About/About.jsx';
import Qualities from './components/Qualities/Qualities.jsx';
import Clients from './components/Clients/Clients.jsx';
import Action from "./components/Action/Action.jsx"
import Footer from './components/Footer/Footer.jsx';

function App() {
  return (
    <main>

      <HeroScroll />
      <Service/>
      <ProductSlider />
      <About/>
      <Qualities/>
      <Clients/>
      <Action />
      <Footer />

    </main>
  );
}



export default App;