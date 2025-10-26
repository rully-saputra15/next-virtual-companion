import { useMutation } from "@tanstack/react-query";
import api from "../api";
import {
    ReactQueryParams,
  TGenerateTextFromAudioParams,
  TGenerateTextFromAudioResponse,
} from "../types/common";

const useGenerateTextFromAudio = (options?: ReactQueryParams<TGenerateTextFromAudioResponse>) =>
  useMutation({
    mutationFn: async (
      payload: TGenerateTextFromAudioParams
    ): Promise<TGenerateTextFromAudioResponse> => {
      const res = await api.generateTextFromAudio(payload);
      const jsonData: TGenerateTextFromAudioResponse = await res.json();
      if (!res.ok) {
        throw new Error(res.statusText);
      }
      return jsonData;
    },
    onSuccess: options?.onSuccess,
    onError: options?.onError
  });

export default useGenerateTextFromAudio;
