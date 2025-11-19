import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Convurta - Automate Follow-Ups, Convert More Sales",
  description: "Boost sales by 20-30% with automated AI-powered follow-ups. Conversational AI, AI calling, and smart workflows reduce costs by 60-80% while personalizing every customer interaction.",
  keywords: ["sales automation", "AI calling", "conversational AI", "lead nurturing", "sales growth"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
