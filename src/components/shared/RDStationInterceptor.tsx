"use client";

import { useEffect } from "react";

export function RDStationInterceptor() {
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      // O RD Station envia eventos postMessage quando o formulário é submetido
      if (
        event.data &&
        event.data.type === "RDStation::Form::Submit" &&
        event.data.payload
      ) {
        try {
          // Extraindo os dados do payload
          const { fields } = event.data.payload;
          
          if (!fields) return;

          const nome = fields.find((f: any) => f.name === "name")?.value || "";
          const empresa = fields.find((f: any) => f.name === "company")?.value || "";
          const email = fields.find((f: any) => f.name === "email")?.value || "";
          const tel = fields.find((f: any) => f.name === "personal_phone")?.value || "";

          const leadPayload = {
            nome,
            empresa,
            email,
            tel,
            mensagem: "Contato via botão do WhatsApp RD Station",
            origin: "WhatsApp Popup RD Station"
          };

          const response = await fetch('/api/piperun', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(leadPayload),
          });

          if (!response.ok) {
            console.error("Falha ao enviar lead para o Piperun via RD Station interceptor.");
          }
        } catch (error) {
          console.error("Erro ao processar dados do RD Station para o Piperun:", error);
        }
      }
    };

    // Para o formulário HTML na página (sem iframe), podemos tentar interceptar a submissão
    const setupFormObserver = () => {
      const observer = new MutationObserver(() => {
        const forms = document.querySelectorAll('.rdstation-popup-js-form-identifier');
        forms.forEach(form => {
          // Garante que o event listener seja adicionado apenas uma vez
          if (!form.hasAttribute('data-intercepted')) {
            form.setAttribute('data-intercepted', 'true');
            
            form.addEventListener('submit', async (e) => {
              try {
                // @ts-ignore
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());
                
                // Mapeia os campos do RD Station para o padrão do nosso ContactForm
                const leadPayload = {
                  nome: data.name || "",
                  empresa: data.company || "",
                  email: data.email || "",
                  tel: data.personal_phone || "",
                  mensagem: "Contato via botão do WhatsApp RD Station",
                  origin: "WhatsApp Popup RD Station"
                };

                // Envia para o Piperun sem bloquear a submissão original do RD
                fetch('/api/piperun', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(leadPayload),
                }).catch(err => console.error("Erro no envio em background para Piperun:", err));
                
              } catch (error) {
                console.error("Erro ao interceptar form RD Station:", error);
              }
            });
          }
        });
      });

      observer.observe(document.body, { childList: true, subtree: true });
      return observer;
    };

    window.addEventListener("message", handleMessage);
    const observer = setupFormObserver();

    return () => {
      window.removeEventListener("message", handleMessage);
      observer.disconnect();
    };
  }, []);

  return null;
}
