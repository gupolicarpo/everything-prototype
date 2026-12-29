---
name: prototipo-como-provar
description: Fase 3 (receita, explicação, testes, porta do como) do caminho prototipar-qualquer-coisa. Use só quando esse caminho já está em andamento e chegou a esta fase, nunca como primeira skill de um pedido.
---

Esta skill é uma fase de `prototipar-qualquer-coisa`. Se aquela ainda não foi aberta nesta conversa, abra-a antes: níveis, aprovações, imagens e evidências estão lá.

# Fase 3. Como fazer, e provar

## 7. Receita

Descreva o vencedor para que outra pessoa o construa sem adivinhar: **mecanismo, partes, material, medidas e folgas, fabricação, montagem, manutenção e custo**.

Traduza para o campo. Num app, as partes são telas e serviços, o material são dados e tecnologia, e fabricar é programar, publicar e manter. Diga que dados coleta, por quê, onde ficam e como se apagam. Num serviço, são pessoas, roteiro, lugar e turno.

Cada linha traz origem, etiqueta e dependências. **Quando uma parte mudar, repita os testes dela e das que dependem dela.** Tecnologia conhecida em uso novo conta como não provada.

- **Entrega:** receita e lista de incertezas. Com segurança pendente, é receita de estudo, não de fabricação.
- **Reprova se:** alguém teria que adivinhar; material e fabricação não combinam; o custo passou do teto sem aviso.

## 8. Explicação e prova

1. **Escreva os testes antes de rodar.** Cada um cita seu E ou D e diz o que aprova e reprova. Todo requisito tem um teste ou um plano do que falta. O teste não muda para o projeto passar; se estiver errado, registre o motivo e rode tudo de novo.
2. **Explique funcionando.** Movimento e números saem do mesmo modelo de cálculo. Mostre o momento difícil. **Se a solução é um objeto com peças, real ou de jogo, faça aqui a anatomia dela em 3D**, com as medidas da receita: girar, desmontar, cortar ao meio e acionar cada movimento, junto do que ela segura ou toca no uso. Cada peça mostra para que serve e como se prende. Em telas, inclua hierarquia e legibilidade suficientes. Peça ao olhar de fora que explique de volta **e use**.
3. **Confira o modelo.** Declare o que representa, supõe, simplifica e ignora. Confira unidades, medidas e condições iniciais. Rode um caso conhecido, varie os valores incertos e, quando necessário, use outro método. Diga quando deixa de ser confiável. Se faltar ferramenta, siga `../prototipar-qualquer-coisa/references/ferramentas.md`.
4. **Prove.** Rode o caso normal, uso errado, peça que falha, falta de energia ou conexão e primeiro uso. Depois tente provocar o proibido: comece pelos limites e combinações críticas. Com modelo executável, amplie por amostragem e grave parâmetros, semente e quantidade executada. Sem modelo, monte casos extremos.
5. **Teste as interfaces.** Onde campos ou partes se encontram, verifique o que é trocado, quem cede e o que falha.
6. **Compare com o melhor existente**, nas mesmas condições, quando possível.
7. **Teste o teste.** Plante um defeito e veja se ele é pego. Repita quando o teste mudar. Depois, peça ao olhar de fora que tente quebrar cada eliminatório com casos que você não preparou. O que ele achar vira teste, e a correção pede um avaliador novo.
8. **Diga o que não foi provado.** Escreva o que testar, com quem, com que ferramenta e qual resultado aprova.

Se falhar, mude **uma coisa por vez** e registre cada tentativa.

- **Entrega:** modelo interativo, resultados ligados aos requisitos, limites e plano do que falta.
- **Reprova se:** quem não tem contexto não entende; o objeto tem peças e falta a anatomia em 3D; peças se atravessam ou flutuam; só o caso normal foi testado; ninguém de fora tentou quebrar os eliminatórios; um ajuste fino salva um conceito frágil; a conclusão depende de condição ideal que o uso não garante.

> **Porta do como**
>
> Protótipos **exploratórios** e **experimentais** podem ser feitos em qualquer etapa, até integrados, se isso for necessário para responder a uma pergunta. Respeitam segurança, autorização e orçamento, e nunca são apresentados como solução provada.
>
> A porta controla o que pode ser apresentado como validado:
>
> - **Eliminatório passou:** avance dentro das condições verificadas.
> - **Falhou por detalhe:** volte à 7. **Falhou pela ideia:** volte à 5, sem remendar com mais peças.
> - **Eliminatório sem resposta ou não executado:** só protótipo digital de estudo ou experimento seguro, com a pendência visível nele e no relatório.
> - **Desejável não atendido ou sem resposta:** mostre a perda ou o risco; a pessoa decide na Aprovação 3.
>
> Eliminatório reprovado nunca atravessa. Aprovação humana não substitui prova de segurança. Com segurança pendente, nada é liberado para fabricação ou uso real.
