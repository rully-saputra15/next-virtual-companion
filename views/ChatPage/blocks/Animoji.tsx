import React from "react";
import { getEmojiAsset } from "../utils";
import { Emotion } from "@/lib/types/common";

type Props = {
  emotion?: Emotion;
  className?: string;
};
const Animoji = ({ emotion, className }: Props) => {
  return (
    <video
      width="200"
      height="200"
      loop
      autoPlay
      className={className}
      muted
      playsInline
      disablePictureInPicture
      preload="metadata"
      key={emotion}
    >
      <source src={getEmojiAsset(emotion)} type="video/mp4" />
    </video>
  );
};

export default Animoji;
