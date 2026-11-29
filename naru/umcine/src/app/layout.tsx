import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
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
            <Suspense fallback={<div className="min-h-[75px] shrink-0 bg-white min-[684px]:h-[91px]" aria-hidden="true" />}>
              <Header />
            </Suspense>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
