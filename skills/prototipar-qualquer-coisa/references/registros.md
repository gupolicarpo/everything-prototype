# Registros

Registre o necessário para decidir, conferir e retomar.

- **Leve:** `processo/ESTADO.md` e `processo/registro.md`.
- **Padrão:** `processo/ESTADO.md` e um arquivo por fase, de `0-triagem.md` a `4-fazer.md`.
- **Crítico:** `processo/ESTADO.md` e um arquivo por etapa, de `00-triagem.md` a `11-uso.md`. O plano do como fica no da etapa 4.
- Nova tentativa recebe `-v2`, `-v3`; a anterior permanece.

## ESTADO.md

```md
Etapa e situação:
Nível e motivo:
Versão aprovada:
Aprovações pendentes:
Decisões que valem:
Testes pendentes:
Maior risco:
Prazo e custo, previsto e usado:
Próximo passo:
Arquivos atuais:
```

## Etapa

```md
Decisão e motivo:
Descartes:
Evidências e etiquetas:
Reprova se: item | ok, falhou, pendente ou não se aplica | motivo
```

## Requisito, teste e resultado

| ID | Requisito | Teste e critério | Resultado | Origem | Arquivo ou plano |
|---|---|---|---|---|---|
| E1 | não tombar | carga no pior ponto; sem perda de apoio | não executado | — | roteiro do ensaio |

Registre também versão testada, condições, parâmetros, semente e quantidade executada, quando existirem. Para avaliadores, guarde o pedido exato e as respostas.

## Roteiro para pessoas

Quem testa, quantas pessoas, aparelho ou local, tarefa, o que observar, perguntas, resultado que aprova, resultado que reprova e cuidados. Situação inicial: **não executado**.

## Comparação ponderada, opcional

Use só quando ajudar uma decisão complexa. Defina os pesos com a pessoa antes das notas. Eliminatório não se compensa, desconhecido não recebe nota inventada e toda nota tem evidência. Varie os pesos: se o vencedor mudar facilmente, a decisão é frágil.

## Exemplo curto, ilustrativo

**Pedido:** suporte de celular para seguir receitas na cozinha.

- **Triagem:** Leve; campo industrial. A pessoa precisa ler com as mãos sujas.
- **E1:** não tombar ao toque no canto superior, dentro da força definida como `[meta]`.
- **D1:** guardar em gaveta.
- **Caminhos:** cunha única, suporte dobrável, prender no armário ou comprar pronto.
- **Escolha:** cunha, se vencer a opção pronta em limpeza e simplicidade.
- **Prova:** cálculo de equilíbrio com os celulares mais leve e mais pesado, toque no pior ponto e inclinação variada.
- **Porta:** estabilidade pode passar como `[calculada]` nas condições declaradas; atrito na bancada molhada fica "não deu para saber" até o ensaio.
- **Consequência:** se a bancada molhada fizer parte de E1, o resultado é só um protótipo de estudo.
- **Relatório:** começa por esse risco e pelo ensaio que falta.
