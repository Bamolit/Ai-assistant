type ChatTurn = {
  id: string;
  prompt: string;
  answer: string;
};

type GenerateImage = {
  url: string;
  prompt: string;
};

type WorkProvider = {
  error: String | null;
  image: GenerateImage | null;
  pending: boolean;
  send: (promp: string) => Promise<void>;
  turns: ChatTurn[];
};
