# Otimização WebGL

A experiência carrega o módulo WebGL quando a cena entra na área observada e libera geometrias, texturas e o canvas ao sair. As cenas estão separadas ao longo da página. A detecção do suporte é compartilhada. A alternativa estática preserva o texto em HTML.

| Configuração | Qualidade alta | Móvel ou CPU de até quatro núcleos lógicos |
| --- | --- | --- |
| Segmentos por anel geológico | 76 | 48 |
| Mapas procedurais por material | 256 × 256 | 128 × 128 |
| DPR máximo | 1,55 | 1,12 |
| Sombra de luz direcional | 512 × 512 | Desativada |
| Sombra de contato | Mancha suave e sombra projetada | Mancha suave |
| Antialias do contexto | Ativo | Desativado |

O renderizador trabalha sob demanda. A rolagem, o ponteiro e os controles acionam a cena. A interpolação cessa quando chega ao alvo. Sob carga sustentada de quadros, o DPR cai para 1. Não há pós-processamento de tela cheia. O carvão do fundo e a sombra procedural de contato integram os quadros sem custo de um segundo passe móvel.

Cada estrato tem uma malha indexada e um material. A cena de materiais usa geometria arredondada, relevo e rugosidade por amostra. A transparência do vidro é ilustrativa. As luzes e a sombra de alta qualidade acrescentam passes. Os contadores da revisão medem chamadas de desenho acumuladas e desenho em repouso, não FPS contínuo.

O [script de revisão](../scripts/review-stage05.mjs) executa gravações e mede a abertura em três condições. Os números comparáveis estão no [relatório de desempenho](PERFORMANCE_REPORT.md).

A malha geológica soma 16.996 triângulos em alta e 10.724 em baixa. Os dois mapas RGBA por estrato equivalem a cerca de 3,5 MiB em alta e 0,88 MiB em baixa antes dos mipmaps. Esses valores são estimativas derivadas das dimensões e não incluem memória do framebuffer, sombras, driver ou cache do navegador.

Como otimização do atlas, a versão web do SVG de fluxos passou de 1.604.573 para 333.416 bytes. A setorização passou de 1.607.439 para 353.920 bytes. O ganho de aproximadamente 79% veio da compressão dos rasters incorporados. Os traçados vetoriais, o posicionamento e a versão de referência do acervo foram preservados.

## Etapa 06

A etapa 06 antecipa o módulo da geologia em período ocioso a 900 px da viewport, ou por intenção de navegação. A antecipação por proximidade respeita economia de dados e redes 2G. O carregamento direto continua disponível. Veja [medições](PERFORMANCE_REPORT.md).
