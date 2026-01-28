// src/app/(lp)/layout.tsx
import "@/styles/globals.css";
import { Outfit } from "next/font/google";
import { cn } from "@/lib/utils";

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata = {
  title: "Online SAC - Terceirização de Call Center",
  description: "Especialistas em Atendimento ao Consumidor",
};

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        {/* SEM HEADER */}
        <main className="flex-grow">
          {children}
        </main>
        {/* SEM FOOTER PADRÃO (A LP tem seu próprio rodapé de contato se necessário) */}
      </body>
    </html>
  );
}