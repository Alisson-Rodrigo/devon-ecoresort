# Devon Ecoresort · Migração para FORME

Implementação na branch `codex/forme-devon`, a partir de `Jorge-Dev`, commit `297d31f`. Checkpoint Git: `checkpoint/pre-forme-2026-11-27`. O diretório estava limpo antes da migração.

## Fonte real e licença

A base foi clonada de [somnathraz/nextjs-webgl-templates](https://github.com/somnathraz/nextjs-webgl-templates), commit `24501525c2a23715bc5b67789c95da55d5a52c84`. Foram confirmados `src/features/forme`, `src/app/forme` e `public/forme`. A execução original ocorreu em `/tmp/devon-forme-source`, porta 3101, com capturas desktop e mobile. Apenas o layout global temporário teve o carregamento de fontes Google retirado para não depender da rede; a rota usa Arial e Georgia na folha original. A cópia temporária apresentou aviso de segurança do Next 16.4.2 e carregamento lento do WebGL. A versão do Devon permaneceu em Next 16.4.6; não se adotou o package.json inteiro da coleção.

Foram consultadas a [página do template](https://somanathkhadanga.com/templates/forme), a [demonstração](https://demo.somanathkhadanga.com/forme) e o código-fonte. A página comercial não retornou conteúdo útil pelo extrator. A demonstração e a cópia local permitiram conferir composição e controles.

A licença MIT integral foi preservada em `licenses/FORME-MIT.txt` e `public/licenses/FORME-MIT.txt`, com link no rodapé. `components/forme/upstream.json` registra hashes SHA-256 dos arquivos originais. A autoria arquitetônica do Devon é mantida separada da autoria do template.

## Extração e arquitetura

`components/forme/home.tsx`, `styles/theme.css`, `components/reveal.tsx`, `components/project-details.tsx`, `components/architecture-experience.tsx` e `hooks/use-architecture-scroll.ts` derivam diretamente do FORME. A folha original foi conservada integralmente, com um aviso MIT no topo. `styles/devon.css` reúne a adaptação de paleta, tipografia, legibilidade e layout responsivo. O README da feature descreve a proveniência.

A abertura em tela cheia, o controle circular de exploração, as introduções tipográficas, a disposição editorial do projeto, a composição em duas colunas e a marca monumental no rodapé mantêm a organização do template. Manrope e Cormorant Garamond incorporam a identidade editorial existente; a marca usa o SVG oficial. Marfim, areia, marrom e oliva substituem as cores do estudo fictício.

O `Reveal` conserva deslocamento de 30 px, duração de 0,8 s e a curva original. A entrada fotográfica de 2,3 s e o zoom discreto das fotografias foram mantidos. A seção sticky usa o hook original com progresso normalizado e requestAnimationFrame, sem bloquear wheel ou touch. Seleção manual de vistas e retorno a “Seguir rolagem” permanecem funcionais.

A casa procedural do FORME não foi importada: é fictícia e não representa o Devon. A experiência foi adaptada para A03, A06 e A07, com transições fotográficas e mudança sutil de enquadramento. Também ficaram de fora as paletas que alteravam os materiais da casa, o botão de download da coleção, a imagem gerada do Courtyard House e todos os demais templates.

As únicas dependências novas são `motion@12.43.0` e `lucide-react@0.468.0`. As versões existentes de Next, React, Three e GSAP foram preservadas. O lockfile recebeu as dependências transitivas correspondentes. A instalação nesta máquina exigiu o store já associado ao projeto; houve timeout ao tentar baixar novamente o tarball de Next já instalado. Os pacotes novos foram instalados e os manifestos concluídos com `--lockfile-only --offline`; build e testes utilizam a instalação disponível. Uma instalação limpa em outra máquina deve seguir `pnpm install --frozen-lockfile`.

## Narrativa e preservação

1. Chegada: A01, marca Devon, assinatura e identificação acadêmica.
2. Essência: Devoniano, Capadócia Nordestina e relação com o território.
3. Implantação e paisagem: vista aérea, aproximação ao pórtico e permanência à noite.
4. Habitar: fachada A15, informações confirmadas dos 25 chalés e modal com notas do projeto.
5. Experiência: spa A13 e síntese de lazer, restaurante e bem-estar.
6. Galeria: A21, A10 e A17, com teclado, toque e controles.
7. Contemplação: lago A05, chamada para o projeto completo e créditos.

A raiz substitui a landing page anterior; seus componentes e CSS exclusivos sem referências foram removidos. O histórico Git e o checkpoint preservam a implementação anterior. A rota `/projeto`, a apresentação acadêmica e `/leitura/projeto` continuam independentes. `/leitura/filme` usa a composição FORME estática. As âncoras técnicas antigas, incluindo materiais, encaminham à consulta.

Não houve alteração dos JPEGs, SVGs oficiais, renders, pranchas ou derivados existentes. Não foi criado modelo arquitetônico fictício. O manifesto arquitetônico não está presente neste checkout; o leitor continua retornando `null`, sem expor geometria não aprovada. PDFs e RVT permanecem insumos externos, conforme documentação anterior.

## Qualidade e revisão

As skills `frontend-design` e `sites` foram lidas e aplicadas no fluxo de implementação local. Foram consultados os guias de Server/Client Components e CSS da versão instalada do Next. A automação usa a infraestrutura Playwright existente; não foi alegado uso de uma skill Playwright ausente neste ambiente.

O primeiro ciclo visual conferiu as sete composições em desktop e mobile. O segundo revisou a seção sticky, o modo reduzido, o modal, as âncoras e a galeria. A alternativa sem JavaScript expõe as três fotos da exploração em sequência. Em movimento reduzido, a seção abandona o sticky e os controles de troca, mantendo as fotos em fluxo. Telas baixas usam uma composição local sem sticky. Os controles recebem foco visível e o modal restitui o foco ao botão de origem.

Foi corrigida uma diferença de hidratação do `Reveal` ao consultar movimento reduzido no primeiro render. O estado inicial agora é idêntico no servidor e cliente; CSS fornece a alternativa reduzida antes da hidratação. A preferência na exploração utiliza `useSyncExternalStore`, respondendo também a mudanças em tempo real.

## Registros e reprodução

Capturas originais e adaptadas ficam em `output/playwright/forme`. As imagens `desktop-full.jpg` e `mobile-full.jpg` usam a rota de leitura estática, para mostrar todo o conteúdo sem a reserva de rolagem do sticky; as capturas `*-full-rolagem.jpg` preservam o documento animado. Os vídeos registram a rolagem real da raiz. O roteiro `scripts/review-forme.mjs` gera screenshots por seção, cinco posições do trecho espacial, páginas completas, gravações contínuas de ida e volta e vídeo das interações.

Neste ambiente, com o Chrome do sistema e FFmpeg do Playwright instalado em `/tmp`:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/opt/google/chrome/chrome \
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 \
node node_modules/@playwright/test/cli.js test --workers=1

PLAYWRIGHT_CHROMIUM_EXECUTABLE=/opt/google/chrome/chrome \
PLAYWRIGHT_BROWSERS_PATH=/tmp/devon-forme-browsers \
node scripts/review-forme.mjs
```

A variável de executável é opcional; uma instalação usual pode usar o Chromium instalado por `pnpm exec playwright install chromium`.

## Resultado da validação

Build de produção, TypeScript e ESLint aprovados. A suíte completa executou 52 casos com um worker: 47 aprovados, 1 omitido (repetição da mesma matriz responsiva no perfil mobile) e 4 falhas na consulta acadêmica. Todos os 13 casos executados da landing page FORME passaram.

A matriz cobriu 360 × 800, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1280 × 720, 1440 × 900, 1920 × 1080 e 844 × 390. Foram verificadas largura do documento, interseção entre seções, limites dos títulos, âncoras, reload e retorno ao início. Os testes do trecho espacial verificam avanço, reversão, override manual e retorno ao scroll. Modal, teclado da galeria, movimento reduzido, leitura estática, licença e ausência de JavaScript passaram.

Falhas da consulta: o percurso completo desktop excedeu 30 s; a geologia desktop excedeu 30 s; a verificação de âncoras desktop retornou posição incompatível; no mobile o teste de âncora diurna esperava `src` ausente, mas a imagem noturna já havia sido carregada. As asserções e os limites desses testes não foram enfraquecidos. Os arquivos acadêmicos envolvidos não sofreram modificações. A comparação com o checkpoint está em `output/playwright/forme/comparacao-checkpoint.json`: em Materiais, o título ficou em −94,828 px nas duas versões, com cabeçalho terminando em 74,391 px. Isso confirma a falha de posição anterior à migração. Os timeouts e a expectativa de carregamento ainda exigem diagnóstico adicional; não foram classificados como corrigidos.

A gravação inicial registrou uma resposta 404 de `/favicon.ico`. O metadata agora aponta ao SVG oficial existente. A navegação final, em desktop e mobile, não registrou erros de console ou de execução (`console-final.json`). O registro bruto inicial foi preservado em `revisao.json`. Os vídeos contínuos têm rolagem de ida e volta; `interacoes.webm` cobre seleção de vistas, notas e galeria. Não foi declarada uma medição de FPS ou Core Web Vitals nesta migração.

## Limites

Não houve publicação, push ou fusão com `Jorge-Dev`. A validação mobile usa emulação, não aparelhos físicos. Não se declara superioridade artística como métrica objetiva, nem Core Web Vitals de produção: o objetivo é preservar a linguagem FORME com conteúdo e arquitetura verificáveis. O WebGL fictício foi excluído deliberadamente. A execução isolada do template sofreu carregamento lento e avisos da sua versão de Next; isso não foi transferido à stack do Devon.

## Revisão — experiência em uma página

A navegação principal agora permanece na landing. Foram retirados os links para a consulta acadêmica, o acesso às notas e os indicadores técnicos do bloco Habitar. A rota `/projeto` e seu conteúdo permanecem preservados separadamente, assim como os créditos acadêmicos no rodapé.

A seção Experiência Devon passou de três imagens em carrossel para oito renders oficiais em sequência vertical: A21, A14, A22, A02, A10, A09, A24 e A17. Os originais não foram alterados. Imagens e textos aparecem por opacidade ao entrar na área visível; não há animação de deslocamento ou zoom das imagens. A troca das vistas espaciais também usa apenas opacidade. Movimento reduzido e acesso sem JavaScript continuam contemplados.

Build de produção, TypeScript e ESLint aprovados. A suíte específica da landing (`devon-film.spec.ts` e `home-layout.spec.ts`) aprovou 11 casos e omitiu a repetição mobile da matriz responsiva. A nova cobertura verifica as oito imagens carregadas e a ausência de transformações nas revelações. As capturas desktop/mobile desta revisão estão em `output/playwright/forme-experiencia`. A suíte acadêmica não foi reexecutada nesta revisão; os quatro resultados anteriores registrados acima continuam pendentes. O roteiro de revisão aceita `DEVON_REVIEW_OUTPUT` para salvar novas evidências sem sobrescrever as anteriores.

## Refinamento — colagem editorial e carrossel

A sequência vertical foi substituída por uma composição com hierarquia: texto lateral sobre a relação entre água e paisagem, colagem assimétrica de quatro renders com legendas e carrossel dos quatro ambientes internos. No desktop, o texto acompanha a colagem; no tablet ele assume duas colunas acima das imagens; no celular, a colagem alterna imagens de destaque e pares menores. O carrossel oferece prévia do próximo ambiente, setas, contador, indicador de posição, navegação por teclado e rolagem nativa por toque. Sem JavaScript, a faixa continua acessível por rolagem e os controles sem função ficam ocultos.

As imagens entram por opacidade, sem deslocamentos de entrada ou zoom. A navegação do carrossel responde à ação do visitante e respeita movimento reduzido. A matriz responsiva verifica também os limites internos da colagem, da faixa e dos controles, evitando que o recorte externo da página esconda transbordamentos. Novas capturas em `output/playwright/forme-editorial`.

As capturas editoriais usam movimento reduzido, texto lateral sem sticky para preservar sua posição de origem no registro completo e ocultação do link de salto apenas na captura. Essas alterações de captura não modificam a página servida.

Validação final do refinamento: build, TypeScript e ESLint aprovados; 11 testes aprovados, com uma duplicação da matriz mobile omitida. Foram aprovados os controles por clique e teclado, carregamento dos oito renders, revelações por opacidade e limites internos nas nove dimensões da matriz responsiva.

## Catálogo de chalés e escala tipográfica

Na branch `codex/chales-tipografia`, a seção Habitar passou a exibir um catálogo com seletor lateral, perspectiva em fundo branco e alternância para a planta. O tratamento difere da faixa fotográfica da Experiência Devon: uma ficha por vez, índice de tipologias, descrição ao lado dos controles e troca por opacidade. No celular, o índice passa para uma grade compacta acima da ficha, com navegação por toque, setas e teclado.

Conteúdo reutilizado de `lib/exhibit.ts` e dos derivados oficiais em `public/exhibit/chalets`: Presidencial, Premium, Familiar e Padrão, com variantes acessíveis Premium e Padrão. A interface explica que as perspectivas das variantes acessíveis são compartilhadas e suas plantas são específicas. Nenhuma área, capacidade ou geometria nova foi criada. Sem JavaScript e no modo de leitura, todas as fichas aparecem em fluxo.

Os títulos da landing foram reduzidos aproximadamente 15%, preservando o corpo dos textos e os alvos dos controles. Capturas desktop/mobile em `output/playwright/forme-chales`. A alteração ainda não foi publicada e o pacote manual anterior não inclui esta revisão.

Validação: build de produção com TypeScript e ESLint aprovados. Na rodada inicial, 10 casos passaram e foram detectados um seletor ambíguo na nova asserção responsiva e a ocultação indevida das fichas sem JavaScript. O seletor foi restringido à imagem visível, e a seleção interativa passou a ser ativada apenas após a hidratação. A matriz de nove telas passou na repetição; a rodada final de movimento reduzido, leitura, ausência de JavaScript e navegação dos chalés aprovou os quatro casos desktop/mobile. Os originais permaneceram sem alterações. As capturas usam movimento reduzido e ocultam o link de salto apenas no registro visual.
