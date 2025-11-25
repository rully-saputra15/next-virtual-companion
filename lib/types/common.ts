export type Role = "user" | "model";
export type Emotion = "greeting" | "sad" | "angry" | "cheers" | "happy";
export type Nullable<T> = T | null;
export type ChatHistory = {
  role: "user" | "model";
  parts: Array<{ text: string }>;
};

export type ChatApiParams = {
  newMessage: string;
  history: Array<ChatHistory>;
};

export type TGenerateTextFromAudioParams = {
  file: Blob;
};

export type TChatResponseData = {
  message: string;
  emotion: Emotion;
  cta: Nullable<{
    text: string;
    link: string;
  }>;
};

export type ApiResponse<T> = {
  status: string;
  statusCode: number;
  data: T;
};

export type Phase = "intro" | "conversation" | "end";
export type TChat = {
  message: string;
  emotion?: Emotion;
  phase: Phase;
};

export type ReactQueryParams<T> = {
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
};

export type TChatAPIResponse = ApiResponse<TChatResponseData>;
export type TGenerateTextFromAudioResponse = ApiResponse<string>;
