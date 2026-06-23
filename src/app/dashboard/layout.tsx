import "@/styles/globals.css";
import { AppProviders } from "@/components/AppProviders";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!process.env.NEXT_PUBLIC_M2Z_CDN_BASE?.trim()) {
    await import("../m2z-local-styles");
  }

  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
