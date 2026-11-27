# Devon Ecoresort — contexto para continuar o projeto

A etapa atual está descrita no [relatório da migração FORME](docs/STAGE_10_FORME_MIGRATION.md). Na branch `codex/forme-devon`, a raiz usa o código real do template FORME, adaptado em `components/forme/`, com a licença MIT em `licenses/FORME-MIT.txt`. A rota `/projeto` mantém a consulta e a apresentação acadêmica. A versão anterior está documentada na [Etapa 09](docs/STAGE_09_CINEMATIC_REDESIGN.md), com checkpoint Git `checkpoint/pre-forme-2026-11-27`.

A revisão da experiência principal removeu os acessos à consulta técnica, organizou a seção Experiência Devon em uma colagem editorial de quatro renders e um carrossel com outros quatro ambientes e usa revelações somente por opacidade. A consulta acadêmica continua preservada em `/projeto`, fora da navegação principal. Validação desta revisão: build, TypeScript e ESLint aprovados; 11 testes da landing aprovados e uma duplicação responsiva omitida.



A revisão em andamento na branch `codex/chales-tipografia` adiciona o catálogo de seis fichas de chalés na seção Habitar (perspectiva/planta, variantes acessíveis identificadas) e reduz a escala dos títulos. Os assets e textos vêm de `lib/exhibit.ts` e `public/exhibit/chalets`. Consulte o final do relatório da Etapa 10.

## Como trabalhar neste repositório

- Responda em português brasileiro. Explique comandos, erros e soluções em português e preserve os nomes de comandos, variáveis e sintaxe. Seja direto e use exemplos executáveis no Ubuntu.
- Antes de executar comandos que alterem o sistema, explique o que será feito. Confira `git status --short` antes de editar e preserve alterações locais.
- Leia este arquivo, o briefing mais recente e, para entender o estado entregue, o [relatório da Etapa 07](docs/STAGE_07_VISUAL_REDESIGN.md). Continue a partir do código existente. Os anexos e o histórico da conversa anterior não são necessários para executar a aplicação.
- Preserve a identificação de projeto acadêmico, a marca oficial, os créditos e a arquitetura documentada. Use renderizações e pranchas verificadas. Evite inventar edificações, geometria, dados ambientais, tipologias ou recursos de reserva. Conserve os originais e gere derivados em caminhos separados.

## Objetivo e estado atual

Exposição arquitetônica imersiva do projeto acadêmico Devon Ecoresort, em São José do Piauí, próximo à Capadócia Nordestina. Autoria de Jamille Leal Brito Rocha, orientação de Verika Michelle de Pádua Rios Magalhães e vínculo com a UNIFSA. A assinatura editorial é “380 milhões de anos em paisagem”.

O repositório privado [Alisson-Rodrigo/devon-ecoresort](https://github.com/Alisson-Rodrigo/devon-ecoresort) usa a branch `main`. O commit `03f520d` importou a aplicação pronta até a Etapa 07. Código, renders originais JPEG, acervo derivado, arquivos web, documentação, testes, capturas e gravações estão versionados. O RVT e os PDFs originais estavam fora da pasta versionada e precisam ser transferidos separadamente para trabalhos de reexportação ou conferência de fonte.

## Histórico das etapas

| Etapa | O que foi entregue | Onde consultar |
| --- | --- | --- |
| 01 | Auditoria do diretório e da stack, inventário visual, seleção estratégica e diagnóstico inicial de viabilidade 3D. | [Auditoria](docs/TECHNICAL_AUDIT.md) · [Catálogo](docs/ASSET_CATALOG.md) · [Direção inicial](docs/CREATIVE_DIRECTION.md) |
| 02 | Base Next.js, identidade tipográfica inicial, hero e narrativa cinematográfica com a passagem dia/noite e créditos. | [Contexto acadêmico](docs/PROJECT_CONTEXT.md) · [Storyboard](docs/IMMERSIVE_STORYBOARD.md) |
| 03 | Integração da marca oficial, das fontes acadêmicas e dos derivados extraídos das pranchas e do memorial. | [Marca](docs/OFFICIAL_BRAND.md) · [Conteúdo arquitetônico](docs/ARCHITECTURAL_CONTENT.md) |
| 04 | Expansão para 15 capítulos e três interlúdios, atlas de mapas e implantação, tipologias, plantas, galeria e cenas conceituais de geologia e materiais. O RVT entrou no acervo local. | [Estratégia de conteúdo](docs/CONTENT_STRATEGY.md) · [Experiências 3D](docs/3D_EXPERIENCES.md) |
| 05 | Refinamento da composição, do movimento, da iluminação, da biblioteca de materiais e da leitura do atlas. | [Direção artística](docs/ART_DIRECTION.md) · [Sistema de animação](docs/ANIMATION_SYSTEM.md) |
| 06 | Infraestrutura de integração GLB/GLTF, contrato de assets, carregamento antecipado de WebGL e modo de apresentação com 15 capítulos. | [Integração](docs/ARCHITECTURAL_3D_INTEGRATION.md) · [Guia de exportação](docs/REVIT_EXPORT_GUIDE.md) |
| 07 | Hero oficial A01 mais claro, progresso no topo, geologia monumental em sete fases reversíveis, transição para a fotografia oficial, setores contextuais, amostras com entrada e saída espaciais e diagramas ambientais animados. | [Relatório](docs/STAGE_07_VISUAL_REDESIGN.md) · [Composição](docs/SPATIAL_DESIGN_SYSTEM.md) · [Transições](docs/CINEMATIC_TRANSITIONS.md) · [Mobile](docs/RESPONSIVE_ART_DIRECTION.md) |

## Executar no Ubuntu

Use Git e a credencial da conta com acesso ao repositório privado. O ambiente validado utilizava Node.js 22.22.1 e pnpm 12.18.0. Com Node e pnpm disponíveis no terminal:

```bash
git clone https://github.com/Alisson-Rodrigo/devon-ecoresort.git
cd devon-ecoresort
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

Abra [127.0.0.1:3000](http://127.0.0.1:3000). Para produção local, use `pnpm build` seguido de `pnpm start --hostname 127.0.0.1`. A aplicação versionada é estática e roda com os assets incluídos.

Para validar, interrompa o servidor de desenvolvimento antes do build. Na primeira execução, instale o Chromium do Playwright. Se faltarem bibliotecas do sistema, `pnpm exec playwright install --with-deps chromium` também instala essas dependências e pode exigir autenticação de administrador.

```bash
pnpm exec playwright install chromium
pnpm build
pnpm typecheck
pnpm lint
pnpm test:e2e --workers=2
```

A suíte sobe o build em `127.0.0.1:3001`. Para usar um servidor já iniciado, defina `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000`. As capturas e gravações de referência estão em [docs/screenshots/etapa-07](docs/screenshots/etapa-07). O roteiro reproduzível está em [scripts/review-stage05.mjs](scripts/review-stage05.mjs).

## Mapa do código

- `app/page.tsx` abre a landing page FORME de `components/forme/`, com dados em `content.ts`, estilo original em `styles/theme.css` e adaptações em `styles/devon.css`. A rota `/projeto` usa a exposição acadêmica e suas bases em `app/globals.css`, `app/art-direction.css` e `app/spatial-design.css`.
- `components/cinema/` reúne as cenas cinematográficas e as animações GSAP/ScrollTrigger. `components/site-navigation.tsx` cuida de menu, progresso, foco e modo de apresentação.
- `components/exhibit/` reúne mapas, implantação, galeria, materiais e geologia. `lib/exhibit.ts` guarda dados editoriais. `lib/geology-sequence.ts` converte a rolagem em estado reversível.
- `components/architecture/` e `lib/architectural-*.ts` implementam e validam a visualização arquitetônica opcional.
- `public/renders/`, `public/exhibit/` e `public/brand/` são os assets servidos ao navegador. `assets/official/` contém derivados do acervo. Os JPEGs originais permanecem na raiz. `scripts/` contém utilitários de preparação e revisão.
- Stack em uso: Next.js, TypeScript, Tailwind CSS, React, Three.js, React Three Fiber, Drei, GSAP/ScrollTrigger e Playwright. A rolagem usa o navegador e ScrollTrigger. As versões para instalação estão no lockfile.

## Verificação e próximos insumos

- Migração FORME: build, TypeScript e lint aprovados. Na suíte de 52 casos, 47 passaram, 1 foi omitido e 4 falharam na consulta acadêmica. Os 13 casos executados da landing page passaram. A falha da âncora de materiais foi reproduzida no checkpoint anterior. Consulte `docs/STAGE_10_FORME_MIGRATION.md`.

- Validação histórica da reconstrução anterior: build, TypeScript e ESLint aprovados; suíte completa com 49 testes aprovados e uma duplicação da matriz omitida, em execução serial. A rodada final da landing page com AVIF aprovou 11 casos e omitiu a mesma duplicação. Consulte o relatório da Etapa 09 para acessibilidade, métricas e a limitação dos testes WebGL concorrentes.
- Validação histórica da Etapa 07: 26 testes Playwright aprovados no Chromium desktop e mobile. A suíte cobre navegação, sobreposição nas âncoras, rolagem reversa, hotspots, zoom, modo de apresentação, movimento reduzido, ausência de WebGL e ausência de JavaScript. Na auditoria local, 30 originais conferiram por SHA-256.
- Na comparação mobile limitada com a Etapa 06, a entrada na geologia sem aquecimento caiu de 4,67 s para 2,26 s. Com antecipação, passou de 113 ms para 102 ms. O LCP do hero passou de 724 ms para 800 ms. São medidas de laboratório. Falta validar em celulares físicos e projetores.
- Em telas baixas, no modo de apresentação e com movimento reduzido, a geologia prioriza a leitura e o controle manual quando WebGL está disponível. Sem WebGL, há uma alternativa gráfica. Geologia e amostras são representações conceituais.
- O arquivo de origem do modelo chama-se `TCC - ECORESORT(Recuperação).rvt`. A próxima etapa 3D depende de receber ou exportar o terreno e a implantação a partir dele, conferir geometria, norte, escala e pontos de controle, e registrar os arquivos em `public/models/manifest.json`. O build estático só oferece o visualizador após aprovar e validar o manifesto. A implantação pública atual usa as pranchas e os renders oficiais. Consulte o [contrato GLB/GLTF](docs/GLB_ASSET_CONTRACT.md) e o [checklist](docs/3D_INTEGRATION_CHECKLIST.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
