import { InternalHero } from "@/components/shared/InternalHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { LAYOUT, BRAND } from "@/lib/utils";

export const metadata = { title: "Trabalhe Conosco | On Line SAC" };

export default function TrabalheConoscoPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero
        title="Trabalhe Conosco"
        subtitle="Faça parte de um time que conecta marcas e consumidores há mais de 39 anos."
      />

      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-text-main">Desde 1987</h2>
              <div className="space-y-4 text-text-muted text-lg leading-relaxed">
                <p>
                  Na On Line SAC, valorizamos pessoas que buscam excelência, empatia e
                  crescimento profissional. Envie seu currículo e venha fazer parte do nosso time.
                </p>
              </div>
              <div className="bg-secondary/5 p-6 rounded-2xl border border-secondary/10">
                <p className="text-secondary font-bold mb-2">
                  Anexe seu currículo atualizado em .pdf, .doc ou .docx.
                </p>
                <a
                  href={`mailto:${BRAND.recruitmentEmail}`}
                  className="text-primary font-medium hover:underline"
                >
                  {BRAND.recruitmentEmail}
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-border">
              <h3 className="text-xl font-bold mb-2 text-text-main">Envie seu currículo</h3>
              <p className="text-sm text-text-muted mb-6">
                Preencha seus dados e anexe o arquivo do currículo.
              </p>
              <ContactForm
                variant="careers"
                btnText="ENVIAR CURRÍCULO"
                allowAttachment
                tracking={{ category: "Trabalhe_Conosco", label: "Envio_Curriculo" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
