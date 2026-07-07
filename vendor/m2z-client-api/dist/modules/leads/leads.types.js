export const DEFAULT_LEAD_STAGES = [
    { name: "Novo Lead", order: 0, isDefault: true },
    { name: "Contato Feito", order: 1 },
    { name: "Apresentação", order: 2 },
    { name: "Proposta Enviada", order: 3, integrationEvent: "MQL" },
    { name: "Oportunidade", order: 4, integrationEvent: "SQL" },
    { name: "Venda Concluida", order: 5, integrationEvent: "Purchase" },
    { name: "Desqualificados", order: 6, integrationEvent: "Disqualified" },
];
//# sourceMappingURL=leads.types.js.map