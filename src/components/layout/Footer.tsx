"use client";

import { EditSafeAnchor, EditSafeLink } from "@/components/editor/EditSafeLink";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { usePageContext } from "@/context/PageContext";
import { fromHtml } from "@/lib/html";

export const Footer = () => {
  const { state } = usePageContext();
  const contact = state.contact as {
    phones?: string[];
    email?: string;
    address?: string;
    socials?: { linkedin?: string; instagram?: string; facebook?: string };
  };
  const quickLinks =
    (state.quickLinks as Array<{ label: string; href: string }>) ?? [];
  const serviceLinks =
    (state.serviceLinks as Array<{ label: string; href: string }>) ?? [];

  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t border-white/10">
      <div className={LAYOUT.container}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="space-y-6">
            <EditSafeLink href="/" className="inline-block">
              <Image
                width={120}
                height={40}
                src="/images/logo-online-sac.svg"
                alt="Online Sac"
                className="mx-auto transition-all duration-300 ease-in-out w-28 md:w-32 invert brightness-0"
              />
            </EditSafeLink>

            <Copy
              path="footerAbout"
              fallback="Desde 1987 conectando marcas e consumidores com excelência, qualidade e amor no atendimento."
              viewClassName="text-blue-100 text-sm leading-relaxed max-w-xs block"
            />

            <div className="flex gap-3 pt-2">
              <SocialIcon
                href={fromHtml(contact?.socials?.linkedin ?? "")}
                icon={<Linkedin size={18} />}
              />
              <SocialIcon
                href={fromHtml(contact?.socials?.instagram ?? "")}
                icon={<Instagram size={18} />}
              />
              <SocialIcon
                href={fromHtml(contact?.socials?.facebook ?? "")}
                icon={<Facebook size={18} />}
              />
            </div>
          </div>

          <div>
            <Copy
              path="footerQuickLinksTitle"
              fallback="Links Rápidos"
              viewClassName="font-bold text-lg mb-6 block"
            />
            <ul className="space-y-4">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <EditSafeLink
                    href={link.href}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    <Copy path={`quickLinks[${idx}].label`} fallback={link.label} />
                  </EditSafeLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Copy
              path="footerServicesTitle"
              fallback="Serviços"
              viewClassName="font-bold text-lg mb-6 block"
            />
            <ul className="space-y-4">
              {serviceLinks.map((service, idx) => (
                <li key={idx}>
                  <EditSafeLink
                    href={service.href}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block text-sm"
                  >
                    <Copy path={`serviceLinks[${idx}].label`} fallback={service.label} />
                  </EditSafeLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Copy
              path="footerContactTitle"
              fallback="Contato"
              viewClassName="font-bold text-lg mb-6 block"
            />
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-blue-100">
                <Phone className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm">
                  <Copy path="contact.phones[0]" fallback={contact?.phones?.[0] ?? ""} />
                </span>
              </li>
              <li className="flex items-start gap-3 text-blue-100">
                <Mail className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm">
                  <Copy path="contact.email" fallback={contact?.email ?? ""} />
                </span>
              </li>
              <li className="flex items-start gap-3 text-blue-100">
                <MapPin className="shrink-0 text-white mt-1" size={18} />
                <span className="text-sm leading-relaxed max-w-[200px]">
                  <Copy path="contact.address" fallback={contact?.address ?? ""} />
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-blue-200 text-center lg:text-left">
          <Copy
            path="footerCopyright"
            fallback={`© ${new Date().getFullYear()} On Line SAC. Todos os direitos reservados.`}
            viewClassName="block"
          />

          <div className="flex items-center gap-6">
            <EditSafeLink
              href="/politica-de-privacidade"
              className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5"
            >
              <Copy path="footerPrivacyLabel" fallback="Política de Privacidade" />
            </EditSafeLink>
            <EditSafeLink
              href="/politica-de-cokies"
              className="hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-0.5"
            >
              <Copy path="footerCookiesLabel" fallback="Política de Cookies" />
            </EditSafeLink>
          </div>

          <Copy
            path="footerTagline"
            fallback="Especialistas em Atendimento ao Consumidor desde 1987"
            viewClassName="opacity-80 block"
          />
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <EditSafeAnchor
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all duration-300"
  >
    {icon}
  </EditSafeAnchor>
);
