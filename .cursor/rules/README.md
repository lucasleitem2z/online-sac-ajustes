# Cursor rules — projeto M2Z

Rules geradas automaticamente. **Não edite manualmente** — altere a fonte no monorepo `m2z-core` e rode:

```bash
pnpm sync:cursor-rules --target <caminho-deste-projeto>
```

| Arquivo | Pacote / origem |
|---------|-----------------|
| `m2z-control.mdc` | `@agencia/m2z-control` |
| `m2z-dashboard.mdc` | `@agencia/m2z-dashboard` |
| `section-backgrounds.mdc` | Plataforma M2Z |
| `client-default-lp.mdc` | Template LP |
| `client-scope.mdc` | Escopo monolito |
| `mode-edit.mdc` | Modo edição — WYSIWYG, botões, ícones, links |
| `edition-in-m2z-control.mdc` | Edição = pacote m2z-control (não duplicar no cliente) |
| `homolog-pipeline.mdc` | Gate .github + deploy homolog (alwaysApply — verifica e roda homolog:fix) |
