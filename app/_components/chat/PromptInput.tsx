"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { ArrowUp, Image as ImageIcon, MessageSquare } from "lucide-react";
import { useWorkPlaceContext } from "@/app/workspace/WorkspaceProvide";

type PromptInputProps = {
  mode: "chat" | "image";
  onSend?: (prompt: string) => void;
};

export const PromptInput = ({ mode, onSend }: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const { send } = useWorkPlaceContext();

  const handleSend = () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    send?.(trimmed);
    setPrompt("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-3xl border border-emerald-800/40 bg-[#0C211D] p-4 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:px-6 sm:py-5">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>
        <Textarea
          id={`${mode}-draft`}
          rows={3}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-0 py-1 text-base text-emerald-50 shadow-none placeholder:text-[#5D7A72] focus-visible:ring-0"
          placeholder={mode === "image" ? "Describe an image..." : "Ask anything..."}
          value={prompt}
          maxLength={8000}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          // onKeyUp={(event) => {
          //   if (event.key !== "Enter") return;
          //   event.preventDefault();
          //   if (!pending && prompt.trim()) event.currentTarget.form?.requestSubmit();
          // }}
        />

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-start gap-2 text-xs text-[#6D8B82]">
            <ModeIcon className="mt-0.5 shrink-0 text-[#2CC4A6]" size={16} />
            <span className="whitespace-normal break-words leading-relaxed">
              {mode === "image" ? "Image Assistant · Enter to send, Shift + Enter for a new line" : "AI Assistant · Enter to send, Shift + Enter for a new line"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSend}
            disabled={!prompt.trim()}
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#4B8F80] px-4 py-2 text-sm font-medium text-[#061512] transition hover:bg-[#59A393] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};
