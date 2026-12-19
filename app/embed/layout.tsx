import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "../globals.css";

// Tools framed on other people's pages (/embed/<locale>/<tool>): the tool
// alone, without the site's navigation, tracker or contact buttons. Never
// indexed; each frame links back to the tool's own page.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin", "latin-ext"], axes: ["wdth"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-stage-intro="done">
      <body className={`${archivo.variable} ${jetbrainsMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
