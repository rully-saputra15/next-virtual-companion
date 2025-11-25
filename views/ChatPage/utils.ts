import { Emotion } from "@/lib/types/common";

export const getEmojiAsset = (emotion?: Emotion) => {
  let animoji: string = '';
  switch (emotion) {
    case "greeting":
      animoji = "/avatar/greeting.mp4";
      break;
    case "angry":
      animoji = "/avatar/angry.mp4";
      break;
    case "cheers":
      animoji = "/avatar/cheers.mp4";
      break;
    case "happy":
      animoji = "/avatar/happy.mp4";
      break;
    case "sad":
      animoji = "/avatar/sad.mp4";
      break;
    default:
      animoji = "/avatar/greeting.mp4";
      break;
  }
  return animoji;
};
