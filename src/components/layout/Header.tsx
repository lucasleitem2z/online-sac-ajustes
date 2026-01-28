"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Serviços", href: "#solucoes" },
  { name: "Sobre", href: "#sobre" },
  { name: "Estrutura", href: "#estrutura" },
  { name: "Clientes", href: "#clientes" },
  { name: "Contato", href: "#contato" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isScrolled
        ? "bg-white/95 backdrop-blur-md py-3 border-gray-100 shadow-sm"
        : "bg-transparent py-5 border-transparent"
    )}>
      <div className={cn(LAYOUT.container, "flex items-center justify-between")}>

        {/* 1. Logo */}
        <Link href="/" className="relative flex items-center gap-2 z-50">
          {/* Aqui simulamos o logo mudando de cor. No real, você usaria <Image> com src condicional */}
          <Image
            width={120}
            height={40}
            src="/images/logo-online-sac.svg"
            alt="Filmes que comunicam"
            className={`mx-auto transition-all duration-300 ease-in-out
    ${isScrolled
                ? "w-20 md:w-24 invert-0 opacity-100"
                : "w-28 md:w-32 invert brightness-0"
              }`
            }
          />


        </Link>

        {/* 2. Menu Central (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name} href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isScrolled ? "text-text-main" : "text-white/90 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* 3. Área da Direita (Telefone + Botão) */}
        <div className="hidden lg:flex items-center gap-6">
          <a href="tel:1141967777" className={cn(
            "flex items-center gap-2 text-sm font-bold transition-colors",
            isScrolled ? "text-secondary" : "text-white"
          )}>
            <Phone size={16} className={isScrolled ? "text-primary" : "text-white"} />
            (11) 4196-7777
          </a>

          <Button
            size="sm"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            className={cn(
              // Ajuste visual do botão dependendo do fundo
              !isScrolled ? "bg-primary border-transparent text-white hover:bg-primary-hover" : ""
            )}
          >
            Solicitar Proposta
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden z-50" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? (
            <X className={isScrolled ? "text-text-main" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-text-main" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="absolute top-0 left-0 w-full min-h-screen bg-white p-6 pt-24 flex flex-col gap-6 lg:hidden animate-in slide-in-from-right">
          {NAV_LINKS.map((item) => (
            <Link key={item.name} href={item.href} onClick={() => setIsMobileOpen(false)} className="text-xl font-bold text-text-main border-b border-gray-100 pb-4">
              {item.name}
            </Link>
          ))}
          <div className="mt-4 space-y-4">
            <p className="text-text-muted flex items-center gap-2 font-bold"><Phone size={18} className="text-primary" /> (11) 4196-7777</p>
            <Button className="w-full text-lg">Solicitar Proposta</Button>
          </div>
        </div>
      )}
    </header>
  );
};