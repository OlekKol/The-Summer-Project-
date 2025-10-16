import React, { createContext, useState, useMemo, useEffect } from "react";


import MCBG from "../assets/MCStuff/mcbg.mp4";

import TransitionCave from "../assets/MCStuff/Cave3na3ff.mp4";
import ButtonCM from "../assets/MCStuff/ButtonCM.png";

import Ice from "../assets/TMStuff/Ice.mp4";
import IceBG2 from "../assets/TMStuff/IceBG2.mp4";
import IceBG3 from "../assets/TMStuff/IceBG3.mp4";
import IceBG4 from "../assets/TMStuff/IceBG4.mp4";
import TMTransitionVid from "../assets/TMStuff/T_TransitionVid.mp4";
import ButtonTM from "../assets/TMStuff/ButtonTM4.png";

import AnimeBg1 from "../assets/AnimeStuff/AnimeBG.mp4";
import AnimeTransitionVid from "../assets/AnimeStuff/A_TransitionVid.mp4";
import Anime1 from "../assets/AnimeStuff/1.png";
import Anime2 from "../assets/AnimeStuff/2.png";
import Anime3 from "../assets/AnimeStuff/3.png";
import Anime4 from "../assets/AnimeStuff/4.png";
import Anime5 from "../assets/AnimeStuff/5.png";
import Anime6 from "../assets/AnimeStuff/6.png";
import Anime7 from "../assets/AnimeStuff/7.png";
import Anime8 from "../assets/AnimeStuff/8.png";
import Anime9 from "../assets/AnimeStuff/9.png";
import Anime10 from "../assets/AnimeStuff/10.png";
import Anime11 from "../assets/AnimeStuff/11.png";
import Anime12 from "../assets/AnimeStuff/12.png";
import Anime13 from "../assets/AnimeStuff/13.png";
import Anime14 from "../assets/AnimeStuff/14.png";
import Anime15 from "../assets/AnimeStuff/15.png";
import Anime16 from "../assets/AnimeStuff/16.png";
import Anime17 from "../assets/AnimeStuff/17.png";
import Anime18 from "../assets/AnimeStuff/18.png";
import Anime19 from "../assets/AnimeStuff/19.png";
import Anime20 from "../assets/AnimeStuff/20.png";
import Anime21 from "../assets/AnimeStuff/21.png";
import Anime22 from "../assets/AnimeStuff/22.png";
import Anime23 from "../assets/AnimeStuff/23.png";
import Anime24 from "../assets/AnimeStuff/24.png";
import Anime25 from "../assets/AnimeStuff/25.png";

import Tenis from "../assets/TennisStuff/tenisbg.mp4";
import TenisTransitionVid from "../assets/TennisStuff/SerwisNBG.mp4";
import TButton from "../assets/TennisStuff/RogerFButton.jpg";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const animeImages = useMemo(
    () => [
      Anime1, Anime2, Anime3, Anime4, Anime5, Anime6, Anime7, Anime8, Anime9,
      Anime10, Anime11, Anime12, Anime13, Anime14, Anime15, Anime16, Anime17,
      Anime18, Anime19, Anime20, Anime21, Anime22, Anime23, Anime24, Anime25,
    ],
    []
  );

  const pickRandom = (arr, count) => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const [currentTheme, setCurrentTheme] = useState("Minecraft");

  const [Themes, setThemes] = useState({
    Minecraft: {
      backgroundVideos: [MCBG],
      transitionVideos: Array(5).fill(TransitionCave),
      transitionVideo: TransitionCave,
      transitionDuration: 3500,
      buttonImgs: Array(8).fill(ButtonCM),
      font: "'Press Start 2P', cursive",
    },
    Trackmania: {
      backgroundVideos: [Ice, IceBG2, IceBG3, IceBG4],
      transitionVideos: Array(5).fill(TMTransitionVid),
      transitionVideo: TMTransitionVid,
      transitionDuration: 3500,
      buttonImgs: Array(8).fill(ButtonTM),
      font: "'Orbitron', sans-serif",
    },
    Anime: {
      backgroundVideos: [AnimeBg1],
      transitionVideos: Array(5).fill(AnimeTransitionVid),
      transitionVideo: AnimeTransitionVid,
      transitionDuration: 5000,
      buttonImgs: [],
      font: "'Patrick Hand', cursive",
    },
    Tenis: {
      backgroundVideos: [Tenis],
      transitionVideos: Array(5).fill(TenisTransitionVid),
      transitionVideo: TenisTransitionVid,
      transitionDuration: 9000,
      buttonImgs: Array(8).fill(TButton),
      font: "'Montserrat', cursive",
    },
  });


  useEffect(() => {
    setThemes((prev) => ({
      ...prev,
      Anime: {
        ...prev.Anime,
        buttonImgs: pickRandom(animeImages, 8),
        transitionVideo: pickOne(prev.Anime.transitionVideos),
      },
    }));
  }, [animeImages]);


  const switchTheme = (themeName) => {
    if (!Themes[themeName]) return;

    setThemes((prev) => {
      const updated = { ...prev };

      if (themeName === "Anime") {
        updated.Anime = {
          ...updated.Anime,
          buttonImgs: pickRandom(animeImages, 8),
          transitionVideo: pickOne(updated.Anime.transitionVideos),
        };
      }

      if (themeName === "Minecraft") {
        updated.Minecraft = {
          ...updated.Minecraft,
          transitionVideo: pickOne(updated.Minecraft.transitionVideos),
        };
      }

      if (themeName === "Trackmania") {
        updated.Trackmania = {
          ...updated.Trackmania,
          transitionVideo: pickOne(updated.Trackmania.transitionVideos),
        };
      }

      if (themeName === "Tenis") {
        updated.Tenis = {
          ...updated.Tenis,
          transitionVideo: pickOne(updated.Tenis.transitionVideos),
        };
      }

      return updated;
    });

    setCurrentTheme(themeName);
  };

  return (
    <ThemeContext.Provider value={{ Themes, currentTheme, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}