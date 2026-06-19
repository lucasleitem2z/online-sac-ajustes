"use client";
import { useState, useEffect } from "react";
import { EditSafeAnchor, EditSafeLink } from "@/components/editor/EditSafeLink";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Btn } from "@/components/editor/Btn";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { usePageContext } from "@/context/PageContext";
import { useEditMode } from "@agencia/m2z-dashboard";

export const Header = () => {
  const { state } = usePageContext();
  const { isEditUrlActive, isEditorSession } = useEditMode();
  const nav = (state.nav as Array<{ name: string; href: string }>) ?? [];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSolid = isScrolled || isMobileOpen;
  const editChromeActive = isEditUrlActive && isEditorSession;

  return (
    <header
      className={cn(
        "fixed left-0 right-0 z-50 transition-all duration-300 border-b",
        editChromeActive ? "top-12" : "top-0",
        isSolid
          ? "bg-white py-2 border-gray-100 shadow-sm"
          : "bg-transparent py-5 border-transparent",
      )}
    >
      <div className={cn(LAYOUT.container, "flex items-center justify-between")}>
        <EditSafeLink
          href="/"
          className="relative flex items-center z-50 shrink-0"
          onClick={() => setIsMobileOpen(false)}
        >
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
                  : "w-28 md:w-32 invert brightness-0",
              )}
            />
          </div>
        </EditSafeLink>

        <nav className="hidden xl:flex items-center justify-center flex-1 gap-4 2xl:gap-8 mx-4">
          {nav.map((item, idx) => (
            <EditSafeLink
              key={idx}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
                isSolid ? "text-text-main" : "text-white/90 hover:text-white",
              )}
            >
              <Copy path={`nav[${idx}].name`} fallback={item.name} />
            </EditSafeLink>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-4 shrink-0">
          <EditSafeAnchor
            href="tel:1141967777"
            className={cn(
              "flex items-center gap-2 text-sm font-bold transition-colors whitespace-nowrap",
              isSolid ? "text-secondary" : "text-white",
            )}
          >
            <Phone size={16} className={isSolid ? "text-primary" : "text-white"} />
            <Copy path="phone" fallback="(11) 4196-7777" />
          </EditSafeAnchor>

          <Btn
            path="buttons.proposal"
            legacy={{ labelPath: "ctaProposal" }}
            fallback={{
              label: "Solicitar Proposta",
              action: "scroll_to_anchor",
              anchor: "contato",
              size: "sm",
            }}
            className={cn(
              "whitespace-nowrap",
              !isSolid ? "bg-primary border-transparent text-white hover:bg-primary-hover" : "",
            )}
          />
          <Btn
            path="buttons.fale"
            legacy={{ labelPath: "ctaFale", hrefPath: "ctaFaleHref" }}
            fallback={{
              label: "Sistema Web FALE Experience",
              href: "https://portal.faleexperience.com.br/",
              variant: "outline",
              size: "sm",
              target: "_blank",
            }}
            className={cn(
              "whitespace-nowrap transition-colors",
              isSolid
                ? "!text-primary !border-primary hover:bg-primary/5"
                : "!text-white !border-white hover:bg-white/10",
            )}
          />
          <Btn
            path="buttons.logistica"
            legacy={{ labelPath: "ctaLogistica", hrefPath: "ctaLogisticaHref" }}
            fallback={{
              label: "Sistema Logística",
              href: "http://sistema.onlinesac.com.br",
              variant: "outline",
              size: "sm",
              target: "_blank",
            }}
            className={cn(
              "whitespace-nowrap transition-colors",
              isSolid
                ? "!text-primary !border-primary hover:bg-primary/5"
                : "!text-white !border-white hover:bg-white/10",
            )}
          />
        </div>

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

      {isMobileOpen && (
        <div className="absolute top-[100%] left-0 w-full bg-white border-t border-gray-100 shadow-xl p-6 flex flex-col gap-6 lg:hidden animate-in slide-in-from-top-5 h-[calc(100vh-60px)] overflow-y-auto pb-20">
          {nav.map((item, idx) => (
            <EditSafeLink
              key={idx}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className="text-lg font-bold text-text-main border-b border-gray-50 pb-4 active:text-primary"
            >
              <Copy path={`nav[${idx}].name`} fallback={item.name} />
            </EditSafeLink>
          ))}
          <div className="mt-4 space-y-4">
            <EditSafeAnchor
              href="tel:1141967777"
              className="text-text-muted flex items-center gap-2 font-bold justify-center py-2"
            >
              <Phone size={18} className="text-primary" />
              <Copy path="phone" fallback="(11) 4196-7777" />
            </EditSafeAnchor>
            <div onClick={() => setIsMobileOpen(false)}>
              <Btn
                path="buttons.proposal"
                legacy={{ labelPath: "ctaProposal" }}
                fallback={{
                  label: "Solicitar Proposta",
                  action: "scroll_to_anchor",
                  anchor: "contato",
                  size: "lg",
                }}
                className="w-full text-lg py-4"
              />
            </div>
            <div onClick={() => setIsMobileOpen(false)}>
              <Btn
                path="buttons.fale"
                legacy={{ labelPath: "ctaFale", hrefPath: "ctaFaleHref" }}
                fallback={{
                  label: "Sistema Web FALE Experience",
                  href: "https://portal.faleexperience.com.br/",
                  variant: "outline",
                  size: "lg",
                  target: "_blank",
                }}
                className="w-full text-lg py-4 !text-primary !border-primary hover:bg-primary/5"
              />
            </div>
            <div onClick={() => setIsMobileOpen(false)}>
              <Btn
                path="buttons.logistica"
                legacy={{ labelPath: "ctaLogistica", hrefPath: "ctaLogisticaHref" }}
                fallback={{
                  label: "Sistema Logística",
                  href: "http://sistema.onlinesac.com.br",
                  variant: "outline",
                  size: "lg",
                  target: "_blank",
                }}
                className="w-full text-lg py-4 !text-primary !border-primary hover:bg-primary/5"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
