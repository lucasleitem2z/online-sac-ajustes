"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Send, Loader2, CheckCircle2, RefreshCcw, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  className?: string;
  tracking: {
    category: string;
    label: string;
  };
  btnText?: string;
}

export const ContactForm = ({ className, tracking, btnText = "SOLICITAR PROPOSTA" }: ContactFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    value = value.replace(/\D/g, "");
    value = value.slice(0, 11);
    value = value.replace(/^(\d{2})(\d)/, "($1) $2");
    value = value.replace(/^(\(\d{2}\) \d)(\d{4})/, "$1 $2");
    value = value.replace(/(\d{4})(\d)/, "$1-$2");
    setPhone(value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Adiciona a origem do lead (pode ser dinâmico)
    const leadPayload = {
        ...data,
        origin: tracking.label 
    };

    try {
        const response = await fetch('/api/piperun', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(leadPayload),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Falha ao enviar lead.");
        }

        setIsSuccess(true);
        setPhone(""); 
        form.reset();

    } catch (error: any) {
        setIsError(true);
        setErrorMessage(error.message || "Ocorreu um erro inesperado. Tente novamente.");
    } finally {
        setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setIsError(false);
    setErrorMessage("");
  };

  const inputStyles = "w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-main placeholder:text-gray-400";

  return (
    <div className={cn("relative", className)}>
      
      {/* OVERLAY DE SUCESSO */}
      {isSuccess && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-white/60 backdrop-blur-md border border-white/40 shadow-sm animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
            <CheckCircle2 size={32} strokeWidth={3} />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Mensagem Enviada!</h3>
          <p className="text-gray-600 mb-6 max-w-xs">
            Agradecemos o contato. Nossa equipe de especialistas retornará em breve.
          </p>
          <Button 
            onClick={handleReset} 
            variant="outline" 
            size="sm"
            className="bg-white/80 hover:bg-white"
          >
            Enviar nova mensagem <RefreshCcw className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}

      {/* OVERLAY DE ERRO */}
      {isError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-red-50/60 backdrop-blur-md border border-white/40 shadow-sm animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
            <AlertTriangle size={32} strokeWidth={3} />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Ocorreu um Erro</h3>
          <p className="text-gray-600 mb-6 max-w-xs">
            {errorMessage}
          </p>
          <Button 
            onClick={handleReset} 
            variant="outline" 
            size="sm"
            className="bg-white/80 hover:bg-white"
          >
            Tentar Novamente <RefreshCcw className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}

      {/* FORMULÁRIO */}
      <form 
        onSubmit={handleSubmit} 
        className={cn(
            "space-y-4 transition-opacity duration-300",
            (isSuccess || isError) ? "opacity-20 pointer-events-none select-none filter blur-[1px]" : "opacity-100"
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
              <label className="sr-only" htmlFor="name">Nome</label>
              <input 
                id="name"
                required 
                type="text" 
                placeholder="Nome" 
                name="nome"
                className={inputStyles} 
              />
          </div>
          <div className="space-y-1">
              <label className="sr-only" htmlFor="company">Empresa</label>
              <input 
                id="company"
                required 
                type="text" 
                placeholder="Empresa" 
                name="empresa"
                className={inputStyles} 
              />
          </div>
        </div>

        <div className="space-y-1">
          <label className="sr-only" htmlFor="email">E-mail Corporativo</label>
          <input 
              id="email"
              required 
              type="email" 
              name="email"
              placeholder="E-mail Corporativo" 
              className={inputStyles} 
          />
        </div>

        <div className="space-y-1">
          <label className="sr-only" htmlFor="phone">Telefone / WhatsApp</label>
          <input 
              id="phone"
              required 
              type="tel" 
              placeholder="(00) 0 0000-0000"
              className={inputStyles}
              value={phone}
              onChange={handlePhoneChange}
              name="tel"
              maxLength={16}
          />
        </div>

        <div className="space-y-1">
          <label className="sr-only" htmlFor="message">Mensagem</label>
          <textarea 
              id="message"
              required 
              rows={3} 
              placeholder="Descreva seu desafio atual..." 
              name="mensagem"
              className={cn(inputStyles, "resize-none")}
          ></textarea>
        </div>
        
        <Button 
          type="submit" 
          size="lg"
          className="w-full text-lg py-6"
          disabled={isLoading}
          tracking={{ 
              event: "envio_formulario", 
              category: tracking.category, 
              label: tracking.label 
          }}
        >
          {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
              <>
                  {btnText} <Send className="w-5 h-5 ml-2" />
              </>
          )}
        </Button>
      </form>
    </div>
  );
};
