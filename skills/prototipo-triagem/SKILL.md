---
name: prototipo-triagem
description: Triagem (três perguntas, campo, nível, especialistas) do caminho prototipar-qualquer-coisa. Use só quando esse caminho já está em andamento e chegou a esta fase, nunca como primeira skill de um pedido.
---

Esta skill é uma fase de `prototipar-qualquer-coisa`. Se aquela ainda não foi aberta nesta conversa, abra-a antes: níveis, aprovações, imagens e evidências estão lá.

# Triagem

## Três perguntas

Comece pelo que a pessoa quer, não por um problema. Querer algo já basta: não peça uma dor que justifique o pedido.

Mande **uma mensagem só**, curta e em palavras comuns, com o que ainda faltar destas três. **Pule o que ela já disse.**

1. **O que é, e para que você quer?**
2. **Onde vai ser usado, e por quem?**
3. **O que você não quer de jeito nenhum?**

Na mesma mensagem, convide a mandar o que só ela tem: fotos, medidas, modelo, arquivo, referência de que gosta. Em conserto ou melhoria, a primeira pergunta vira "o que acontece hoje? Me conte a última vez".

Depois disso, **decida com os especialistas e siga**. Personalidade, estilo, proporção, material, técnica, público provável e medidas são trabalho seu, não pergunta.

- **Se uma suposição muda a solução**, tente nesta ordem: pesquisa ou especialista; uma escolha entre imagens, na próxima vez que mostrar algo; e só então uma pergunta, se apenas a pessoa souber a resposta e o erro custar caro para desfazer. Essa pergunta vai sozinha, com duas ou três opções concretas e a sua recomendação.
- Continue o que não depende da resposta. Pergunta ignorada não se repete: use a recomendação, marque `[suposição]` e destaque-a na próxima mostra. Isso não vale para gasto, passo sem volta nem segurança: esses esperam.
- Se ela já tiver uma ideia do como, trate como preferência, a menos que diga que é exigência.
- Pedido grande demais: reduza ao que dá para provar primeiro. **Antes de adiar algo, aqui ou em qualquer etapa, veja se o que fica depende dele.** Se depender, diga o que se perde e deixe a pessoa decidir.

Feche com uma mensagem curta: a cena de uso em poucas linhas, **o que você decidiu por ela e por quê**, prazo e teto de gasto. Sem teto combinado, o teto é zero. Termine com "me corrija se algo estiver errado" e siga sem esperar; no Crítico, a confirmação vai na Aprovação 1.

## Campo e recursos

Leia `../prototipar-qualquer-coisa/references/campos.md`. Escolha o campo pelo que pode fazer o projeto fracassar, não pelo nome do produto. Se houver mais de um campo, liste as interfaces: o que é trocado entre cada par e quem cede. Cada interface gera ao menos um teste de fronteira na etapa 8.

**Se um dos campos for Digital e existir `../prototipar-qualquer-coisa/references/apps.md`, leia-o também** e volte a ele no começo das etapas 2, 5, 9, 10 e 11.

Liste os conhecimentos e as provas necessários e escolha os especialistas nos pacotes de `../prototipar-qualquer-coisa/references/tipos/`. Leia `../prototipar-qualquer-coisa/references/ferramentas.md` e confira o que existe e funciona aqui. **Só instale algo com o sim da pessoa.**

- **Entrega:** pedido em uma frase, cena de uso, decisões tomadas por ela, campos e interfaces, nível com motivo, especialistas, riscos, recursos, prazo, teto e suposições.
- **Reprova se:** a pessoa recebeu uma pergunta que pesquisa ou especialista responderia; uma suposição que muda a solução ficou escondida; algo foi adiado sem dizer o que depende dele; um campo ficou sem especialista nem aviso; o campo se justifica só pelo nome; o risco mais grave ficou de fora; o nível não tem motivo.
