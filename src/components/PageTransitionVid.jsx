import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";
import "../scss/main.css";

export default function PageTransitionVideo() {
  const { Themes, currentTheme } = useContext(ThemeContext);
  const { transitionVideo, transitionDuration } = Themes[currentTheme];
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timeout = setTimeout(() => setVisible(false), transitionDuration);
    return () => clearTimeout(timeout);
  }, [currentTheme, transitionDuration]);

  return (
    visible && (
      <video
        key={currentTheme + Date.now()} 
        className="transition-video"
        src={transitionVideo}
        autoPlay
        muted
        playsInline
        style={{
          animation: `fadeOut ${transitionDuration / 300}s ease forwards`,
        }}
      />
    )
  );
}