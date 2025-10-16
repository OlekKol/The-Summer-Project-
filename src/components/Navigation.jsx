import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";


const buttonData = [
  { to: "/a1", label: "Theme(s)", external: false },
  { to: "/a2", label: "Info Page", external: false },
  { to: "/a3", label: "Umiejetnosci", external: false },
  { to: "/a4", label: "Projekty", external: false },
  { to: "/a5", label: "Umiejetnosci miekkie", external: false },
  { to: "/a6", label: "Hobby", external: false },
  { to: "https://www.linkedin.com/in/olek-k-0ab3a6389/", label: "LinkedIn", external: true },
  { to: "https://github.com/OlekKol?tab=repositories", label: "GitHub", external: true },
];

export default function Navigation() {
  const { Themes, currentTheme, switchTheme } = useContext(ThemeContext);
  const themeImgs = Themes[currentTheme].buttonImgs;
  const themeFont = Themes[currentTheme].font; 

  return (
    <nav className="navbar" style={{ fontFamily: themeFont }}>
      {buttonData.map((btn, index) =>
        btn.external ? (
          <a
            key={index}
            href={btn.to}
            target="_blank"
            rel="noopener noreferrer"
            className="png-btn"
          >
            <img src={themeImgs[index]} alt={btn.label} />
            <span>{btn.label}</span>
          </a>
        ) : (
          <Link
            key={index}
            to={btn.to}
            className="png-btn"
          >
            <img src={themeImgs[index]} alt={btn.label} />
            <span>{btn.label}</span>
          </Link>
        )
      )}
    </nav>
  );
}
