import { InternalHero } from "@/components/shared/InternalHero";
import { DiferenciaisGrid } from "@/components/sections/site/DiferenciaisGrid";

export const metadata = { title: "Diferenciais | On Line SAC" };

export default function DiferenciaisPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero title="Diferenciais" subtitle="O que nos torna referência em atendimento e logística?" />
      <DiferenciaisGrid />
    </div>
  );
}
