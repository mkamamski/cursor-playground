import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "My Next App",
  description: "Scaffolded Next.js app with Tailwind CSS"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
