"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown, ExternalLink } from "lucide-react";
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
  { label: "FALE Experience", href: "https://portal.faleexperience.com.br/" },
  { label: "Sistema Logística", href: "https://sistema.onlinesac.com.br" },
];

function SystemsMenu({ isSolid }: { isSolid: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full border-2 transition-colors whitespace-nowrap",
          isSolid
            ? "border-primary text-primary hover:bg-primary/5"
            : "border-white/80 text-white hover:bg-white/10"
        )}
      >
        Sistemas
        <ChevronDown className={cn("w-4 h-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-border py-2 z-50">
          {SYSTEM_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 text-sm text-text-main hover:bg-surface transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
              <ExternalLink className="w-3.5 h-3.5 text-text-muted" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSolid = isScrolled || isMobileOpen;

  const scrollToContact = () => {
    const contatoElement = document.getElementById("contato");
    if (contatoElement) {
      contatoElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contato";
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isSolid
          ? "bg-white/95 backdrop-blur-md py-2 border-border shadow-sm"
          : "bg-[#0a1033]/40 backdrop-blur-md py-4 border-white/10"
      )}
    >
      <div className={cn(LAYOUT.container, "flex items-center justify-between gap-3")}>
        <div className="z-50 shrink-0" onClick={() => setIsMobileOpen(false)}>
          {isSolid ? (
            <Logo href="/" size="sm" variant="dark" />
          ) : (
            <LogoBadge href="/" size="sm" />
          )}
        </div>

        <nav className="hidden xl:flex items-center justify-center flex-1 gap-3 2xl:gap-6 mx-2 min-w-0">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                isSolid ? "text-text-main" : "text-white/90 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-2 2xl:gap-3 shrink-0">
          <a
            href={`tel:${BRAND.phoneTel}`}
            className={cn(
              "hidden 2xl:flex items-center gap-2 text-sm font-bold transition-colors whitespace-nowrap",
              isSolid ? "text-secondary" : "text-white"
            )}
          >
            <Phone size={16} className={isSolid ? "text-primary" : "text-white"} />
            {BRAND.phone}
          </a>

          <Button size="sm" onClick={scrollToContact} className="whitespace-nowrap shrink-0">
            Solicitar Proposta
          </Button>
          <SystemsMenu isSolid={isSolid} />
        </div>

        <button
          className="xl:hidden z-50 p-2 shrink-0"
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
