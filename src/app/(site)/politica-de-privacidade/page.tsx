import { InternalHero } from "@/components/shared/InternalHero";
import { LAYOUT, cn } from "@/lib/utils";
import { Shield, Mail, MapPin, Globe, Lock, UserCheck } from "lucide-react";

export const metadata = {
  title: "Política de Privacidade |  On Line SAC",
  description: "Saiba como a  On Line SAC protege seus dados pessoais e garante sua privacidade.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero 
        title="POLÍTICA DE PRIVACIDADE" 
        subtitle="Compromisso com a proteção e segurança dos seus dados." 
      />

      <section className={cn("bg-white", LAYOUT.sectionPadding)}>
        <div className={LAYOUT.container}>
          <div className="max-w-4xl mx-auto">
            
            {/* Cabeçalho do Documento */}
            <div className="mb-12 border-b border-border pb-8">
              <h2 className="text-3xl font-bold text-text-main mb-2">Política de Privacidade – On Line SAC</h2>
              <p className="text-primary font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Vigente a partir de: 11/2025
              </p>
            </div>

            {/* Conteúdo Principal */}
            <div className="space-y-12 text-text-muted text-lg leading-relaxed">

              {/* 1. Quem somos */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                  Quem somos
                </h3>
                <p>
                  A On Line SAC oferece soluções digitais para atendimento ao consumidor, atuando como ponte entre os consumidores e as empresas contratantes. Ao acessar nosso site ou aplicativo, você confia a nós seus dados. Esta Política explica como protegemos essas informações.
                </p>
              </div>

              {/* 2. Quais dados coletamos */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                  Quais dados coletamos e por quê
                </h3>
                <p>Podemos coletar seus dados quando você usa nosso site ou app, preenche formulários ou entra em contato conosco.</p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-3 flex items-center gap-2">
                      <UserCheck className="w-5 h-5"/> Dados coletados:
                    </h4>
                    <ul className="space-y-2 text-sm list-disc pl-5 marker:text-primary">
                      <li><strong>Dados cadastrais:</strong> nome, e-mail, telefone, CPF;</li>
                      <li><strong>Dados de navegação:</strong> IP, geolocalização, tipo de dispositivo, navegador;</li>
                      <li><strong>Dados de atendimento:</strong> mensagens, número de protocolo, registros de interações;</li>
                      <li><strong>Cookies:</strong> tecnologias para melhorar sua experiência.</li>
                    </ul>
                  </div>
                  
                  <div className="bg-surface p-6 rounded-2xl border border-border">
                    <h4 className="font-bold text-secondary mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5"/> Finalidade do uso:
                    </h4>
                    <ul className="space-y-2 text-sm list-disc pl-5 marker:text-primary">
                      <li>Prestar nossos serviços;</li>
                      <li>Cumprir obrigações legais;</li>
                      <li>Garantir segurança e prevenir fraudes;</li>
                      <li>Melhorar a experiência de uso do site/app;</li>
                      <li>Atender solicitações dos consumidores.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 3. Como usamos */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">3</span>
                  Como usamos e compartilhamos os dados
                </h3>
                <p>Seus dados são utilizados apenas para as finalidades descritas acima. Podemos compartilhar com:</p>
                <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                  <li>Empresas contratantes que utilizam nossos serviços;</li>
                  <li>Prestadores de serviço que nos ajudam a operar a plataforma (hospedagem, segurança, etc.);</li>
                  <li>Autoridades, quando exigido por lei.</li>
                </ul>
                <p className="font-bold text-text-main mt-2">Nunca vendemos seus dados.</p>
              </div>

              {/* 4. Bases legais */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">4</span>
                  Bases legais para tratamento
                </h3>
                <p>O tratamento dos seus dados é feito com base:</p>
                <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                  <li>No seu consentimento, quando necessário;</li>
                  <li>Para cumprimento de contrato ou atendimento à sua solicitação;</li>
                  <li>Para cumprimento de obrigação legal ou regulatória;</li>
                  <li>Com base no nosso legítimo interesse, sempre respeitando seus direitos.</li>
                </ul>
              </div>

              {/* 5. Seus direitos */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">5</span>
                  Seus direitos como titular de dados
                </h3>
                <p>Você tem direito a:</p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                    <li>Saber se tratamos seus dados e quais são;</li>
                    <li>Corrigir dados incompletos, errados ou desatualizados;</li>
                    <li>Solicitar anonimização, bloqueio ou eliminação;</li>
                  </ul>
                  <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                    <li>Pedir portabilidade;</li>
                    <li>Revogar consentimentos;</li>
                    <li>Contestar o tratamento se discordar.</li>
                  </ul>
                </div>
                <p className="text-sm italic mt-2">Você pode exercer esses direitos gratuitamente pelo canal de contato do DPO.</p>
              </div>

              {/* 6. Segurança */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-text-main flex items-center gap-3">
                  <span className="bg-secondary/8 text-secondary w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold">6</span>
                  Segurança da informação
                </h3>
                <p>Adotamos medidas técnicas e administrativas para proteger seus dados, incluindo:</p>
                <div className="flex flex-wrap gap-3 mt-2">
                  {["Criptografia", "Controle de acesso", "Monitoramento de sistemas", "Treinamento de equipe"].map(item => (
                    <span key={item} className="px-4 py-2 bg-surface border border-border rounded-full text-sm font-medium text-secondary flex items-center gap-2">
                      <Lock className="w-3 h-3" /> {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* 7, 8, 9 - Blocos menores */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-text-main mb-2">7. Cookies</h3>
                  <p>Usamos cookies para melhorar a navegação. Você pode gerenciar ou desabilitar os cookies nas configurações do seu navegador. Mais informações estão na Política de Cookies.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-text-main mb-2">8. Retenção e exclusão dos dados</h3>
                  <p>Guardamos seus dados enquanto forem necessários para cumprir as finalidades desta Política, ou enquanto houver obrigação legal. Após esse prazo, os dados são eliminados ou anonimizados.</p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-text-main mb-2">9. Transferência internacional de dados</h3>
                  <p>Seus dados podem ser armazenados em servidores fora do Brasil, sempre com garantias adequadas de proteção e segurança, conforme exigido pela LGPD.</p>
                </div>
              </div>

              {/* 10. Contato DPO */}
              <div className="bg-secondary/5 border border-secondary/10 p-8 rounded-3xl mt-8">
                <h3 className="text-2xl font-bold text-secondary mb-6 flex items-center gap-3">
                  10. Fale com o nosso DPO
                </h3>
                <p className="mb-6 text-text-muted">
                  Se tiver dúvidas, sugestões ou quiser exercer seus direitos, entre em contato:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                        <Mail className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-text-muted uppercase">E-mail</p>
                        <a href="mailto:dpo@onlinesac.com.br" className="text-lg font-bold text-secondary hover:text-primary transition-colors">
                        dpo@onlinesac.com.br
                        </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-primary shrink-0">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-text-muted uppercase">Endereço</p>
                        <span className="text-text-main">
                        Avenida Tamboré, 865 - Alphaville Industrial, Barueri - SP, CEP: 06460-000
                        </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 11. Atualizações */}
              <div className="pt-8 border-t border-border">
                <h3 className="text-xl font-bold text-text-main mb-2">11. Atualizações desta política</h3>
                <p className="mb-6">
                  Esta Política pode ser atualizada para refletir mudanças na lei ou nos serviços. Quando isso acontecer, você verá um aviso no site/app. A versão mais atual estará sempre disponível aqui.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-text-muted bg-surface p-4 rounded-xl">
                  <span className="font-bold text-text-muted">On Line SAC</span>
                  <a href="https://www.onlinesac.com.br" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Globe className="w-4 h-4" /> www.onlinesac.com.br
                  </a>
                  <span>Última atualização: 11/2025</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}