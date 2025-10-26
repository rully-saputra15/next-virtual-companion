import { ChatApiParams, TGenerateTextFromAudioParams } from "../types/common";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_API;

const api = {
  startChat: (payload: ChatApiParams) => {
    return fetch(`${BASE_URL}/v1/virtual-friend`, {
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        data: payload,
      }),
    });
  },
  generateTextFromAudio: (payload: TGenerateTextFromAudioParams) => {
    const formData = new FormData();
    formData.append("audio", payload.file);
    return fetch(`${BASE_URL}/v1/interview/audio`, {
      method: "POST",
      body: formData,
    });
  },
};

export default api;
