"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";

// Lista completa de Logos baseada nos arquivos fornecidos
const CLIENT_LOGOS = [
  "3-coracoes.jpg", "c-vale.jpg", "froneri.jpg", "parceiro_03.png", "queensberry.jpg",
  "adria-life-plus.jpg", "cacau-show.jpg", "gomes-da-costa.jpg", "parceiro_04.png", "richs.jpg",
  "allpharma.jpg", "campari.jpg", "hersheys.jpg", "parceiro_05.png", "selmi.jpg",
  "amanco.jpg", "castrolanda.jpg", "hikari.jpg", "parceiro_07.png", "solito.jpg",
  "anhembi.jpg", "catupiry.jpg", "isabela.jpg", "parceiro_08.png", "suzano.jpg",
  "aurora.jpg", "ccm.webp", "jalles.jpg", "parceiro_09.png", "swift.jpg",
  "basilar.jpg", "cepera.jpg", "jbs.jpg", "payot.jpg", "sylvamo.jpg",
  "bauducco.jpg", "ceratti.jpg", "jucai.jpg", "pernod.jpg", "uauingleza.jpg",
  "bel.jpg", "cmoc.jpg", "kuky.jpg", "petroplus.jpg", "verde-campo.jpg",
  "bela-vista.jpg", "cna.jpg", "lider.jpg", "philip-morris-international.jpg", "vigor.jpg",
  "belliz-company.jpg", "combe.jpg", "lumileds.jpg", "philips-lumileds.jpg", "vitarella.jpg",
  "bembrasil.jpg", "crs.jpg", "m-dias.jpg", "philips.jpg", "zabet.jpg",
  "bettanin.jpg", "dori.jpg", "nestle.jpg", "pirahy.jpg", "zda.jpg",
  "bic.jpg", "fini.jpg", "ole.jpg", "piraque.jpg", "zinho.jpg",
  "bonduelle.jpg", "flora.jpg", "osram.jpg", "predilecta.jpg", "brf.jpg",
  "forno-de-minas.jpg", "parceiro_01.png", "proibida.jpg", "brown-forman.jpg",
  "frigo-estrela.jpg", "parceiro_02.png", "quata.jpg"
];

// Divide os logos em duas listas para criar o efeito de "fluxo duplo"
const ROW_1 = CLIENT_LOGOS.slice(0, Math.ceil(CLIENT_LOGOS.length / 2));
const ROW_2 = CLIENT_LOGOS.slice(Math.ceil(CLIENT_LOGOS.length / 2));

const Marquee = ({ children, direction = "left", speed = 40 }: { children: React.ReactNode, direction?: "left" | "right", speed?: number }) => {
  return (
    <div className="flex overflow-hidden w-full mask-linear-fade">
      <motion.div
        initial={{ x: direction === "left" ? 0 : "-50%" }}
        animate={{ x: direction === "left" ? "-50%" : 0 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 md:gap-16 shrink-0 py-4 items-center pr-12 md:pr-16"
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
};

export const ClientsSection = ({ title, subtitle }: { title?: string, subtitle?: string }) => {
  // Função para renderizar o Card do Logo
  const renderLogos = (files: string[]) => (
    files.map((filename, idx) => (
      <div 
        key={`${filename}-${idx}`} 
        className="relative w-[140px] h-[80px] md:w-[180px] md:h-[100px] flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 hover:scale-110 cursor-pointer"
      >
        <Image
          src={`/images/portfolio/${filename}`}
          alt={filename.replace(/-/g, ' ').replace(/\.[^/.]+$/, "")} // Remove extensão e hifens para o alt
          fill
          className="object-contain p-2"
          sizes="(max-width: 768px) 140px, 180px"
        />
      </div>
    ))
  );

  return (
    <section id="clientes" className="py-20 bg-white border-y border-gray-100 overflow-hidden">
      <div >
        <div className="text-center mb-16">
           <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Confiança</h3>
           <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
             {title || "Grandes marcas que movem o mercado"}
           </h2>
           <p className="text-text-muted max-w-2xl mx-auto text-lg text-gray-900">
             {subtitle || "Temos orgulho de fornecer serviços essenciais para as principais empresas do Brasil e do mundo."}
           </p>
        </div>

        <div className="space-y-8 md:space-y-12">
          {/* Linha 1: Esquerda para Direita */}
          <Marquee direction="left" speed={60}>
            {renderLogos(ROW_1)}
          </Marquee>

          {/* Linha 2: Direita para Esquerda */}
          <Marquee direction="right" speed={60}>
            {renderLogos(ROW_2)}
          </Marquee>
        </div>
      </div>
      
      {/* Estilos para o efeito de fade nas bordas */}
      <style jsx>{`
        .mask-linear-fade {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
      `}</style>
    </section>
  );
};