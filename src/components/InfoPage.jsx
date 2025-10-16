import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";

export default function InfoPage() {
  const { Themes, currentTheme } = useContext(ThemeContext);

  return (
    <div
      className="info-page"
      style={{ fontFamily: Themes[currentTheme].font }}
    >
      <h1>O Projekcie</h1>
      <p>
        Ten projekt to taki jeden wielki portal w React, gdzie
        wszystko jest customizowalne w zależności od wybranej tematyki. WSZYSTKO!
        tło, fonty, przyciski, a nawet animacje przejść stron zaleznie od motywu.
      </p>
      <h2>Dostepne motywy:</h2>
      <ul>
        {Object.keys(Themes).map((theme) => (
          <li key={theme}>
            <strong>{theme}</strong> Do wybrania w Theme(s)
          </li>
        ))}
      </ul>

      <p>
        Całość zrobiona w React, z użyciem React Router do nawigacji i SCSS
        do stylowania.
      </p>
      <p>
        Autor: Aleksander Kolodziejczak, na zleczenie Adriana Poniatowskiego 2024/05 a w sumie to 9.10.2025 - 17.10.2025 ᕙ(`▿´)ᕗ
      </p>
    </div>
  );
}