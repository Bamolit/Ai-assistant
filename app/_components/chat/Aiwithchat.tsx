"use client";

import React, { useEffect, useRef } from "react";
import { PromptInput } from "./PromptInput";
import { useWorkPlaceContext } from "@/app/workspace/WorkspaceProvide";

export const Aiwithchat = () => {
  const { turns, error, pending, send } = useWorkPlaceContext();
  const messagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const messages = messagesRef.current;
    messages?.scrollTo({ top: messages.scrollHeight, behavior: "smooth" });
  }, [turns, pending]);

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col overflow-hidden bg-[#081513] px-4 py-6 text-white">
      <div ref={messagesRef} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pb-6">
        {turns.map((turn) => (
          <div key={turn.id} className="flex flex-col gap-2">
            {turn.prompt && (
              <div className="flex w-full justify-end">
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl bg-[#194A42] px-5 py-3 text-sm text-emerald-50">{turn.prompt}</div>
              </div>
            )}
            {turn.answer && (
              <div className="flex w-full justify-start">
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl border border-emerald-900/60 bg-[#0D2420] px-5 py-3 text-sm text-emerald-100">{turn.answer}</div>
              </div>
            )}
          </div>
        ))}

        {error && <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-2 text-sm text-red-200">{error}</div>}
      </div>

      <div className="shrink-0 pt-2">
        <PromptInput mode="chat" onSend={(text) => void send(text)} />
        {pending && <div className="mt-2 text-xs text-[#6D8B82]">Generating response...</div>}
      </div>
    </div>
  );
};
