"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Quem Somos", href: "/quem-somos" },
  { name: "Diferenciais", href: "/diferenciais" },
  { name: "Soluções", href: "/solucoes" },
  { name: "Trabalhe Conosco", href: "/trabalhe-conosco" },
  { name: "Contato", href: "/contato" },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // O Header fica sólido se rolar a página OU se o menu mobile estiver aberto
  const isSolid = isScrolled || isMobileOpen;

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      isSolid 
        ? "bg-white py-2 border-gray-100 shadow-sm"
        : "bg-transparent py-5 border-transparent"
    )}>
      <div className={cn(LAYOUT.container, "flex items-center justify-between")}>
        
        {/* Logo */}
        <Link href="/" className="relative flex items-center z-50 shrink-0" onClick={() => setIsMobileOpen(false)}>
          <div className="relative">
            <Image
              width={140}
              height={45}
              src="/images/logo-online-sac.svg"
              alt="Online Sac"
              className={cn(
                "mx-auto transition-all duration-300 ease-in-out object-contain",
                isSolid
                  ? "w-20 md:w-24 invert-0 opacity-100"
                  : "w-28 md:w-32 invert brightness-0"
              )}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center justify-center flex-1 gap-4 2xl:gap-8 mx-4">
          {NAV_LINKS.map((item) => (
            <Link 
              key={item.name} href={item.href} 
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                isSolid ? "text-text-main" : "text-white/90 hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Area */}
        <div className="hidden xl:flex items-center gap-4 shrink-0">
          <a href="tel:1141967777" className={cn(
            "flex items-center gap-2 text-sm font-bold transition-colors whitespace-nowrap",
            isSolid ? "text-secondary" : "text-white"
          )}>
            <Phone size={16} className={isSolid ? "text-primary" : "text-white"} />
            (11) 4196-7777
          </a>
          
          <Button
            size="sm"
            onClick={() => {
              const contatoElement = document.getElementById('contato');
              if (contatoElement) {
                contatoElement.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.href = '/contato';
              }
            }}
            className={cn(
               "whitespace-nowrap",
               !isSolid ? "bg-primary border-transparent text-white hover:bg-primary-hover" : ""
            )}
          >
            Solicitar Proposta
          </Button>
          <Button
            size="sm"
            variant="outline" 
            href="https://portal.faleexperience.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "whitespace-nowrap transition-colors",
              isSolid ? "!text-primary !border-primary hover:bg-primary/5" : "!text-white !border-white hover:bg-white/10"
            )}
          >
            Sistema Web FALE Experience
          </Button>
          <Button
            size="sm"
            variant="outline"
            href="http://sistema.onlinesac.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "whitespace-nowrap transition-colors",
              isSolid ? "!text-primary !border-primary hover:bg-primary/5" : "!text-white !border-white hover:bg-white/10"
            )}
          >
            Sistema Logística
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
        <div className="absolute top-[100%] left-0 w-full bg-white border-t border-gray-100 shadow-xl p-6 flex flex-col gap-6 lg:hidden animate-in slide-in-from-top-5 h-[calc(100vh-60px)] overflow-y-auto pb-20">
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
           <div className="mt-4 space-y-4">
             <a href="tel:1141967777" className="text-text-muted flex items-center gap-2 font-bold justify-center py-2">
                <Phone size={18} className="text-primary"/> (11) 4196-7777
             </a>
             <Button
                className="w-full text-lg py-4"
                onClick={() => {
                  setIsMobileOpen(false);
                  const contatoElement = document.getElementById('contato');
                  if (contatoElement) {
                    contatoElement.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/contato';
                  }
                }}
             >
                Solicitar Proposta
             </Button>
             <Button
                className="w-full text-lg py-4 !text-primary !border-primary hover:bg-primary/5"
                variant="outline"
                href="https://portal.faleexperience.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileOpen(false)}
             >
                Sistema Web FALE Experience
             </Button>
             <Button
                className="w-full text-lg py-4 !text-primary !border-primary hover:bg-primary/5"
                variant="outline"
                href="http://sistema.onlinesac.com.br"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileOpen(false)}
             >
                Sistema Logística
             </Button>
           </div>
        </div>
      )}
    </header>
  );
};