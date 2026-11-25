# Auditoria técnica

## Estado encontrado em 24/11/2026

A varredura recursiva, incluindo entradas ocultas, encontrou uma raiz plana com 26 arquivos JPEG, sem subdiretórios antes desta documentação. O volume lógico total é de 10.426.699 bytes (9,94 MiB). Há 25 conteúdos distintos por SHA-256. As imagens têm entre 1.254 e 1.600 px de largura e entre 612 e 1.254 px de altura. Todas foram decodificadas com Pillow. O [catálogo](ASSET_CATALOG.md) registra dimensões, tamanhos e equivalências por arquivo.

| Área | Resultado |
| --- | --- |
| Código e componentes | Ausentes. A pasta contém o acervo de imagens. |
| Dependências locais | Sem `package.json`, lockfile ou `node_modules`. |
| Configurações e scripts | Sem configuração de Next.js, TypeScript, Tailwind, scripts de build ou testes. |
| Controle de versão | Git disponível no ambiente. A pasta está fora de um repositório detectável. |
| Ambiente disponível | Node.js 22.22.1, npm 9.2.0, pnpm 12.18.0, Git 2.53.0, Python 3 com Pillow e Tesseract 5.5.0. Yarn e Bun ausentes no PATH. |
| Outros tipos de mídia | Sem vídeo, áudio, fonte, logotipo independente, desenho vetorial, PDF, CAD, BIM ou pacote de texturas. |

## Diagnóstico tridimensional

A inspeção não encontrou GLB, GLTF, FBX, OBJ, IFC, RVT, BLEND, SKP, DAE, USD/USDZ, STL, 3DM ou outros arquivos de modelo. As imagens são raster e não fornecem malhas, câmera original ou geometria mensurável.

Aprovada a direção, testar composição 2D com escala, recortes e deslocamento moderado. O parallax pode atuar em camadas extraídas da própria imagem quando a região atrás do recorte puder permanecer íntegra. Para preservar a arquitetura nas oclusões, prefira panorâmica sobre a imagem inteira ou transições entre vistas fornecidas. Usar A03 para uma leitura aérea parcial, com anotações apenas sobre elementos verificáveis. Mapas de profundidade estimados, se testados, servem exclusivamente à composição visual e exigem inspeção de deformações.

Se chegar um modelo oficial, avaliar unidades, orientação, geometria, materiais e peso. Para CAD/BIM, revisar o recorte de exportação aprovado antes de converter para GLB e comparar o resultado com as renderizações de referência. Medir o carregamento e manter uma imagem estática como alternativa ao canvas.

## Viabilidade da stack

| Tecnologia | Decisão proposta |
| --- | --- |
| Next.js, TypeScript e Tailwind CSS | Base de um projeto novo com App Router. Node.js local supera o mínimo publicado de 20.9. A compatibilidade foi avaliada documentalmente e o build fica para depois da aprovação. [Instalação do Next.js](https://nextjs.org/docs/app/getting-started/installation) |
| GSAP e ScrollTrigger | Adotar na primeira prova de conceito para progressão de imagens vinculada à rolagem. Registrar o plugin em componente cliente e liberar instâncias ao desmontar. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) |
| Lenis | Opcional após teste com rolagem nativa. Se adotado, sincronizar com ScrollTrigger e usar um único loop de atualização para Lenis. Validar âncoras, foco, toque e movimento reduzido. [Integração oficial do Lenis](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger) |
| Three.js, React Three Fiber e Drei | Postergar até existir modelo oficial ou uma cena 2.5D cuja qualidade justifique um canvas. Usar React 19 com Fiber 9 ou React 18 com Fiber 8. Conferir também as dependências pares da versão escolhida do Drei e do Three.js antes de fixar o conjunto. [Instalação do React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/installation) e [Drei](https://github.com/pmndrs/drei) |

O conteúdo e as imagens devem ficar disponíveis em HTML, com animações em componentes cliente. Os JPEGs panorâmicos exigem enquadramento responsivo e a largura de origem limita o detalhe em telas grandes. Priorizar somente a imagem de abertura, carregar capítulos posteriores sob demanda e medir variantes AVIF/WebP comparando texturas e sombras com os originais.

## Implementação da etapa 02

A rota `/` usa App Router, conteúdo HTML pré-renderizado, TypeScript e Tailwind 4. O módulo visual fornece a mídia e o texto de cada cena. A camada de movimento carrega GSAP e ScrollTrigger no cliente quando a preferência permite. A estrutura de mídia por cena permite adicionar um módulo 3D futuro em uma área isolada. A interação usa rolagem nativa, seções sticky e scrub reversível.

A página prioriza o WebP de A01 com preload por media query. As demais imagens são solicitadas via carregamento nativo sob demanda. Os arquivos de fonte vêm dos pacotes Fontsource, sem consultas a provedores externos durante a visita. A alternativa estática apresenta os dois renders do pórtico e mantém navegação por âncoras. O diálogo usa foco e Escape nativos, com devolução do foco ao menu ou à seção escolhida.

### Execução local no Ubuntu

O comando de instalação recupera as versões do lockfile. O build gera os artefatos locais de produção, e o último comando inicia o servidor apenas na máquina local.

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start --hostname 127.0.0.1
```

### Validação reproduzível

O Playwright executa o build existente em um servidor temporário na porta 3001. Instale o Chromium do Playwright uma vez se o ambiente ainda não o tiver.

```bash
pnpm lint
pnpm typecheck
pnpm exec playwright install chromium
DEVON_SCREENSHOTS="$PWD/docs/screenshots" pnpm test:e2e
```

A verificação automatizada usa Chromium em 1440 × 900 e emulação mobile de 390 × 844. A revisão incluiu o navegador integrado no desktop. A avaliação em aparelhos físicos e a comparação de desempenho sob rede móvel ficam para a próxima etapa.

### Resultado da validação

| Verificação | Resultado |
| --- | --- |
| Build de produção, TypeScript e ESLint | Aprovados. A rota principal é pré-renderizada. |
| Playwright Chromium | 10 testes aprovados em desktop e mobile. Cobertura de rolagem reversível, âncoras, link direto, menu por teclado, movimento reduzido e conteúdo sem JavaScript. |
| Preload | Uma única solicitação de A01 por viewport em Chromium. Transferência de aproximadamente 248 KiB no desktop e 97 KiB no celular. |
| Layout | Inspeção sem excesso horizontal em 1440, 390 e 320 px. CLS observado na abertura entre 0,002 e 0,011 em três carregamentos locais, sem limitação de rede. |
| Integridade | Os 26 JPEGs de origem coincidem com os hashes da etapa 01. |

A inspeção corrigiu o deslocamento de links diretos ao ativar as alturas das cenas e equilibrou a quebra da assinatura em telas estreitas. As medições locais são amostras de laboratório.

### Arquivos adicionados

| Área | Arquivos |
| --- | --- |
| Entrada e design system | `app/layout.tsx`, `app/page.tsx`, `app/globals.css` |
| Navegação e créditos | `components/site-navigation.tsx`, `components/academic-credits.tsx` |
| Apresentação e movimento | `components/cinema/cinema.tsx`, `cinema-motion.tsx` e `render-picture.tsx` em `components/cinema/`, catálogo de cena em `lib/narrative.ts` |
| Assets e preparo | Dez WebPs em `public/renders/` e `scripts/prepare-renders.py` |
| Projeto e ferramentas | `.gitignore`, `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs` |
| Validação | `playwright.config.ts`, `tests/cinema.spec.ts` e 12 capturas em `docs/screenshots/` |

## Etapa 03

A apresentação e a monografia foram lidas com Poppler e PyMuPDF. A preparação extrai objetos incorporados com as dimensões disponíveis, aplica a orientação de exibição e preserva a transparência quando presente. Os diagramas combinados foram isolados por região no PDF, incluindo as legendas. A marca foi extraída como contornos vetoriais, com 618 × 190 unidades no viewBox. Os capítulos e as transições continuam com a mesma base, sem novas dependências de aplicação.

A rotina [extract-official-assets.py](../scripts/extract-official-assets.py) pode ser executada em ambiente Python com PyMuPDF e Pillow. Aponte para os dois PDFs oficiais. Ela grava recursos derivados e o manifesto no projeto sem modificar os PDFs.

```bash
python3 scripts/extract-official-assets.py \
  '../Eco Resort en Capadócia Nordestina (1).pdf' \
  '../TCC FINAL - OFICIAL JAMILLE.pdf'
```

Build, TypeScript, lint e 10 testes Playwright passaram. O teste da abertura verifica o SVG no H1 e no cabeçalho, além da imagem A01 com a variante correta por viewport. Foram produzidas 12 capturas adicionais em `docs/screenshots/etapa-03/`, em desktop 1440 × 900 e mobile emulado 390 × 844.

## Etapa 04

A expansão adiciona Three.js 0.187 e React Three Fiber 9.8 para as duas cenas procedurais. O build preserva a rota estática, a rolagem nativa e as transições GSAP. A validação inclui Chromium em desktop e mobile, cenários sem WebGL e medições locais. Veja o [relatório de desempenho](PERFORMANCE_REPORT.md).

## Etapa 05

A etapa 05 mantém o build estático e as dependências existentes. Os SVGs web de setorização e fluxos usam WebP nos rasters incorporados, com os vetores intactos. O zoom da prancha preserva foco e navegação por teclado. Veja [otimização WebGL](WEBGL_OPTIMIZATION.md).

## Etapa 06

O visualizador opcional usa GLTFLoader, MeshoptDecoder e OrbitControls e Html do Drei. A página estática só o oferece quando todos os modelos do manifesto aprovado existem. O gate sem geometria foi testado na página pública. Consulte [checklist](3D_INTEGRATION_CHECKLIST.md).
