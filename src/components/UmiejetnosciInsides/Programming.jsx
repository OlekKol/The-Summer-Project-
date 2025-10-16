import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

import ReactLogo from "../../assets/logos/react.svg";
import JSLogo from "../../assets/logos/js.png";
import HTMLLogo from "../../assets/logos/html.png";
import CSSLogo from "../../assets/logos/css.png";
import SCSSLogo from "../../assets/logos/Scss.png";
import PythonLogo from "../../assets/logos/python.png";
import SQLiteLogo from "../../assets/logos/SQLite.jpg";

export default function Programming() {
  const { Themes, currentTheme } = useContext(ThemeContext);

  const skills = [
    { name: "React", logo: ReactLogo, description: "Po tym projekcie widać mój poziom w React!" },
    { name: "JavaScript", logo: JSLogo, description: "Podstawy JS opanowane." },
    { name: "HTML5", logo: HTMLLogo, description: "Struktury stron ogarniam w 100%." },
    { name: "CSS3", logo: CSSLogo, description: "Stylowanie i animacje w CSS/SCSS." },
    { name: "SCSS", logo: SCSSLogo, description: "Stylowanie w SCSS ułatwia życie, jak w tym projekcie." },
    { name: "Python", logo: PythonLogo, description: "Po projektach widać ewolucję mojego poziomu Pythona." },
    { name: "SQLite", logo: SQLiteLogo, description: "W procesie się uczenia." },
  ];

  return (
    <div className="skills-page" style={{ fontFamily: Themes[currentTheme].font }}>
      <h2>Programowanie</h2>
      <div className="skills-list">
        {skills.map((skill, idx) => (
          <div className="skill-item" key={idx}>
            <img src={skill.logo} alt={skill.name} />
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
