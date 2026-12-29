---
name: prototipo-fazer
description: Fase 4 (interface, aparência, construção, uso) do caminho prototipar-qualquer-coisa. Use só quando esse caminho já está em andamento e chegou a esta fase, nunca como primeira skill de um pedido.
---

Esta skill é uma fase de `prototipar-qualquer-coisa`. Se aquela ainda não foi aberta nesta conversa, abra-a antes: níveis, aprovações, imagens e evidências estão lá.

# Fase 4. Fazer

## Interface

**Só quando a pessoa usa o produto por uma tela.** Funcionar não é ser encontrado: são duas provas diferentes. Esta etapa faz a segunda, antes da aparência.

1. **Mapa.** Liste todas as funções prometidas. Cada uma ganha um lugar à vista e o nome que a pessoa usaria, igual do começo ao fim, em grupos pequenos. O que ficar recolhido precisa de um motivo e de um caminho visível. O produto não mexe no que é da pessoa sem ela mandar.
2. **Hábito.** Abra e use os melhores concorrentes; olhar a página inicial não basta. O que todos fazem igual é hábito: só fuja dele com um motivo escrito.
3. **Desenho clicável**, separado do produto, em computador e celular, com vazio, espera, erro e saída de cada tela.
4. **Teste de achar.** Escreva uma tarefa por função, sem usar as palavras dos botões. O olhar de fora, sem saber o que você mudou nem qual era a queixa, diz onde tocaria primeiro. Em redesenho, faça o mesmo teste na tela atual, antes de mexer. Função que ele não achou volta ao mapa.
5. **Crítica.** Outro avaliador usa o desenho, compara com os concorrentes e diz o que manter, o que corrigir e onde a pessoa perderia a confiança. Corrija e chame um avaliador novo.

**Abra a skill da linha antes de fazer o passo**, sem instalar, pelas regras de `../prototipar-qualquer-coisa/references/ferramentas.md`. Anote o que ela mudou no desenho. Se não abrir, marque como não vista e siga; não trabalhe de memória dizendo que a usou.

| Passo | Skill | Use |
|---|---|---|
| Mapa | [apple-design](https://github.com/emilkowalski/skills/tree/main/skills/apple-design) e [laws-of-ux](https://github.com/nexu-io/open-design/blob/main/craft/laws-of-ux.md) | nomes diretos, saída clara, tamanho dos grupos |
| Hábito | [ui-research](https://github.com/emilkowalski/skills/tree/main/skills/ui-research) | roteiro da comparação |
| Desenho | [prototype](https://github.com/emilkowalski/skills/tree/main/skills/prototype), [state-coverage](https://github.com/nexu-io/open-design/blob/main/craft/state-coverage.md) e [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | desenho que funciona, estados da tela, regras de navegação; da última, não use o gerador de estilo |
| Crítica | [critique](https://github.com/nexu-io/open-design/blob/main/design-templates/critique/SKILL.md) | roteiro das cinco notas |
| Etapa 9 | [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | tirar a forma do assunto do produto |

- **Entrega:** mapa, desenho clicável, resultado do teste de achar e crítica. No Leve, bastam o mapa, o desenho e um avaliador para o teste e a crítica.
- **Reprova se:** uma função não tem lugar à vista nem motivo; o avaliador não achou uma função e ela não voltou ao mapa; uma skill foi citada sem ser aberta; o desenho mudou o que foi provado sem refazer a 7 e a 8.

## 9. Aparência

Se a estética decide a compra ou o uso, faça **três amostras pequenas e bem diferentes**. Refine a recomendada e leve todas à Aprovação 3. Se a pessoa escolher outra, refine-a antes de construir. Nos outros casos, vá direto ao refino.

Refine nesta ordem: silhueta e postura; proporção e volumes; junções, material, cor e detalhe. Use uma família coerente de formas e poucos materiais, cada um com motivo. Em telas, defina papéis de cor, poucos tamanhos de texto, movimento e a fala do produto quando algo dá errado.

Quando couber, destaque um **elemento-assinatura**, onde a função vira o gesto bonito. **Novo no uso, familiar o bastante para ser aceito**, e honesto: não pareça mais seguro ou capaz do que é.

**Julgue antes de pedir aprovação**, com quatro testes:

- **Silhueta:** reconhece-se sem detalhes?
- **Remoção:** continua bom sem cor, textura e ornamento?
- **Coerência:** tudo parece do mesmo produto?
- **Origem:** serviria igual para outro produto? Se sim, refaça o que é genérico.

Siga a volta das Imagens. Em 3D, meça antes de confiar no que vê. Se a imagem-alvo e o que foi provado não combinarem, corrija a imagem antes de continuar o modelo. Peça ao gerador uma ideia por imagem; várias juntas saem iguais. Erro que o gerador de imagem repete duas vezes se corrige à mão. Antes de modelar, a imagem escolhida vira folha de medidas: as vistas necessárias, proporções e cada parte móvel nas posições extremas.

Mostre isolado e em uso ao olhar de fora: ele aplica os quatro testes e compara pares sem rótulo, trocando a posição, contra o melhor existente e a versão anterior. Corrija o que reprovar antes da Aprovação 3.

- **Entrega:** direção visual, isolada e em uso.
- **Reprova se:** perde para a maioria das referências quando a estética é decisiva; não se entende a função; parece colagem, outra marca ou serviria a qualquer produto; mudou o que foi provado. Se a forma exigir mudar a função, refaça a 7 e a 8.

> **Aprovação 3: construir.** Mostre as provas, o visual (em produto de tela, no desenho clicável) e, em destaque, **o maior risco aberto**. Diga se será um protótipo validado nas condições testadas ou apenas de estudo. Espere.

## 10. Construção

Construa a versão integrada, começando pela parte mais incerta e seguindo a receita. Use conteúdo real quando houver autorização. Sem botão de mentira: o que for simulado, diga. Em 3D, repita as medições. **Diga à pessoa toda diferença entre o que ela aprovou e o que foi construído.**

**Em objeto com peças, físico ou de jogo, a versão integrada é o 3D completo e funcional:** a anatomia da etapa 8, já com a aparência aprovada, em uso real. Imagem, desenho plano ou arquivo de corte não o substituem.

- **Entrega:** protótipo aberto e utilizável no aparelho e no contexto previstos, com pendências visíveis.
- **Reprova se:** é objeto com peças e falta o 3D completo; o 3D não foi comparado com a imagem aprovada; só o caminho feliz funciona; difere da receita sem registro; um protótipo de estudo parece solução liberada.

## 11. Uso

Teste com o olhar de fora, desde a primeira vez, cumprindo as tarefas e situações da etapa 3. Siga **cada botão e comando até o fim**: o resultado cumpre o que o rótulo promete? Um "Salvar" que não guarda nada é falha grave. Abra e confira também o que sai do produto, como o arquivo ou a mensagem, não só a tela. Se houve etapa de Interface, repita o teste de achar no produto pronto, com avaliador novo.

Compare com os requisitos escritos na etapa 3, não com novos. Repita o procedimento usado no melhor existente ou no estado inicial e mostre os resultados lado a lado.

Corrija e repita. A correção não pode piorar o desenho nem o que já passava. Pare quando uma rodada não trouxer falha grave nem eliminatório. Se a terceira ainda trouxer, mostre à pessoa: continuar, reduzir o escopo ou voltar à etapa que causou a falha.

**Sem pedido da pessoa, não mande cortar, comprar nem procurar oficina.** O que só a peça real prova fica no plano do que falta. A próxima pergunta à pessoa é se o 3D completo está como ela quer.

- **Entrega:** protótipo revisado e relatório curto. Comece pela decisão que a pessoa precisa tomar e pelo maior risco. Depois: o que melhorou, o que passou e falhou, a origem das evidências, o custo e o plano do que falta.
- **Reprova se:** um requisito ficou sem resultado; agente foi contado como pessoa; uma pendência foi escondida; o próximo passo é fabricar sem a pessoa ter pedido.

Não chame de pronto o que não passou. Uma falha declarada vale mais do que uma nota alta que você mesmo deu.
