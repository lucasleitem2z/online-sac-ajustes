"use client";

import { motion } from "framer-motion";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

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
  "frigo-estrela.jpg", "parceiro_02.png", "quata.jpg",
];

const ROW_1 = CLIENT_LOGOS.slice(0, Math.ceil(CLIENT_LOGOS.length / 2));
const ROW_2 = CLIENT_LOGOS.slice(Math.ceil(CLIENT_LOGOS.length / 2));

const Marquee = ({
  children,
  direction = "left",
  speed = 40,
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
  speed?: number;
}) => (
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

const { clients } = SOLUCOES_CONTENT;

export const SolucoesClients = () => {
  const renderLogos = (files: string[], offset: number) =>
    files.map((filename, idx) => {
      const logoIndex = offset + idx;
      return (
        <div
          key={`${filename}-${logoIndex}`}
          className="relative flex h-[80px] w-[140px] cursor-pointer items-center justify-center transition-all duration-300 hover:scale-110 md:h-[100px] md:w-[180px]"
        >
          <Img
            path={`clients.logos[${logoIndex}]`}
            fallback={`/images/portfolio/${filename}`}
            alt={filename.replace(/-/g, " ").replace(/\.[^/.]+$/, "")}
            fill
            className="object-contain p-2"
          />
        </div>
      );
    });

  return (
    <PageSection sectionId="clients" id="clientes" className="overflow-hidden border-y border-gray-100" contentClassName="py-20">
      <div>
        <div className="text-center mb-16">
          <Copy
            path="clients.title"
            fallback={clients.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
          <Copy
            path="clients.subtitle"
            fallback={clients.subtitle}
            viewClassName="mx-auto block max-w-2xl text-lg text-gray-900 text-text-muted"
          />
        </div>

        <div className="space-y-8 md:space-y-12">
          <Marquee direction="left" speed={60}>
            {renderLogos(ROW_1, 0)}
          </Marquee>
          <Marquee direction="right" speed={60}>
            {renderLogos(ROW_2, ROW_1.length)}
          </Marquee>
        </div>
      </div>
    </PageSection>
  );
};
