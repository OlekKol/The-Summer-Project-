import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";
import GitLogo from "../assets/logos/gitlogo.png";

function GameDownloadButton() {
  const { Themes, currentTheme } = useContext(ThemeContext);
  const theme = Themes[currentTheme];
  const themeImgs = theme.buttonImgs;
  const themeFont = theme.font;

  let buttonImg1, buttonImg2, buttonImg3;

  if (themeImgs.length >= 3) {
    const shuffled = [...themeImgs].sort(() => Math.random() - 0.5);
    buttonImg1 = shuffled[0];
    buttonImg2 = shuffled[1];
    buttonImg3 = shuffled[2];
  } else {
    buttonImg1 = themeImgs[0];
    buttonImg2 = themeImgs[0];
    buttonImg3 = themeImgs[0];
  }

  return (
    <div className="download-buttons">

      <a
        href="https://github.com/OlekKol/DoStronyInternetowej/releases/latest/download/main.exe"
        target="_blank"
        rel="noopener noreferrer"
        className="png-btn"
        style={{ fontFamily: themeFont }}
      >
        <img src={buttonImg1} alt="Button 1" />
        <span>~~ The Other World ~~</span>
        <img src={GitLogo} alt="GitHub logo" />
        <span>Download</span>
      </a>

      <a
        href="https://github.com/OlekKol/DSI2/releases/tag/v1prbblylast"
        target="_blank"
        rel="noopener noreferrer"
        className="png-btn"
        style={{ fontFamily: themeFont }}
      >
        <img src={buttonImg2} alt="Button 2" />
        <span>~~ Slime Adventure ~~</span>
        <img src={GitLogo} alt="GitHub logo" />
        <span>Download</span>
      </a>


      <a
        href="https://olekkol.github.io/Chess2/" 
        target="_blank"
        rel="noopener noreferrer"
        className="png-btn"
        style={{ fontFamily: themeFont }}
      >
        <img src={buttonImg3} alt="Chess Button" />
        <span> ~~ Chessboard Game ~~ </span>
        <img src={GitLogo} alt="GitHub logo" />
        <span>Play</span>
      </a>
    </div>
  );
}

export default GameDownloadButton;
