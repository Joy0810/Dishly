import React, { useState } from 'react'; // Import useState
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RecipeDetails from "./pages/RecipeDetails.jsx";
import Favorites from "./pages/Favorites.jsx";
import './App.css';
import Navbar from './components/Navbar.jsx';
import Aurora from './components/Aurora.jsx';
import Footer from './components/Footer.jsx';

function App() {
  // State to force Home to remount
  const [homeKey, setHomeKey] = useState(0);

  // Function to trigger the reset
  const resetHome = () => {
    setHomeKey(prev => prev + 1); // Incrementing key forces remount
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Optional: Scroll to top
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Aurora
        colorStops={["#6685ff", "#a3b2f0", "#5227ff"]}
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      />
      
      {/* Pass the reset function to Navbar */}
      <Navbar onLogoClick={resetHome} />
      
      <div style={{ flex: 1 }}>
        <Routes>
          {/* Add the key here! When key changes, Home completely resets */}
          <Route path='/' element={<Home key={homeKey} />} />
          <Route path='/recipe/:id' element={<RecipeDetails />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </div>

      <Footer /> 
    </div>
  );
}

export default App;