"use client";

import { Btn } from "@/components/editor/Btn";
import { Copy } from "@/components/editor/Copy";
import { EditSafeAnchor } from "@/components/editor/EditSafeLink";
import { usePageContext } from "@/context/PageContext";
import { fromHtml } from "@/lib/html";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { ArrowRight, CheckCircle2, Home, Mail, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function ObrigadoContent() {
  const { state } = usePageContext();
  const searchParams = useSearchParams();
  const isRh = searchParams?.get("from") === "rh";
  const steps = (state.steps as unknown[]) ?? [];

  const phone = fromHtml(
    getAtPathSimple(state, isRh ? "rhPhone" : "phone") || getAtPathSimple(state, "phone"),
  );
  const email = fromHtml(
    getAtPathSimple(state, isRh ? "rhEmail" : "email") || getAtPathSimple(state, "email"),
  );
  const ctaLabel =
    fromHtml(getAtPathSimple(state, "ctaServices.label")) ||
    fromHtml(getAtPathSimple(state, "ctaServices")) ||
    "Conheça nossas soluções";
  const servicesHref =
    fromHtml(getAtPathSimple(state, "ctaServices.href")) ||
    fromHtml(getAtPathSimple(state, "ctaServicesHref")) ||
    "/solucoes";

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-primary/30">
            <CheckCircle2 className="w-20 h-20 text-white" strokeWidth={2.5} />
          </div>
        </div>

        <Copy
          path="title"
          viewClassName="text-4xl md:text-5xl font-bold text-gray-900 mb-4 block"
        />

        <Copy
          path="subtitle"
          viewClassName="text-xl text-gray-700 mb-8 max-w-lg mx-auto block"
        />

        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
          <div className="w-3 h-3 rounded-full bg-primary/30" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 mb-10 shadow-lg">
          <Copy
            path="stepsTitle"
            viewClassName="text-2xl font-semibold text-gray-800 mb-4 block"
          />
          <ul className="text-left text-gray-600 space-y-3 max-w-md mx-auto">
            {steps.map((_, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-bold">{idx + 1}</span>
                </div>
                <Copy path={`steps[${idx}]`} viewClassName="block" />
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10 flex flex-col items-center gap-3 text-gray-700">
          <EditSafeAnchor href={`tel:${phone.replace(/\D/g, "")}`} className="flex items-center gap-2 hover:text-primary">
            <Phone className="h-5 w-5" />
            <span>{phone}</span>
          </EditSafeAnchor>
          <EditSafeAnchor href={`mailto:${email}`} className="flex items-center gap-2 hover:text-primary">
            <Mail className="h-5 w-5" />
            <span>{email}</span>
          </EditSafeAnchor>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Btn
            path="ctaHome"
            legacy={{ labelPath: "ctaHome" }}
            fallback={{
              label: "Voltar para o Início",
              href: "/",
              variant: "primary",
              size: "lg",
            }}
            className="px-8 py-6 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
          >
            <Home className="w-5 h-5 mr-3" />
          </Btn>
          <Btn
            path="ctaPhone"
            legacy={{ labelPath: "ctaPhone" }}
            fallback={{
              label: "Ligar Agora",
              href: `tel:${phone.replace(/\D/g, "")}`,
              variant: "outline",
              size: "lg",
            }}
            className="px-8 py-6 text-lg border-2"
          >
            <Phone className="w-5 h-5 mr-3" />
          </Btn>
          <Btn
            path="ctaServices"
            legacy={{ labelPath: "ctaServices.label", hrefPath: "ctaServices.href" }}
            fallback={{
              label: ctaLabel,
              href: servicesHref,
              variant: "outline",
              size: "lg",
            }}
            className="px-8 py-6 text-lg border-2"
          >
            <ArrowRight className="w-5 h-5 ml-2" />
          </Btn>
        </div>
      </div>
    </div>
  );
}
