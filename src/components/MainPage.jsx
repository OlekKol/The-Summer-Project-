import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";

export default function MainPage() {
  const { Themes, switchTheme, currentTheme } = useContext(ThemeContext);

  return (
    <div
      className="mainPage"
      style={{ fontFamily: Themes[currentTheme].font }} 
    >
      <h2>Current Theme: {currentTheme}</h2>

      <div className="theme-buttons">
        {Object.keys(Themes).map((themeName, idx) => {
          const theme = Themes[themeName]; 
          return (
            <button
              key={themeName}
              className="theme-btn"
              style={{ fontFamily: theme.font }} 
              onClick={() => switchTheme(themeName)}
            >
              <img src={theme.buttonImgs[0]} alt={themeName} /> 
              <span>{themeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}