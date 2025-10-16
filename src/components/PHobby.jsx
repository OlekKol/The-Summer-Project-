import React, { useState, useContext, useEffect } from "react";
import "../scss/main.css";
import { ThemeContext } from "./ThemeContext";
import programmingImg from "../assets/programming.jpg";
import comboImg from "../assets/Combo.jpg";
import musicImg from "../assets/music.jpg";


export default function HobbyList() {
  const [showHobbies, setShowHobbies] = useState(false);


  const { Themes, currentTheme } = useContext(ThemeContext);
  const themeData = Themes[currentTheme];
  const buttonImg = themeData.buttonImgs?.[0];

  const hobbies = [
    { name: "Programowanie", img: programmingImg },
    { name: "Programowanie i Słuchanie muzyki", img: comboImg },
    { name: "Słuchanie muzyki", img: musicImg },
  ];




  return (
    <div className="hobby-list-wrapper" style={{ fontFamily: themeData.font }}>
        <>
          <button
            className="HobbyState-btn"
            onClick={() => setShowHobbies(!showHobbies)}
            style={{ fontFamily: themeData.font }}
          >
            <img src={buttonImg} alt="" />
            <span>Kliknij aby ujawnić/schować hobby</span>
          </button>

          {showHobbies && (
            <>
              <h2 className="hobby-title">Moimi hobby są:</h2>
              <div className="hobby-items fade-in">
                {hobbies.map((hobby, index) => (
                  <div className="hobby-item" key={index}>
                    {hobby.img && <img src={hobby.img} alt={hobby.name} />}
                    <span>{hobby.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      
    </div>
  );
}
