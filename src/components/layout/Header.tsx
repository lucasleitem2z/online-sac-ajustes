"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo, LogoBadge } from "@/components/shared/Logo";
import { cn, LAYOUT, BRAND } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Quem Somos", href: "/quem-somos" },
  { name: "Diferenciais", href: "/diferenciais" },
  { name: "Soluções", href: "/solucoes" },
  { name: "Trabalhe Conosco", href: "/trabalhe-conosco" },
  { name: "Contato", href: "/contato" },
];

const SYSTEM_LINKS = [
  {
    label: "Sistema Web FALE Experience",
    shortLabel: "Web FALE",
    href: "https://portal.faleexperience.com.br/",
  },
  {
    label: "Sistema Logística",
    shortLabel: "Sist. Logística",
    href: "https://sistema.onlinesac.com.br",
  },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const isSolid = isScrolled || isMobileOpen;

  const scrollToContact = () => {
    const contatoElement = document.getElementById("contato");
    if (contatoElement) {
      contatoElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contato";
    }
  };

  const outlineActionClass = (extra?: string) =>
    cn(
      "whitespace-nowrap shrink-0 !px-3 !py-2 !text-[11px] xl:!text-xs 2xl:!text-sm 2xl:!px-4",
      isSolid
        ? "!text-primary !border-primary hover:bg-primary/5"
        : "!text-white !border-white hover:bg-white/10",
      extra
    );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isSolid
          ? "bg-white/95 backdrop-blur-md border-border shadow-sm"
          : "bg-transparent border-transparent"
      )}
    >
      <div className={cn(LAYOUT.container, "max-w-[1440px]")}>
        {/* Desktop */}
        <div className="hidden xl:flex items-center justify-between gap-4 min-h-[72px] py-3">
          <div className="flex items-center gap-5 2xl:gap-8 min-w-0 shrink">
            <div className="shrink-0" onClick={() => setIsMobileOpen(false)}>
              {isSolid ? (
                <Logo href="/" size="sm" variant="dark" />
              ) : (
                <LogoBadge href="/" size="sm" className="!px-2.5 !py-1.5" />
              )}
            </div>

            <nav className="flex items-center gap-3 2xl:gap-5 min-w-0">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-[11px] xl:text-xs 2xl:text-sm font-medium transition-colors hover:text-primary whitespace-nowrap shrink-0",
                    isSolid ? "text-text-main" : "text-white/90 hover:text-white"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 2xl:gap-3 shrink-0 pl-4">
            <a
              href={`tel:${BRAND.phoneTel}`}
              className={cn(
                "hidden 2xl:inline-flex items-center gap-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0",
                isSolid ? "text-secondary" : "text-white"
              )}
            >
              <Phone size={15} className={isSolid ? "text-primary" : "text-white"} />
              {BRAND.phone}
            </a>

            <a
              href={`tel:${BRAND.phoneTel}`}
              aria-label={`Ligar ${BRAND.phone}`}
              className={cn(
                "2xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border shrink-0 transition-colors",
                isSolid
                  ? "border-primary/30 text-primary hover:bg-primary/5"
                  : "border-white/40 text-white hover:bg-white/10"
              )}
            >
              <Phone size={16} />
            </a>

            <Button
              size="sm"
              onClick={scrollToContact}
              className="whitespace-nowrap shrink-0 !px-3 !py-2 !text-[11px] xl:!text-xs 2xl:!text-sm 2xl:!px-4"
            >
              Solicitar Proposta
            </Button>

            <div
              className={cn(
                "hidden 2xl:flex items-center gap-2 pl-2 ml-1 border-l shrink-0",
                isSolid ? "border-border" : "border-white/25"
              )}
            >
              {SYSTEM_LINKS.map((link) => (
                <Button
                  key={link.href}
                  variant="outline"
                  size="sm"
                  href={link.href}
                  target="_blank"
                  className={outlineActionClass()}
                >
                  {link.label}
                </Button>
              ))}
            </div>

            <div className="2xl:hidden flex items-center gap-1.5 shrink-0">
              {SYSTEM_LINKS.map((link) => (
                <Button
                  key={link.href}
                  variant="outline"
                  size="sm"
                  href={link.href}
                  target="_blank"
                  className={outlineActionClass()}
                >
                  {link.shortLabel}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / tablet */}
        <div className="flex xl:hidden items-center justify-between gap-3 min-h-[64px] py-3">
          <div className="shrink-0" onClick={() => setIsMobileOpen(false)}>
            {isSolid ? (
              <Logo href="/" size="sm" variant="dark" />
            ) : (
              <LogoBadge href="/" size="sm" className="!px-2.5 !py-1.5" />
            )}
          </div>

          <button
            className="p-2 shrink-0"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMobileOpen ? (
              <X className="text-secondary" />
            ) : (
              <Menu className={isSolid ? "text-secondary" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-border shadow-xl p-6 flex flex-col gap-6 xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto pb-20">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className="text-lg font-bold text-text-main border-b border-border pb-4 active:text-primary"
            >
              {item.name}
            </Link>
          ))}
          <div className="mt-4 space-y-4">
            <a
              href={`tel:${BRAND.phoneTel}`}
              className="text-text-muted flex items-center gap-2 font-bold justify-center py-2"
            >
              <Phone size={18} className="text-primary" /> {BRAND.phone}
            </a>
            <Button
              className="w-full text-lg py-4"
              onClick={() => {
                setIsMobileOpen(false);
                scrollToContact();
              }}
            >
              Solicitar Proposta
            </Button>
            {SYSTEM_LINKS.map((link) => (
              <Button
                key={link.href}
                className="w-full text-lg py-4 !text-primary !border-primary hover:bg-primary/5"
                variant="outline"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
