import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

import Tenis from "../../assets/Uncategorized/Tenis.jpg";
import Siatkowka from "../../assets/Uncategorized/Siatkowka.jpg";
import Matematyka from "../../assets/Uncategorized/Matematyka.jpg";
import Infa from "../../assets/Uncategorized/Infa.jpg";
import Fizyka from "../../assets/Uncategorized/Fizyka.jpg";

export default function IRL() {
  const { Themes, currentTheme } = useContext(ThemeContext);

  const hobbies = [
    { name: "Tenis", logo: Tenis, description: "W tenisa profesjonalnie" },
    { name: "Siatkówka", logo: Siatkowka, description: "W siatkę całkiem nieźle" },
    { name: "Matematyka", logo: Matematyka, description: "W matmę pomiędzy 5 a 4" },
    { name: "Informatyka", logo: Infa, description: "W Informatykę mam nadzieję, że potym jak każdy pokaże swoje projekty, to jeszcze dalej będę GM-em" },
    { name: "Fizyka", logo: Fizyka, description: "Przekształcanie wzorów.exe" },
  ];

  return (
    <div className="skills-page" style={{ fontFamily: Themes[currentTheme].font }}>
      <h2>IRL</h2>
      <div className="skills-list">
        {hobbies.map((hobby, idx) => (
          <div className="skill-item" key={idx}>
            <img src={hobby.logo} alt={hobby.name} />
            <p>{hobby.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}