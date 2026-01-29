import { InternalHero } from "@/components/shared/InternalHero";
import { ContactSection } from "@/components/sections/home/Contact";
import { SITE_CONTENT } from "@/data/site-content";
import { HOME_CONTENT } from "@/data/home-content";


export const metadata = { title: "Contato | Online SAC" };

export default function ContatoPage() {
  const data = HOME_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <InternalHero 
        title="CONTATO" 
        subtitle="Fale com a Online SAC" 
      />
      
      {/* Agora a prop 'contactInfo' corresponde à definição do componente */}
      

        <ContactSection contact={data.contact} />
    </div>
  );
}