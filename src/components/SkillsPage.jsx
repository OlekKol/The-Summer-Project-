import React, { useContext } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";

import Programming from "./UmiejetnosciInsides/Programming";
import VideoGames from "./UmiejetnosciInsides/VideoGames";
import IRL from "./UmiejetnosciInsides/IRL";


import ProgrammingImg from "../assets/Programowanie.jpg";
import VideoGamesImg from "../assets/videogamesRepresentation.jpg";
import IRLImg from "../assets/TouchGrass.webp";

export default function SkillsPage() {
  const { Themes, currentTheme } = useContext(ThemeContext);
  const location = useLocation();

  const sections = [
    { to: "/a3/programming", label: "Programowanie", img: ProgrammingImg },
    { to: "/a3/videogames", label: "Video Games", img: VideoGamesImg },
    { to: "/a3/irl", label: "IRL", img: IRLImg },
  ];

  const isSubPage = location.pathname !== "/a3";

  return (
    <div className="skills-page" style={{ fontFamily: Themes[currentTheme].font }}>
      <h2>Umiejętności</h2>

      {!isSubPage ? (
        <div className="skills-buttons">
          {sections.map((section, idx) => (
            <Link
              key={idx}
              to={section.to}
              className="theme-btn"
              style={{ fontFamily: Themes[currentTheme].font }}
            >
              <img src={section.img} alt={section.label} />
              <span>{section.label}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="skills-buttons">
          <Link to="/a3" className="back-btn">
            ← Powrót
          </Link>
        </div>
      )}

      <div className="skills-content">
        <Routes>
          <Route path="programming" element={<Programming />} />
          <Route path="videogames" element={<VideoGames />} />
          <Route path="irl" element={<IRL />} />
        </Routes>
      </div>
    </div>
  );
}
