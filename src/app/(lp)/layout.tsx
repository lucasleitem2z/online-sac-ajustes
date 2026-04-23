// src/app/(lp)/layout.tsx
import "@/styles/globals.css";
import { Outfit } from "next/font/google";
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import RDStationScript from "@/lib/RDStationScript";
import { Providers } from "../providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Terceirização de SAC e Call Center Multicanal | On Line SAC",
  description: "Melhore a experiência do seu cliente. Terceirize seu SAC com atendimento humanizado, multicanal (WhatsApp, Call Center/SAC, Redes Sociais) e gestão total de qualidade.",
  keywords: ["SAC Terceirizado", "Call Center", "Atendimento WhatsApp", "Gestão de SAC", "Terceirização de Atendimento"],
  alternates: {
    canonical: "/sac",
  },
  openGraph: {
    title: "Sua operação de SAC está travando o crescimento?",
    description: "Conheça a solução completa de SAC Multicanal da On Line SAC. Atendimento ágil e estratégico.",
    images: ["/images/banner/banner.jpg"],
    url: "/sac",
  },
};

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>

        <Providers>
          {/* SEM HEADER */}
          <main className="flex-grow">
            {children}
          </main>
          {/* SEM FOOTER PADRÃO (A LP tem seu próprio rodapé de contato se necessário) */}

        </Providers>
      </body>
    </html>
  );
}