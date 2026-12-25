import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { AppHeader, SignInWelcome } from "./_components";
import { WorkPlace } from "./workspace/WorkspaceProvide";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "Chat with your AI assistant and generate images.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const { userId } = await auth();
  return (
    <html lang="en">
      <body className="bg-[#091414] font-sans text-zinc-100 antialiased scheme-dark">
        <ClerkProvider>
          {userId ? (
            <WorkPlace>
              <div className="flex h-dvh min-h-0 flex-col">
                <AppHeader />
                {children}
              </div>
            </WorkPlace>
          ) : (
            <SignInWelcome />
          )}
        </ClerkProvider>
      </body>
    </html>
  );
};

export default RootLayout;
