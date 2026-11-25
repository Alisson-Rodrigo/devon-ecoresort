# Direção responsiva

| Contexto | Composição e interação |
| --- | --- |
| Desktop | Geologia em toda a largura, com volume central e texto distribuído nas laterais. O atlas reserva coluna para o índice e uma área ampliada para a prancha. Materiais e aplicações ficam lado a lado. |
| Mobile vertical | Cabeçalho compacto com progresso no topo. Introdução geológica acima do objeto, explicação e comandos abaixo. Prancha, setores e referências formam uma sequência vertical. Aplicações de materiais seguem as amostras. |
| Paisagem e alturas abaixo de 700 px | A geologia se torna uma seção em fluxo com controles manuais. O usuário pode rolar para acessar as legendas e a barra de comandos. |
| Movimento reduzido | A narrativa mantém as imagens e o texto. O WebGL responde diretamente aos comandos quando disponível. Animações de rolagem e traçados são desativados. |
| Sem WebGL | Estratos e amostra têm alternativas gráficas. Textos, pranchas e referências oficiais permanecem acessíveis. |
| Apresentação | Os 15 capítulos continuam disponíveis. O modo sem cabeçalho remove o deslocamento superior. A sala geológica fica em fluxo e aceita interação direta. |

O cabeçalho usa a altura reservada em `scroll-padding-top`, com adaptação à área segura superior. A largura da página e a altura disponível determinam enquadramento e pinagem. Em pranchas, o zoom amplia o documento inteiro e oferece uma área rolável por teclado e toque.
