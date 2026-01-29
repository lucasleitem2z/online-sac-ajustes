"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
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

  // Define se o header deve ter fundo sólido (Branco)
  // Isso acontece se houver scroll OU se o menu mobile estiver aberto
  const isSolid = isScrolled || isMobileOpen;

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isSolid 
        ? "bg-white py-2 border-gray-100 shadow-sm" // Py-2 para ficar mais compacto ao rolar
        : "bg-transparent py-5 border-transparent"
    )}>
      <div className={cn(LAYOUT.container, "flex items-center justify-between")}>
        
        {/* 1. Logo (Atualizado com Image e Lógica de Tamanho/Cor) */}
        <Link href="/" className="relative flex items-center z-50" onClick={() => setIsMobileOpen(false)}>
          <div className="relative">
            <Image
              width={140}
              height={45}
              src="/images/logo-online-sac.svg"
              alt="Online Sac"
              className={cn(
                "mx-auto transition-all duration-300 ease-in-out object-contain",
                isSolid
                  ? "w-20 md:w-24 invert-0 opacity-100" // Scroll/Menu Aberto: Menor e Cor Original
                  : "w-28 md:w-32 invert brightness-0"  // Topo Transparente: Maior e Branco
              )}
            />
          </div>
        </Link>

        {/* 2. Menu Central (Desktop) */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((item) => (
            <Link 
              key={item.name} href={item.href} 
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isSolid ? "text-text-main" : "text-white/90 hover:text-white"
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
            isSolid ? "text-secondary" : "text-white"
          )}>
            <Phone size={16} className={isSolid ? "text-primary" : "text-white"} />
            (11) 4196-7777
          </a>
          
          <Button 
            size="sm" 
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            className={cn(
               !isSolid ? "bg-primary border-transparent text-white hover:bg-primary-hover" : ""
            )}
          >
            Solicitar Proposta
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden z-50 p-2" 
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Menu"
        >
          {isMobileOpen ? (
            <X className="text-secondary" />
          ) : (
            <Menu className={isSolid ? "text-secondary" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-white border-t border-gray-100 shadow-xl p-6 flex flex-col gap-6 lg:hidden animate-in slide-in-from-top-5 h-[calc(100vh-60px)]">
           {NAV_LINKS.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              onClick={() => setIsMobileOpen(false)} 
              className="text-lg font-bold text-text-main border-b border-gray-50 pb-4 active:text-primary"
            >
              {item.name}
            </Link>
           ))}
           <div className="mt-auto pb-8 space-y-4">
             <a href="tel:1141967777" className="text-text-muted flex items-center gap-2 font-bold justify-center py-2">
                <Phone size={18} className="text-primary"/> (11) 4196-7777
             </a>
             <Button 
                className="w-full text-lg py-4"
                onClick={() => {
                  setIsMobileOpen(false);
                  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                }}
             >
                Solicitar Proposta
             </Button>
           </div>
        </div>
      )}
    </header>
  );
};