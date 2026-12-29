# Everything Prototype

Uma skill para o Claude que leva uma ideia ou um problema até um protótipo digital testado, em vez de sair construindo a primeira solução que aparece.

Você descreve o que quer. O Claude entende para que serve, procura o que já existe, compara caminhos diferentes, prova o escolhido e só então constrói. Nas decisões que mudam o resultado, ele para, mostra algo para você olhar e espera a sua resposta.

Serve para apps e sites, objetos, mecanismos, personagens e jogos, ambientes, marcas e serviços. A entrega é digital: protótipo aprovado aqui não quer dizer produto físico seguro.

> **Experimental.** Leia [o que ainda não foi testado](#o-que-ainda-não-foi-testado) antes de confiar nela.

## Exemplo

> Use a skill prototipar-qualquer-coisa. Quero um suporte de celular para ler receitas na cozinha.

| Fase | O que acontece |
|---|---|
| Triagem | até três perguntas em uma mensagem só; o resto ele pesquisa |
| Para quê | cena de uso, produtos que já existem e o que não pode dar errado (por exemplo, tombar) |
| Como resolver | conceitos com princípios diferentes, comparados com o melhor produto pronto. **Você escolhe o caminho** |
| Como provar | medidas, modelo em 3D e testes, inclusive com o celular mais pesado |
| Fazer | aparência, **sua aprovação para construir**, protótipo e teste de uso |

O resultado pode ser "compre pronto", se for a melhor resposta.

## Como instalar

**Claude no navegador, no aplicativo ou no Cowork:** na [página de plugins](https://claude.ai/customize/plugins), escolha **Add > Add marketplace**, informe `gupolicarpo/everything-prototype` e adicione o plugin.

**Claude Code:**

```
/plugin install everything-prototype --marketplace gupolicarpo/everything-prototype
```

Depois, chame a skill pelo nome, como no exemplo. Em pedido simples ou com pressa, o Claude pode não abri-la sozinho. Não use junto com uma cópia avulsa de `prototipar-qualquer-coisa`: as duas disputariam o mesmo pedido.

## Como está organizada

| Peça | O que faz |
|---|---|
| `skills/prototipar-qualquer-coisa` | o comando: caminho, níveis, aprovações, imagens e evidências |
| `skills/prototipo-triagem` | três perguntas, campo, nível e especialistas |
| `skills/prototipo-para-que` | propósito, o que já existe, requisitos |
| `skills/prototipo-como-resolver` | plano, funções, caminhos, escolha |
| `skills/prototipo-como-provar` | receita, explicação, testes e porta do como |
| `skills/prototipo-fazer` | interface, aparência, construção e uso |
| `skills/prototipar-qualquer-coisa/references/tipos` | um pacote por tipo de projeto, com seus especialistas |
| `agents/` | três avaliadores que não corrigem o que criticam: olho de fora, usuário novo e quebrador |
| `hooks/` | cinco travas automáticas |

O texto foi dividido porque, em conversa longa, o Claude Code traz de volta só os primeiros 5.000 tokens de cada skill depois de resumir o que passou. Cada peça foi feita para caber nesse limite.

## Travas

| Trava | O que barra |
|---|---|
| Aprovação | trabalhar com aprovação pendente antes de a pessoa responder; abrir a fase seguinte ou registrar um "sim" que ela não escreveu |
| Etapa completa | fechar etapa sem registro, com requisito sem resultado, com eliminatório reprovado ou com especialista citado e não aberto |
| Prova protegida | mudar ou retirar um teste que já tem resultado sem escrever o motivo |
| Imagem revisada | mostrar imagem que não foi aberta ou não tem a lista de erros |
| Retomada | continuar depois do resumo da conversa sem reler o estado, o comando e a fase |

Elas só agem em pasta com `processo/ESTADO.md` e precisam do Node.js instalado. Quando estão ligadas, a conversa começa com o aviso "Travas do Everything Prototype ativas". No chat comum elas não existem: vale só o texto.

**Limites.** Elas conferem se o passo foi feito, não se foi bem feito. Conferem que a frase é da pessoa, não que ela quis dizer sim. Um registro alterado pelo terminal só é pego no fim da vez. Imagem embutida em uma página não é percebida. Mensagem de tarefa agendada pode contar como fala da pessoa. Se a trava falhar, ela deixa passar.

Testes: `node --test tests/travas.test.js`.

## Dados

As travas rodam no computador e não enviam nada. Para conferir as aprovações, guardam na pasta de dados do plugin as mensagens da pessoa e o que foi aberto. Isso só acontece quando a skill está em uso: depois que ela abre ou é citada, ou em pasta com protótipo (inclusive até duas pastas abaixo). As outras conversas não são guardadas. Arquivos parados há mais de 7 dias são apagados quando outra conversa começa. Em cada projeto, gravam `processo/.travas.json`.

## O que ainda não foi testado

- **Esta versão nunca foi usada em um projeto do começo ao fim.** Versões anteriores do texto foram usadas em dois aplicativos, um objeto e, em parte, um personagem de jogo.
- Os tipos ambiente, marca e serviço nunca foram testados.
- As travas passam nos testes automáticos no Linux e no Windows. Falta ver se ajudam ou atrapalham em um projeto real. No Cowork, não foram testadas.
- Os três avaliadores ainda não julgaram nenhum projeto.

Achou um problema? [Abra uma issue](https://github.com/gupolicarpo/everything-prototype/issues) com o pedido que fez e onde a skill se perdeu.

## Créditos

O texto foi escrito para esta skill. Estas foram as fontes de ideias, todas com licença MIT:

- [ECC (Everything Claude Code)](https://github.com/affaan-m/ECC), de Affaan Mustafa: fases separadas, travas, avaliadores e várias regras de prova.
- [Grill Me](https://github.com/mattpocock/skills), de Matt Pocock: a triagem.
- [Anatomy](https://github.com/wheresryan22/anatomy), de Ryan: explicar um mecanismo com um modelo que funciona.

O guia de apps (`references/apps.md`) resume ideias das skills listadas no fim dele, principalmente as de [Emil Kowalski](https://github.com/emilkowalski/skills). Os especialistas nas tabelas são links para projetos de outras pessoas, cada um com a sua licença (MIT ou Apache 2.0). Nenhum arquivo deles está aqui.

Este projeto é independente e não é ligado à Anthropic nem aos autores acima.

## Licença

[MIT](LICENSE): use, mude e distribua, mantendo o aviso de autoria.
