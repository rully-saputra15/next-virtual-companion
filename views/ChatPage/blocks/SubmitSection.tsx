import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CLASSNAMES } from "@/config/animation";
import { cn } from "@/lib/utils";
import React from "react";
import { useChatPageContext } from "../useChatPage";
import { Separator } from "@/components/ui/separator";
import { CircleStop, Loader, Mic } from "lucide-react";

const SubmitSection = () => {
  const {
    answer,
    handleChangeAnswer,
    handleSendMessage,
    isGeneratingTextFromAudio,
    isStartRecorded,
    handleRecordAudio,
    handleStopRecordAudio,
  } = useChatPageContext();
  return (
    <div
      className={cn(
        "w-full gap-2 px-5 invisible opacity-0 mt-4 space-y-2 flex flex-col items-center",
        CLASSNAMES.CHAT.SHARE_STORY
      )}
    >
      <Textarea
        placeholder="...."
        value={answer}
        rows={6}
        className="min-h-20"
        onChange={(ev) => handleChangeAnswer(ev.currentTarget.value)}
      />
      <Button
        onClick={handleSendMessage}
        className="main_button text-black w-full"
      >
        Send
      </Button>
      <Separator className="mt-2" />
      <div
        className="p-4 cursor-pointer aspect-square rounded-full flex items-center justify-center shadow-md"
        onClick={isStartRecorded ? handleStopRecordAudio : handleRecordAudio}
      >
        {isGeneratingTextFromAudio ? (
          <Loader className="animate-pulse" />
        ) : isStartRecorded ? (
          <CircleStop />
        ) : (
          <Mic />
        )}
      </div>
    </div>
  );
};

export default SubmitSection;
