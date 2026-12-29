# Everything Prototype

Uma skill para o Claude que leva uma ideia ou um problema até um protótipo digital testado. Serve para apps, objetos, mecanismos, personagens e jogos, ambientes, marcas e serviços.

**Situação:** experimental e privada. A divisão em fases ainda não foi testada em um projeto do começo ao fim.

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

O texto foi dividido porque, em conversa longa, o Claude Code traz de volta só os primeiros 5.000 tokens de cada skill depois de resumir o que passou. Cada peça foi feita para caber nesse limite.

## Como usar

Na [página de plugins do Claude](https://claude.ai/customize/plugins), escolha **Add > Add marketplace** e informe `gupolicarpo/everything-prototype`. Depois, descreva o que quer prototipar.

No Claude Code: `/plugin install everything-prototype --marketplace gupolicarpo/everything-prototype`.

Não use junto com a skill avulsa `prototipar-qualquer-coisa`: as duas têm o mesmo nome e disputariam o mesmo pedido.

## Dados

A skill só tem texto: não roda programas nem envia dados por conta própria. Os especialistas são links para projetos de outras pessoas, na versão que foi lida, e nada deles foi copiado para cá.

## Ainda não existe

- Travas automáticas e avaliadores fixos.
- Teste de obediência às etapas.
- Licença: será definida antes de abrir ao público.
