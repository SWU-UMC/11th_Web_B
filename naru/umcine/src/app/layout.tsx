import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "../components/layout/header";
import { Providers } from "./providers";
import "../index.css";

export const metadata: Metadata = { title: "UMCine" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div className="relative flex min-h-screen min-w-0 flex-col bg-[#f6f7f9]">
            <Header />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
