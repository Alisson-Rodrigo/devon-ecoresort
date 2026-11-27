# Publicação automática na VPS

O workflow `.github/workflows/deploy.yml` valida pull requests para `main` e publica cada push na `main`. Também permite execução manual pelo GitHub Actions, selecionando `main`. Não há deploy a partir de PRs ou outras branches.

## Fluxo

1. Ubuntu 24.04, Node 22.23.1 e pnpm 12.18.0 instalam o lockfile.
2. ESLint, build, TypeScript e Playwright Chromium desktop/mobile precisam passar.
3. Os testes rodam com o pacote extraído em uma pasta isolada em `/tmp`, sem depender do `node_modules` do checkout. Links relativos internos do pnpm são preservados e validados na extração. O pacote Next.js standalone inclui `public`, `.next/static` e o SHA do commit. O artefato fica no Actions por sete dias.
4. Um job separado recebe os secrets e transmite o pacote via SSH com a chave de host fixada.
5. A VPS valida o pacote, instala em `/var/www/devon-releases/ci-<SHA>-<timestamp>` e troca `/var/www/devon-current`. Reinicia apenas `devon-ecoresort` na porta interna 9010.
6. Se as rotas `/`, `/projeto` ou HTTPS local falharem, restaura o destino e a configuração anteriores. Há uma breve interrupção durante o restart do Devon.

O Nginx, TLS, banco e serviços dos outros sites não são alterados. Releases anteriores e chunks estáticos são preservados. Não existe limpeza automática: acompanhe `df -h /` e remova releases antigas somente após verificar os destinos de `devon-current` e `devon-previous`.

## Acesso

- Secret `VPS_SSH_KEY`: chave privada exclusiva do usuário `devon-deploy`.
- Secret `VPS_KNOWN_HOSTS`: chave pública SSH da VPS, conferida pela conexão administrativa.
- Variable `VPS_HOST`: endereço da VPS.
- A chave autoriza apenas `deploy <SHA>`, sem shell, PTY ou encaminhamento SSH.
- O usuário usa `sudo` somente para `/usr/local/sbin/devon-deploy`, instalado e controlado por root. O script aceita apenas SHA hexadecimal e só gerencia o serviço Devon.
- Quem pode modificar `main` ou o workflow pode publicar código como a conta da aplicação. Proteja o acesso ao repositório e as revisões da branch.

Os scripts de `scripts/deploy/` são instalados na VPS por um administrador com `bash setup.sh chave-publica.pub`. Alterações nesses scripts no Git não atualizam automaticamente os arquivos privilegiados da VPS. O setup salva backup e não reinicia o site. Nunca versione chaves privadas.

## Diagnóstico e rollback (na VPS como root)

```bash
systemctl status devon-ecoresort --no-pager
journalctl -u devon-ecoresort -n 100 --no-pager
readlink -f /var/www/devon-current
readlink -f /var/www/devon-previous
```

Após ao menos um deploy standalone bem-sucedido, para voltar à release anterior:

```bash
previous=$(readlink -f /var/www/devon-previous)
test -f "$previous/server.js" && {
  ln -sfn "$previous" /var/www/devon-current.next
  mv -Tf /var/www/devon-current.next /var/www/devon-current
  systemctl restart devon-ecoresort
}
```

O primeiro deploy migra a versão manual da Etapa 09. Para voltar especificamente ao formato manual anterior, restaure o `release.conf` do backup `/root/devon-deploy-backup/ci-*/`, execute `systemctl daemon-reload` e reinicie apenas `devon-ecoresort`.

Para revogar o acesso do Actions, remova a chave de `/var/lib/devon-deploy/.ssh/authorized_keys` e o secret `VPS_SSH_KEY` no GitHub. Isso não interrompe o site publicado.

Referências: [Next.js standalone](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) e [secrets do GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
