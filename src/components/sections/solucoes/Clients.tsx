"use client"

import { ClientsSection } from "@/components/sections/home/Clients";

export const SolucoesClients = ({data}: {data: any}) => {
    return (
        <ClientsSection
            title={data.title}
            subtitle={data.subtitle}
        />
    )
}
