import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

import Game1 from "../../assets/Games/Minecraft.jpg";
import Game2 from "../../assets/Games/TrackmaniaWallpaper.jpg";
import Game3 from "../../assets/Games/Wiedzmin.jpg";
import Game4 from "../../assets/Games/CivV.jpg";
import Game5 from "../../assets/Games/CivVI.jpg";
import Game6 from "../../assets/Games/CivVII.jpg";
import Game7 from "../../assets/Games/Cyberpunk.jpg";
import Game8 from "../../assets/Games/DirtRally.jpg";

export default function VideoGames() {
  const { Themes, currentTheme } = useContext(ThemeContext);

  const games = [
    { name: "Gra 1", logo: Game1, description: "Na tej grze sie wychowałem (Top 100 The Bridge player on hypixel)." },
    { name: "Gra 2", logo: Game2, description: "Trackmania... fajna gra, co moge wiecej powiedziec" },
    { name: "Gra 3", logo: Game3, description: "Wiedzmin 1,2,3 bardziej ulubiona gra mojego ojca niz moja troche nie moj styl" },
    { name: "Gra 4", logo: Game4, description: "Civ V - jeszcze u ojca na kolanie" },
    { name: "Gra 5", logo: Game5, description: "Civ VI - tu juz byłem koksem" },
    { name: "Gra 6", logo: Game6, description: "CivVII - uważam, że spoko concept ale troch droga (nie ja kupowalem)" },
    { name: "Gra 7", logo: Game7, description: "Cyberpunk graficznie bomba ciekawszy na modach" },
    { name: "Gra 8", logo: Game8, description: "Jedna z najleprzych gier racingowych" },

  ];

  return (
    <div className="skills-page" style={{ fontFamily: Themes[currentTheme].font }}>
      <h2>Video Games</h2>
      <div className="skills-list">
        {games.map((game, idx) => (
          <div className="skill-item" key={idx}>
            <img src={game.logo} alt={game.name} />
            <p>{game.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}