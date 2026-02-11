import { InternalHero } from "@/components/shared/InternalHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { LAYOUT } from "@/lib/utils";

export const metadata = { title: "Trabalhe Conosco | On Line SAC" };

export default function TrabalheConoscoPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero title="TRABALHE CONOSCO" subtitle="Construa sua carreira com a On Line SAC!" />

      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-text-main">Faça parte do nosso time</h2>
              <div className="space-y-4 text-text-muted text-lg leading-relaxed">
                <p>Na OnlineSAC, acreditamos que pessoas fazem a diferença. Buscamos profissionais comprometidos, responsáveis e apaixonados por atender bem.</p>
                <p>Faça parte de uma empresa com quase quatro décadas de história, que investe em estrutura, tecnologia e desenvolvimento humano.</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                 <p className="text-secondary font-bold">Dica:</p>
                 <p className="text-sm text-text-muted">Anexe seu currículo atualizado e conte um pouco sobre sua experiência no campo de mensagem.</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-xl font-bold mb-6">Envie seu Currículo</h3>
              {/* Reutilizando ContactForm, mas no futuro pode ser um form específico com upload */}
              <ContactForm 
                btnText="ENVIAR CURRÍCULO" 
                tracking={{ category: "Trabalhe_Conosco", label: "Envio_Curriculo" }} 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}