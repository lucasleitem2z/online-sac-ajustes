import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "m2z-content-editor/styles.css";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import RDStationScript from "@/lib/RDStationScript";
import { Providers } from '../providers';


const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "On Line SAC | Especialistas em SAC, Logística Reversa e Promocional",
  description: "Há mais de 39 anos oferecendo soluções completas de terceirização de SAC, Call Center, Logística Reversa e Logística Promocional para grandes marcas.",
  keywords: ["Terceirização de SAC", "Logística Reversa", "Logística Promocional", "Call Center", "Atendimento ao Consumidor"],
  openGraph: {
    title: "On Line SAC - Soluções Integradas de Atendimento e Logística",
    description: "Transforme sua operação com quem é especialista há 39 anos. SAC Multicanal e Logística Estratégica.",
    images: ["/images/banner/banner.jpg"], // Usando a imagem do Hero como preview
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        <Providers>

          <Header />
          <main className="flex-grow pb-12">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}