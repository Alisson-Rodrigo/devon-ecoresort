# Sistema de transições

A reconstrução da landing page usa `HomeMotion`, em `components/home/motion.tsx`. GSAP e ScrollTrigger entram por importação dinâmica. A rolagem nativa é a única fonte de progresso; não há pinning, espaçadores, scroll hijacking nem alterações nas alturas do documento. Cada timeline tem um identificador `devon-home:…` e limites definidos pelo próprio quadro. A navegação e a galeria funcionam independentemente das timelines.

| Quadro | Estado inicial | Intermediário | Estado final |
| --- | --- | --- | --- |
| Chegada | Render A01 no enquadramento integral | Aproximação suave e deslocamento vertical enquanto a imagem sai | Imagem deixa a viewport dentro de seu container |
| Essência | Fotografia da Cidade Encantada ligeiramente aproximada | Recuo e mudança vertical do enquadramento | Fotografia estabilizada, seguida da arquitetura em fluxo |
| Arquitetura | A03 em recorte com margens | Recorte e escala interna se abrem juntos | Vista aérea ocupa a largura do quadro |
| Experiência | Fotografias parcialmente recortadas pela direita | Revelação lateral sincronizada com a entrada da galeria | Quadros inteiros, disponíveis por scroll horizontal nativo, teclado e botões |
| Matéria | A02 com recorte lateral e aproximação | Recorte e enquadramento avançam em sentidos complementares | Estrutura integral; o detalhe A15 acompanha em movimento vertical separado |
| Dia e noite | A06 visível | A07 ocupa progressivamente o mesmo quadro | A07 integral, seguido por A05 no fluxo natural |

As sete timelines são reversíveis e não escondem conteúdo textual. Todas as sobreposições fotográficas ficam limitadas a containers com `overflow: clip`. A transição dia/noite é editorial: os renders oficiais não são uma simulação de iluminação ou uma reconstrução geométrica.

O `matchMedia` recria os contextos ao mudar o breakpoint ou a preferência de movimento. Cleanup remove listeners e timelines. Fontes e imagens concluídas agendam refresh em um único frame. O modo de leitura e movimento reduzido não ativam o motion; dia e noite aparecem em sequência. Sem JavaScript, o HTML continua completo e a galeria mantém a rolagem nativa.

Os testes em `tests/devon-film.spec.ts` amostram quatro passagens em 0%, 25%, 50%, 75% e 100%, retornam a 50% e 0% e conferem que a altura não muda. `tests/home-layout.spec.ts` verifica a ausência de duplicação de triggers após redimensionamento, títulos, limites das seções, imagens indisponíveis e mudança de preferência.

As cenas acadêmicas de `/projeto` preservam seu sistema próprio. A raiz não monta esses componentes nem suas experiências WebGL.
