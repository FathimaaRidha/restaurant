import Recat from "react";
import AboutSection from "./components/AboutSection.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import MenuSection from "./components/MenuSection.jsx";


function App () {
  return (
    <div>
      <Header/>
      <AboutSection/>
      <MenuSection/>
      <Footer/>
    </div>
  );
};
export default App;