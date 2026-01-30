"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Send, Loader2 } from "lucide-react";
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
  const [phone, setPhone] = useState(""); // Estado para controlar o valor do telefone

  // Função de Máscara de Telefone
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // 1. Remove tudo que não é número
    value = value.replace(/\D/g, "");

    // 2. Limita a 11 dígitos
    value = value.slice(0, 11);

    // 3. Aplica a máscara (00) 0 0000-0000
    value = value.replace(/^(\d{2})(\d)/, "($1) $2"); // (11) 9...
    value = value.replace(/^(\(\d{2}\) \d)(\d{4})/, "$1 $2"); // (11) 9 1234...
    value = value.replace(/(\d{4})(\d)/, "$1-$2"); // ...1234-5678

    setPhone(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de envio
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // alert("Mensagem enviada com sucesso! (Simulação)");
    setIsLoading(false);
    setPhone(""); // Limpa o telefone após envio
    // Opcional: Limpar o form todo resetando o e.target se necessário
  };

  const inputStyles = "w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-main placeholder:text-gray-400";

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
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
            value={phone} // Valor controlado pelo estado
            onChange={handlePhoneChange} // Função da máscara
            name="tel"
            maxLength={16} // Limite de caracteres da máscara
        />
      </div>

      <div className="space-y-1">
        <label className="sr-only" htmlFor="message">Mensagem</label>
        <textarea 
            id="message"
            required 
            rows={3} 
            placeholder="Descreva seu desafio atual..." 
            name="message"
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
  );
};