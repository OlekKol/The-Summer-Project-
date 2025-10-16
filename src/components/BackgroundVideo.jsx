import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";
import { useLocation } from "react-router-dom";
import "../scss/main.css";

export default function BackgroundVideo() {
  const { Themes, currentTheme } = useContext(ThemeContext);
  const videos = Themes[currentTheme]?.backgroundVideos || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setCurrentIndex(0);
  }, [currentTheme]);


  const handleEnded = () => {
    if (videos.length > 1) {
      setCurrentIndex((prev) => (prev + 1 < videos.length ? prev + 1 : 0));
    }
  };

  if (videos.length === 0) return null;

  const isMainPage = location.pathname === "/a1";

  return (
    <video
      key={currentIndex}
      src={videos[currentIndex]}
      autoPlay
      muted

      loop={videos.length === 1}
      className={`background-video ${!isMainPage ? "blurred" : ""}`}
      onEnded={handleEnded}
    />
  );
}