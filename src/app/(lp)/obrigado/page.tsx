import { Button } from "@/components/ui/Button";
import { CheckCircle2, Home, Heart } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Obrigado pelo contato | On Line SAC",
  description: "Agradecemos seu contato. Nossa equipe de especialistas retornará em breve.",
};

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl mx-auto">
        {/* Icon */}
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-primary/30">
            <CheckCircle2 className="w-20 h-20 text-white" strokeWidth={2.5} />
          </div>
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center animate-pulse">
            <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Mensagem Enviada com Sucesso!
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-700 mb-8 max-w-lg mx-auto">
          Agradecemos imensamente pelo seu contato. Nossa equipe de especialistas já recebeu sua solicitação e retornará em breve.
        </p>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50"></div>
          <div className="w-3 h-3 rounded-full bg-primary/30"></div>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50"></div>
        </div>

        {/* Message */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 mb-10 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            O que acontece agora?
          </h2>
          <ul className="text-left text-gray-600 space-y-3 max-w-md mx-auto">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold">1</span>
              </div>
              <span>Nossa equipe analisará sua demanda com cuidado</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold">2</span>
              </div>
              <span>Um especialista entrará em contato para entender melhor suas necessidades</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold">3</span>
              </div>
              <span>Prepararemos uma proposta personalizada para sua empresa</span>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-gray-500 mb-12">
          <p className="mb-2">Enquanto isso, você pode nos acompanhar nas redes sociais ou entrar em contato diretamente:</p>
          <p className="font-medium text-gray-700">
            📞 <a href="tel:+551130039393" className="hover:text-primary transition">(11) 3003-9393</a> • 
            ✉️ <a href="mailto:contato@onlinesac.com.br" className="hover:text-primary transition">contato@onlinesac.com.br</a>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            href="/"
            size="lg"
            className="px-8 py-6 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
          >
            <Home className="w-5 h-5 mr-3" />
            Voltar para a Página Inicial
          </Button>
          <Button
            href="/sac"
            variant="outline"
            size="lg"
            className="px-8 py-6 text-lg border-2"
          >
            Conhecer mais sobre nossos serviços
          </Button>
        </div>

        {/* Footer Note */}
        <p className="mt-12 text-gray-400 text-sm">
          Este é um agradecimento automático. Se precisar de ajuda imediata, ligue para (11) 3003-9393.
        </p>
      </div>
    </div>
  );
}