import React from "react";
import StarsBackground from "./components/StarsBackground";
import ShootingStars from "./components/ShootingStars";
import HeroSection from "./components/header/HeroSection";
import "./App.css";
import Navbar from "./components/header/Navbar";
import BackgroundDecor from "./components/BackgroundDecor";
import Main from "./components/Main/Main";
import CursorTrail from "./components/CursorTrail";
import SplashScreen from "./components/SplashScreen";


function App() {
  return (
    <div className="App">
      <SplashScreen />
      <BackgroundDecor />
      <StarsBackground />
      <ShootingStars />
      <Navbar />
      <HeroSection />
      <Main />
      <CursorTrail />
   
    </div>
  );
}

export default App;
