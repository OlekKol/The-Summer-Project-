import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";

import { ThemeProvider } from "./components/ThemeContext";
import BackgroundVideo from "./components/BackgroundVideo";
import PageTransitionVideo from "./components/PageTransitionVid";
import Navigation from "./components/Navigation";
import MainPage from "./components/MainPage"; 
import InfoPage from "./components/InfoPage";
import SkillsPage from "./components/SkillsPage";
import GameDownload from "./components/GameDownload";
import SoftAbilitys from "./components/SoftAbilitys";
import Hobby from "./components/PHobby";


function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <BackgroundVideo />
        <PageTransitionVideo />

        <header className="header">
          <Navigation />
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/a1" element={<MainPage />} /> 
            <Route path="/a2" element={<InfoPage />} />
            <Route path="/a3/*" element={<SkillsPage />} />
            <Route path="/a4" element={<GameDownload />} />
            <Route path="/a5" element={<SoftAbilitys />} />
            <Route path="/a6" element={<Hobby />} />
            <Route path="/a7" element={<MainPage />} />
            <Route path="/a8" element={<MainPage />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);