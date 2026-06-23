import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import { AppProviders } from "@/components/AppProviders";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "On Line SAC | Especialistas em SAC, Logística Reversa e Promocional",
  description:
    "Há mais de 39 anos oferecendo soluções completas de terceirização de SAC, Call Center, Logística Reversa e Logística Promocional para grandes marcas.",
  keywords: [
    "Terceirização de SAC",
    "Logística Reversa",
    "Logística Promocional",
    "Call Center",
    "Atendimento ao Consumidor",
  ],
  openGraph: {
    title: "On Line SAC - Soluções Integradas de Atendimento e Logística",
    description:
      "Transforme sua operação com quem é especialista há 39 anos. SAC Multicanal e Logística Estratégica.",
    images: ["/images/banner/banner.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cdnBase = process.env.NEXT_PUBLIC_M2Z_CDN_BASE?.trim().replace(/\/$/, "");
  const cdnVersion =
    process.env.NEXT_PUBLIC_M2Z_CDN_VERSION?.trim() || "latest";

  if (!cdnBase) {
    await import("../m2z-local-styles");
  }

  return (
    <html lang="pt-BR" className={outfit.variable}>
      <head>
        {cdnBase ? (
          <>
            <link
              rel="stylesheet"
              href={`${cdnBase}/m2z-control/${cdnVersion}/styles.css`}
            />
            <link
              rel="stylesheet"
              href={`${cdnBase}/m2z-dashboard/${cdnVersion}/styles.css`}
            />
          </>
        ) : null}
      </head>
      <body className={cn("min-h-screen bg-background font-sans antialiased")}>
        <AppProviders>
          <SiteLayoutShell>{children}</SiteLayoutShell>
        </AppProviders>
      </body>
    </html>
  );
}
