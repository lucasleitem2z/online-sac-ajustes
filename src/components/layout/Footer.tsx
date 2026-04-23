"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { HOME_CONTENT } from "@/data/home-content";

export const Footer = () => {
  const { contact } = HOME_CONTENT;

  // Links Rápidos (Navegação)
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Serviços", href: "/solucoes" }, // Ajustei para a rota interna criada
    { label: "Sobre", href: "/quem-somos" }, // Ajustei para a rota interna criada
    { label: "Clientes", href: "#clientes" },
    { label: "Contato", href: "/contato" }, // Ajustei para a rota interna criada
  ];

  // Serviços
  const serviceLinks = [
    { label: "SAC / Atendimento ao Consumidor", href: "/sac" },
    { label: "Logística Reversa e Ressarcimento", href: "/logistica-reversa" },
    { label: "Logística Promocional", href: "/logistica-promocional" },
  ];

  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t border-white/10">
      <div className={LAYOUT.container}>

        {/* GRID PRINCIPAL - 4 COLUNAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

          {/* COLUNA 1: Logo, Sobre e Redes */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Image
                width={120}
                height={40}
                src="/images/logo-online-sac.svg"
                alt="Online Sac"
                className={`mx-auto transition-all duration-300 ease-in-out w-28 md:w-32 invert brightness-0`}
              />
            </Link>

            <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
              Desde 1987 conectando marcas e consumidores com excelência, qualidade e amor no atendimento.
            </p>

            <div className="flex gap-3 pt-2">
              <SocialIcon href={contact.socials.linkedin} icon={<Linkedin size={18} />} />
              <SocialIcon href={contact.socials.instagram} icon={<Instagram size={18} />} />
              <SocialIcon href={contact.socials.facebook} icon={<Facebook size={18} />} />
            </div>
          </div>

          {/* COLUNA 2: Links Rápidos */}
          <div>
            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 3: Serviços */}
          <div>
            <h4 className="font-bold text-lg mb-6">Serviços</h4>
            <ul className="space-y-4">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 4: Contato */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-blue-100">
                <Phone className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm">{contact.phones[0]}</span>
              </li>
              <li className="flex items-start gap-3 text-blue-100">
                <Mail className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm">{contact.email}</span>
              </li>
              <li className="flex items-start gap-3 text-blue-100">
                <MapPin className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm leading-relaxed max-w-[200px]">
                  {contact.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* BARRA INFERIOR (Copyright e Links Legais) */}
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-blue-200 text-center lg:text-left">
          
          <p>© {new Date().getFullYear()} On Line SAC. Todos os direitos reservados.</p>
          
          {/* LINKS LEGAIS ADICIONADOS AQUI */}
          <div className="flex items-center gap-6">
            <Link href="/politica-de-privacidade" className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5">
              Política de Privacidade
            </Link>
            <Link href="/politica-de-cokies" className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5">
              Política de Cookies
            </Link>
          </div>

          <p className="opacity-80">Especialistas em Atendimento ao Consumidor desde 1987</p>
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