"use client";

import React from "react";
import { PromptInput } from "./PromptInput";
import { useWorkPlaceContext } from "@/app/workspace/WorkspaceProvide";

export const Aiwithchat = () => {
  const { turns, error, pending, send } = useWorkPlaceContext();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-between bg-[#081513] px-4 py-8 text-white">
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto pb-6">
        {turns.map((turns) => (
          <div key={turns.id} className="flex flex-col gap-2">
            {turns.prompt && (
              <div className="flex w-full justify-end">
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl bg-[#194A42] px-5 py-3 text-sm text-emerald-50">{turns.prompt}</div>
              </div>
            )}
            {turns.answer && (
              <div className="flex w-full justify-start">
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl border border-emerald-900/60 bg-[#0D2420] px-5 py-3 text-sm text-emerald-100">{turns.answer}</div>
              </div>
            )}
          </div>
        ))}

        {error && <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-2 text-sm text-red-200">{error}</div>}
      </div>

      <PromptInput mode="chat" onSend={(text) => void send(text)} />
      {pending && <div className="mt-2 text-xs text-[#6D8B82]">Generating response...</div>}
    </div>
  );
};
