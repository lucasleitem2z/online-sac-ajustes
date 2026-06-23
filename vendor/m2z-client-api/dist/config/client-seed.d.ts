export type ClientSeedUser = {
    email: string;
    password: string;
    name: string;
};
/**
 * Usuário admin criado no MongoDB no primeiro boot da API.
 * Regra M2Z: mesmo e-mail/senha do cadastro ClickUp (Projetos); nome = título do projeto.
 *
 * Prioridade:
 * - M2Z_ADMIN_* ou CLIENT_DEV_* / PROJECT_NAME
 */
export declare function resolveClientSeedUser(): ClientSeedUser;
//# sourceMappingURL=client-seed.d.ts.map