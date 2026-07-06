import { Button } from "@/components/ui/Button";
import { CheckCircle2, Home } from "lucide-react";
import { BRAND } from "@/lib/utils";

export const metadata = {
  title: "Obrigado pelo contato | On Line SAC",
  description: "Agradecemos seu contato. Nossa equipe retornará em breve.",
};

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/20">
          <CheckCircle2 className="w-14 h-14 text-white" strokeWidth={2.5} />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4">
          Mensagem enviada com sucesso
        </h1>

        <p className="text-xl text-text-muted mb-10 max-w-lg mx-auto">
          Recebemos sua solicitação. Nossa equipe entrará em contato em breve.
        </p>

        <div className="bg-white border border-border rounded-2xl p-8 mb-10 shadow-sm text-left">
          <h2 className="text-xl font-semibold text-text-main mb-4 text-center">
            Próximos passos
          </h2>
          <ol className="text-text-muted space-y-3 max-w-md mx-auto list-decimal list-inside">
            <li>Analisamos sua demanda</li>
            <li>Um especialista entra em contato</li>
            <li>Preparamos uma proposta personalizada</li>
          </ol>
        </div>

        <div className="text-text-muted mb-10 text-sm">
          <p className="mb-2">Dúvidas? Fale conosco:</p>
          <p className="font-medium text-text-main">
            <a href={`tel:${BRAND.phoneTel}`} className="hover:text-primary transition">
              {BRAND.phone}
            </a>
            {" · "}
            <a href={`mailto:${BRAND.email}`} className="hover:text-primary transition">
              {BRAND.email}
            </a>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" size="lg" className="px-8 py-6 text-lg">
            <Home className="w-5 h-5 mr-3" />
            Voltar ao início
          </Button>
          <Button href="/solucoes" variant="outline" size="lg" className="px-8 py-6 text-lg border-2">
            Conhecer soluções
          </Button>
        </div>
      </div>
    </div>
  );
}
