import { ChatTransport, UIMessage } from "ai";
import { streamChat } from "../action";

export const chatTransport: ChatTransport<UIMessage> = {
  sendMessages: ({ messages }) => streamChat(messages),
  reconnectToStream: async () => null,
};
