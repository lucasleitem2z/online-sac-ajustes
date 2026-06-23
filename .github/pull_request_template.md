## Fluxo M2Z (obrigatório)

| Etapa | Base da PR | Quando |
|-------|------------|--------|
| Desenvolvimento | **`homolog`** | Feature pronta para homologação |
| Produção | **`master`** ou **`main`** | Após aprovação em homologação (URL `hmg-*`) |

**Nunca** abra PR de `feat/*` direto para `master`/`main`.

## Checklist

- [ ] PR aponta para a base correta (`homolog` ou `master`/`main`)
- [ ] Card ClickUp vinculado (branch `feat/M2Z-{taskId}-*`)
- [ ] Testado localmente (`pnpm dev` / `pnpm validate:m2z` se existir)
- [ ] Variáveis de ambiente de homolog conferidas na Vercel (se aplicável)

## Homologação

Após merge em `homolog`, validar em:

- Vercel: `hmg-{projeto}.vercel.app`
- Domínio do cliente (se configurado): `hmg.{dominio-cliente}`

## Produção

Só após homologação aprovada no ClickUp: abrir PR **`homolog` → `master`/`main`**.
