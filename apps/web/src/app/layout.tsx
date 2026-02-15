import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Supememory - Your Personal Content Knowledge Graph",
  description: "Save, organize, and visually connect content from any source with AI-powered categorization. Transform scattered bookmarks into an intelligent knowledge graph.",
  keywords: ["knowledge graph", "content management", "AI organization", "bookmarks", "note taking", "personal knowledge management"],
  authors: [{ name: "Supememory" }],
  openGraph: {
    title: "Supememory - Your Personal Content Knowledge Graph",
    description: "Save, organize, and visually connect content from any source with AI-powered categorization.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
