import type { PropsWithChildren } from "react";

export const Welcome = ({ children }: PropsWithChildren) => (
  <section className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8">
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
      <p className="mb-4 text-sm font-medium text-teal-300">Your AI assistant</p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
        A good place to <span className="text-teal-300">start.</span>
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-zinc-400">Write down an idea or question. Chat is currently unavailable, and drafts clear when you leave this page.</p>

      <div className="mt-8 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  </section>
);
