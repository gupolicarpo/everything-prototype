# Everything Prototype

Uma skill para o Claude que leva uma ideia ou um problema até um protótipo digital testado. Serve para apps, objetos, mecanismos, personagens e jogos, ambientes, marcas e serviços.

**Situação:** experimental e privada. A divisão em fases e as travas ainda não foram testadas em um projeto do começo ao fim.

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

## Como usar

Na [página de plugins do Claude](https://claude.ai/customize/plugins), escolha **Add > Add marketplace** e informe `gupolicarpo/everything-prototype`. Depois, descreva o que quer prototipar.

No Claude Code: `/plugin install everything-prototype --marketplace gupolicarpo/everything-prototype`.

Não use junto com a skill avulsa `prototipar-qualquer-coisa`: as duas têm o mesmo nome e disputariam o mesmo pedido.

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

As travas rodam no computador e não enviam nada. Para conferir as aprovações, guardam na pasta de dados do plugin as mensagens da pessoa e os endereços abertos em cada conversa; arquivos parados há mais de 7 dias são apagados quando outra conversa começa. Em cada projeto, gravam `processo/.travas.json`. Os especialistas são links para projetos de outras pessoas, na versão que foi lida, e nada deles foi copiado para cá.

## Ainda não existe

- Teste de obediência às etapas.
- Licença: será definida antes de abrir ao público.
