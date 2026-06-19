"use client";

import { PageProvider } from "@/context/PageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { PageSnapshot } from "@/context/PageContext";

export function SiteLayoutClient({
  children,
  initialPublished,
}: {
  children: React.ReactNode;
  initialPublished?: PageSnapshot | null;
}) {
  return (
    <PageProvider slug="site-layout" initialPublished={initialPublished}>
      <Header />
      <main className="flex-grow pb-12">{children}</main>
      <Footer />
    </PageProvider>
  );
}
