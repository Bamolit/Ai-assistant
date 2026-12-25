"use client";

import { useChat } from "@ai-sdk/react";
import { generateAssistantImage } from "@/app/action";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import { usePathname } from "next/navigation";
import { stat } from "fs";
import { chatTransport } from "../lib/server-chat-transport";
import { getChatTurns } from "../lib/chat-messages";

const WorkPlaceContext = createContext<WorkProvider | null>(null);
export const useWorkPlaceContext = () => {
  const context = useContext(WorkPlaceContext);
  if (!context) {
    throw new Error("");
  }
  return context;
};

export const WorkPlace = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setisGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);

  const { messages, sendMessage, status, error } = useChat({ transport: chatTransport });
  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;

  const turns = getChatTurns(messages);

  const send = async (prompt: string) => {
    if (isImagePage) {
      setisGeneratingImage(true);
      const generateImage = await generateAssistantImage(prompt);
      setisGeneratingImage(false);
      setImage(generateImage);
    } else {
      await sendMessage({ text: prompt });
    }
  };
  return (
    <WorkPlaceContext.Provider
      value={{
        turns,
        error: "",
        image,
        pending,
        send,
      }}
    >
      {children}
    </WorkPlaceContext.Provider>
  );
};
