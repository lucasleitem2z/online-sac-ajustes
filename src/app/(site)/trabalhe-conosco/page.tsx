import { InternalHero } from "@/components/shared/InternalHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { LAYOUT } from "@/lib/utils";

export const metadata = { title: "Trabalhe Conosco | On Line SAC" };

export default function TrabalheConoscoPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero
        title="Trabalhe Conosco"
        subtitle="Faça parte de um time que conecta marcas e consumidores com excelência."
      />

      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-text-main">Venha fazer parte do nosso time</h2>
              <div className="space-y-4 text-text-muted text-lg leading-relaxed">
                <p>
                  Na On Line SAC, valorizamos pessoas que buscam excelência, empatia e
                  crescimento profissional. Preencha o formulário ao lado, anexe seu currículo
                  e candidate-se às nossas oportunidades.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-border">
              <h3 className="text-xl font-bold mb-2 text-text-main">Envie seu currículo</h3>
              <p className="text-sm text-text-muted mb-6">
                Preencha seus dados e anexe o documento do currículo em PDF ou Word.
              </p>
              <ContactForm
                variant="careers"
                btnText="Enviar currículo"
                allowAttachment
                attachmentLabel="Anexar documento"
                tracking={{ category: "Trabalhe_Conosco", label: "Envio_Curriculo" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
