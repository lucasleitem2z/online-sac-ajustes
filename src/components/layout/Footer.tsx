"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { cn, LAYOUT, BRAND } from "@/lib/utils";
import { LogoBadge } from "@/components/shared/Logo";
import { HOME_CONTENT } from "@/data/home-content";

export const Footer = () => {
  const { contact } = HOME_CONTENT;

  const quickLinks = [
    { label: "Serviços", href: "/solucoes" },
    { label: "Sobre", href: "/quem-somos" },
    { label: "Clientes", href: "/#clientes" },
    { label: "Contato", href: "/contato" },
  ];

  const serviceLinks = [
    { label: "SAC / Atendimento ao Consumidor", href: "/sac" },
    { label: "Logística Reversa e Ressarcimento", href: "/logistica-reversa" },
    { label: "Logística Promocional", href: "/logistica-promocional" },
  ];

  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t border-white/10">
      <div className={LAYOUT.container}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="space-y-6">
            <LogoBadge href="/" size="md" />
            <p className="text-text-on-dark-muted text-sm leading-relaxed max-w-xs">
              Desde 1987 conectando marcas e consumidores com excelência, qualidade e dedicação no atendimento.
            </p>
            <div className="flex gap-3 pt-2">
              <SocialIcon href={contact.socials.linkedin} icon={<Linkedin size={18} />} />
              <SocialIcon href={contact.socials.instagram} icon={<Instagram size={18} />} />
              <SocialIcon href={contact.socials.facebook} icon={<Facebook size={18} />} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-on-dark-muted hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Serviços</h4>
            <ul className="space-y-4">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-text-on-dark-muted hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-text-on-dark-muted">
                <Phone className="shrink-0 text-primary mt-1" size={18} />
                <span className="text-sm">{BRAND.phone}</span>
              </li>
              <li className="flex items-start gap-3 text-text-on-dark-muted">
                <Mail className="shrink-0 text-primary mt-1" size={18} />
                <span className="text-sm">{BRAND.email}</span>
              </li>
              <li className="flex items-start gap-3 text-text-on-dark-muted">
                <MapPin className="shrink-0 text-primary mt-1" size={18} />
                <span className="text-sm leading-relaxed max-w-[200px]">{BRAND.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-text-on-dark-muted text-center lg:text-left">
          <p>© {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/politica-de-privacidade"
              className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/politica-de-cokies"
              className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5"
            >
              Política de Cookies
            </Link>
          </div>
          <p>Especialistas em Atendimento ao Consumidor desde 1987</p>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);
