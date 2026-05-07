import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StandupMood – Track Team Mood & Burnout in Daily Standups",
  description: "Collect mood data during standup meetings and identify burnout patterns with manager alerts and team insights. Built for remote engineering teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fddd5ec7-8307-4844-bdd5-817e4ad71d7f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
