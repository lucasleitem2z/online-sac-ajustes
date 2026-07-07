"use client";
import { useState, useEffect } from "react";
import { EditSafeAnchor, EditSafeLink } from "@/components/editor/EditSafeLink";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { Btn } from "@/components/editor/Btn";
import { HeaderBrandLogo } from "@/components/editor/HeaderBrandLogo";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { usePageContext } from "@/context/PageContext";
import { useEditSessionActive } from "@/lib/m2z/edit-session";

type NavChild = { name: string; href: string };
type NavItem = { name: string; href: string; children?: NavChild[] };

export const Header = () => {
  const { state } = usePageContext();
  const editSession = useEditSessionActive();
  const nav = (state.nav as NavItem[]) ?? [];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSolid = isScrolled || isMobileOpen;
  const editChromeActive = editSession;

  const linkClass = (extra?: string) =>
    cn(
      "text-sm font-medium transition-colors hover:text-primary whitespace-nowrap",
      isSolid ? "text-text-main" : "text-white/90 hover:text-white",
      extra,
    );

  return (
    <header
      className={cn(
        "fixed left-0 right-0 transition-all duration-300 border-b",
        editChromeActive ? "top-12 z-[1100]" : "top-0 z-50",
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
          <HeaderBrandLogo isCompact={isSolid} />
        </EditSafeLink>

        <nav className="hidden xl:flex items-center justify-center flex-1 gap-4 2xl:gap-8 mx-4">
          {nav.map((item, idx) => {
            const children = item.children ?? [];

            if (children.length === 0) {
              return (
                <EditSafeLink key={idx} href={item.href} className={linkClass()}>
                  <Copy path={`nav[${idx}].name`} fallback={item.name} />
                </EditSafeLink>
              );
            }

            return (
              <div key={idx} className="relative group">
                <EditSafeLink
                  href={item.href}
                  className={cn(linkClass(), "inline-flex items-center gap-1")}
                >
                  <Copy path={`nav[${idx}].name`} fallback={item.name} />
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200 group-hover:rotate-180"
                  />
                </EditSafeLink>

                <div className="pointer-events-none absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                    {children.map((child, childIdx) => (
                      <EditSafeLink
                        key={childIdx}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm font-medium text-text-main transition-colors hover:bg-primary/5 hover:text-primary"
                      >
                        <Copy
                          path={`nav[${idx}].children[${childIdx}].name`}
                          fallback={child.name}
                        />
                      </EditSafeLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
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
          {nav.map((item, idx) => {
            const children = item.children ?? [];
            const hasChildren = children.length > 0;
            const submenuOpen = openMobileSubmenu === idx;

            if (!hasChildren) {
              return (
                <EditSafeLink
                  key={idx}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-lg font-bold text-text-main border-b border-gray-50 pb-4 active:text-primary"
                >
                  <Copy path={`nav[${idx}].name`} fallback={item.name} />
                </EditSafeLink>
              );
            }

            return (
              <div key={idx} className="border-b border-gray-50 pb-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-between text-lg font-bold text-text-main active:text-primary"
                  onClick={() => setOpenMobileSubmenu(submenuOpen ? null : idx)}
                  aria-expanded={submenuOpen}
                >
                  <Copy path={`nav[${idx}].name`} fallback={item.name} />
                  <ChevronDown
                    size={18}
                    className={cn("transition-transform", submenuOpen && "rotate-180")}
                  />
                </button>

                {submenuOpen && (
                  <div className="mt-3 space-y-2 pl-3 border-l-2 border-primary/20">
                    <EditSafeLink
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-2 text-base font-semibold text-primary"
                    >
                      Ver todas as soluções
                    </EditSafeLink>
                    {children.map((child, childIdx) => (
                      <EditSafeLink
                        key={childIdx}
                        href={child.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block py-2 text-base text-text-muted hover:text-primary"
                      >
                        <Copy
                          path={`nav[${idx}].children[${childIdx}].name`}
                          fallback={child.name}
                        />
                      </EditSafeLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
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
