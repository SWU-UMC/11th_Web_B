import type { ReactNode } from "react";
import "../index.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-full flex flex-col">
        <header className="border border-white">This is Global Header</header>
        {children}
        <footer className="border border-white">This is Global Footer</footer>
      </body>
    </html>
  );
}
