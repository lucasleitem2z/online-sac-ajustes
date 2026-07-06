import { InternalHero } from "@/components/shared/InternalHero";
import { LAYOUT, cn } from "@/lib/utils";
import { ShieldCheck, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Política de Cookies e Privacidade |  On Line SAC",
  description: "Entenda como a  On Line SAC utiliza cookies e protege seus dados.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero 
        title="POLÍTICA DE COOKIES" 
        subtitle="Transparência e segurança no tratamento dos seus dados." 
      />

      <section className={cn("bg-white", LAYOUT.sectionPadding)}>
        <div className={LAYOUT.container}>
          <div className="max-w-4xl mx-auto">
            
            {/* Header do Documento */}
            <div className="mb-12 border-b border-border pb-8">
              <h2 className="text-3xl font-bold text-text-main mb-2">Política de Cookies – On Line SAC</h2>
              <p className="text-primary font-medium">Vigente a partir de: 11/2025</p>
              <div className="mt-6 text-text-muted leading-relaxed text-lg">
                <p>
                  Esta Política de Cookies explica o que são cookies, quais tipos utilizamos em nosso site, 
                  como eles funcionam e como você pode gerenciar suas preferências. Ao acessar o site da 
                  On Line SAC (www.onlinesac.com.br), você concorda com o uso de cookies conforme descrito abaixo.
                </p>
              </div>
            </div>

            {/* Conteúdo Principal */}
            <div className="space-y-12 text-text-muted">

              {/* 1. O que são */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">1</span>
                  O que são cookies?
                </h3>
                <p className="leading-relaxed">
                  Cookies são pequenos arquivos armazenados no seu navegador quando você visita um site. Eles permitem reconhecer o seu dispositivo, entender como você navega e melhorar sua experiência de uso.
                </p>
                <p className="leading-relaxed">
                  Alguns cookies são essenciais para o funcionamento do site; outros servem para análise, segurança, personalização e marketing.
                </p>
              </div>

              {/* 2. Por que usamos */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">2</span>
                  Por que usamos cookies?
                </h3>
                <p>Utilizamos cookies para:</p>
                <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                  <li>Garantir o funcionamento correto do site;</li>
                  <li>Melhorar desempenho e velocidade;</li>
                  <li>Entender como os visitantes utilizam o site;</li>
                  <li>Personalizar navegação e lembrar preferências;</li>
                  <li>Cumprir obrigações legais de segurança;</li>
                  <li>Medir a eficácia de conteúdos e recursos.</li>
                </ul>
                <p className="font-medium text-text-main mt-4">
                  Não utilizamos cookies para vender dados pessoais.
                </p>
              </div>

              {/* 3. Tipos de Cookies */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">3</span>
                  Quais tipos de cookies utilizamos?
                </h3>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-2">a) Cookies Essenciais (Obrigatórios)</h4>
                    <p className="text-sm">Garantem o funcionamento básico do site, como login, navegação e segurança. Sem eles, o site pode não funcionar corretamente.</p>
                  </div>
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-2">b) Cookies de Desempenho e Estatística</h4>
                    <p className="text-sm">Coletam informações sobre como os usuários interagem com o site (páginas mais acessadas, tempo de permanência etc.). São usados apenas para análise e melhoria.</p>
                  </div>
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-2">c) Cookies de Funcionalidade</h4>
                    <p className="text-sm">Memorizam preferências do usuário, como idioma, configurações de exibição ou dados temporários de formulário.</p>
                  </div>
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-2">d) Cookies de Marketing</h4>
                    <p className="text-sm">Usados para apresentar conteúdos relevantes ou medir campanhas. Só são ativados com o seu consentimento.</p>
                  </div>
                </div>

                <div className="bg-secondary/5 p-6 rounded-2xl border border-secondary/15 mt-4">
                  <h4 className="font-bold text-secondary mb-3">e) Cookies de Terceiros</h4>
                  <p className="mb-4">Podem ser definidos por serviços externos integrados ao site. Exemplos comuns:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["Google Analytics", "Google Tag Manager", "Chatbots", "Mapas de calor", "YouTube/Vimeo"].map(item => (
                      <span key={item} className="px-3 py-1 bg-white border border-secondary/15 rounded-full text-xs font-medium text-secondary">
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm italic">A On Line SAC não controla os cookies desses terceiros. Recomenda-se consultar suas políticas específicas.</p>
                </div>
              </div>

              {/* 4. Tempo de permanência */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">4</span>
                  Quanto tempo os cookies permanecem?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                    <div>
                      <strong className="text-text-main">Cookies de sessão:</strong> expiram ao fechar o navegador.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                    <div>
                      <strong className="text-text-main">Cookies persistentes:</strong> permanecem por um período determinado ou até serem apagados por você.
                    </div>
                  </li>
                </ul>
              </div>

              {/* 5. Gerenciar Cookies */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">5</span>
                  Como gerenciar ou desativar cookies
                </h3>
                <p>Você pode alterar suas preferências a qualquer momento através das configurações do seu navegador:</p>
                
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                    <strong>Chrome:</strong> Configurações → Privacidade e Segurança → Cookies
                  </div>
                  <div className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                    <strong>Firefox:</strong> Opções → Privacidade e Segurança → Cookies e Dados
                  </div>
                  <div className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                    <strong>Safari:</strong> Preferências → Privacidade
                  </div>
                  <div className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                    <strong>Edge:</strong> Configurações → Cookies e permissões de site
                  </div>
                </div>
                <p className="text-sm text-danger mt-2">* Desativar cookies pode afetar o funcionamento do site.</p>
              </div>

              {/* 6. Base Legal */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">6</span>
                  Base legal para o uso de cookies
                </h3>
                <p>O tratamento de dados via cookies pode ocorrer com base em:</p>
                <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                  <li>Consentimento (para cookies não essenciais);</li>
                  <li>Legítimo interesse (melhoria e segurança do site);</li>
                  <li>Cumprimento de obrigações legais.</li>
                </ul>
                <p>Você pode retirar seu consentimento a qualquer momento, conforme item 5.</p>
              </div>

              {/* 7. Alterações */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm">7</span>
                  Alterações desta Política
                </h3>
                <p>
                  A On Line SAC pode atualizar esta Política para refletir mudanças legais, técnicas ou operacionais. Quando isso ocorrer, publicaremos um aviso em nosso site. A versão mais recente estará sempre disponível aqui.
                </p>
              </div>

              {/* 8. Contato */}
              <div className="bg-secondary-dark text-white p-8 rounded-3xl mt-12">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <ShieldCheck className="text-primary" />
                  Fale conosco
                </h3>
                <p className="mb-6 text-text-on-dark-muted">
                  Em caso de dúvidas sobre esta Política ou sobre o uso de cookies, entre em contato com nosso DPO:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="text-primary w-5 h-5" />
                    <a href="mailto:dpo@onlinesac.com.br" className="hover:text-primary transition-colors font-medium">
                      dpo@onlinesac.com.br
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary w-5 h-5 mt-1" />
                    <span className="text-text-on-dark-muted">
                      Avenida Tamboré, 865 - Alphaville Industrial, Barueri - SP, CEP: 06460-000
                    </span>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/10 text-sm text-text-muted">
                  Site: www.onlinesac.com.br | Última atualização: 11/2025
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}