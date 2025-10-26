"use client";

import React, { useEffect, useRef } from "react";

const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.2;

    const playAudio = async () => {
      try {
        console.log("Music from https://freetouse.com/");
        await audio.play();
      } catch (err) {
        // If autoplay is blocked, play on first user interaction
        const handleInteraction = async () => {
          try {
            await audio.play();
            document.removeEventListener("click", handleInteraction);
            document.removeEventListener("touchstart", handleInteraction);
          } catch (e) {
            console.error("Failed to play audio:", e);
          }
        };

        document.addEventListener("click", handleInteraction, { once: true });
        document.addEventListener("touchstart", handleInteraction, {
          once: true,
        });
      }
    };

    playAudio();

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <audio ref={audioRef} loop preload="auto">
      <source src="/music/backgroundMusic.mp3" type="audio/mpeg" />
    </audio>
  );
};

export default BackgroundMusic;
