// Cada trava: a tentativa de pular o passo é barrada e o caso normal passa.
// Rodar: node --test tests/travas.test.js
const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const TRAVAS = path.join(__dirname, '..', 'hooks', 'travas.js');

function novo(nivel = 'Padrão') {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'proto-'));
  const dados = fs.mkdtempSync(path.join(os.tmpdir(), 'dados-'));
  const p = (f) => path.join(raiz, 'processo', f);
  const chamar = (evento, extra = {}) => {
    const r = spawnSync('node', [TRAVAS], {
      input: JSON.stringify({ session_id: 's1', cwd: raiz, hook_event_name: evento, ...extra }),
      env: { ...process.env, CLAUDE_PLUGIN_DATA: dados }, encoding: 'utf8',
    });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout ? JSON.parse(r.stdout) : null;
  };
  const antes = (ferramenta, dadosF) => chamar('PreToolUse', { tool_name: ferramenta, tool_input: dadosF })?.hookSpecificOutput.permissionDecisionReason || null;
  const depois = (ferramenta, dadosF, resposta) => chamar('PostToolUse', { tool_name: ferramenta, tool_input: dadosF, tool_response: resposta });
  const c = {
    raiz, dados, p, chamar, antes, depois,
    diz: (prompt) => chamar('UserPromptSubmit', { prompt }),
    parar: (extra) => chamar('Stop', { stop_hook_active: false, last_assistant_message: '', ...extra })?.reason || null,
    ler: (f) => depois('Read', { file_path: f }),
    // grava como o Claude grava: pergunta à trava, escreve, avisa a trava
    gravar: (f, content) => {
      const nao = antes('Write', { file_path: p(f), content });
      if (nao) return nao;
      fs.mkdirSync(path.dirname(p(f)), { recursive: true });
      fs.writeFileSync(p(f), content);
      depois('Write', { file_path: p(f), content });
      return null;
    },
    // grava pelo terminal, sem passar pela trava de escrita
    porFora: (f, content) => { fs.writeFileSync(p(f), content); depois('Bash', { command: `python3 grava.py ${f}` }); },
    estado: (linhas) => c.gravar('ESTADO.md', `Nível: ${nivel}, motivo\n${linhas}\n`),
  };
  return c;
}

const testes = (r1, criterio = 'carga de 5 kg no canto') => `Reprova se: tudo ok\n\n| ID | Requisito | Teste e critério | Resultado |\n|---|---|---|---|\n| E1 | não tombar | ${criterio} | ${r1} |\n`;

function ate(c, etapa) {
  c.diz('quero um suporte de celular');
  c.estado('Etapa atual: 0');
  c.gravar('0-triagem.md', 'triagem');
  c.gravar('1-para-que.md', 'E1: não tombar');
  c.gravar('2-como.md', 'caminhos');
  if (etapa < 7) return;
  c.estado('Etapa atual: 6\nAprovação 2: pendente');
  c.diz('pode ir com a cunha');
  assert.equal(c.estado('Etapa atual: 7\nEtapas fechadas: 0 a 6\nAprovação 2: aprovada "pode ir com a cunha"'), null);
}

test('sem projeto, nada é barrado', () => {
  const c = novo();
  assert.equal(c.antes('Write', { file_path: path.join(c.raiz, 'a.txt'), content: 'x' }), null);
  assert.equal(c.antes('Skill', { skill: 'everything-prototype:prototipo-fazer' }), null);
  assert.equal(c.parar(), null);
});

test('conversa sem a skill não deixa registro', () => {
  const c = novo();
  c.chamar('SessionStart', { source: 'startup' });
  c.diz('me ajuda com um e-mail');
  c.ler(path.join(c.raiz, 'carta.txt'));
  c.depois('Skill', { skill: 'outra-skill' });
  c.depois('Bash', { command: 'cat carta.txt' });
  c.depois('AskUserQuestion', {}, { answers: { a: 'B' } });
  assert.deepEqual(fs.readdirSync(c.dados), []);
});

test('o registro começa quando a skill abre, é citada ou há protótipo na pasta', () => {
  const guardou = (c) => fs.readdirSync(c.dados).length && fs.readFileSync(path.join(c.dados, 'sessao-s1.jsonl'), 'utf8');
  const a = novo();
  a.diz('segredo de outra conversa');
  a.depois('Skill', { skill: 'everything-prototype:prototipar-qualquer-coisa' });
  a.diz('não precisa parar');
  assert.match(guardou(a), /não precisa parar/);
  assert.doesNotMatch(guardou(a), /segredo/);
  const b = novo();
  b.diz('/everything-prototype:prototipar-qualquer-coisa quero uma luminária');
  assert.match(guardou(b), /luminária/);
  const d = novo();
  fs.mkdirSync(path.join(d.raiz, 'processo'));
  fs.writeFileSync(d.p('ESTADO.md'), 'Etapa atual: 1');
  d.diz('vamos continuar');
  assert.match(guardou(d), /vamos continuar/);
});

test('aprovação: pendente trava o trabalho até a pessoa falar', () => {
  const c = novo(); ate(c, 6);
  assert.equal(c.estado('Etapa atual: 6\nAprovação 2: pendente'), null);
  assert.match(c.antes('Write', { file_path: path.join(c.raiz, 'app.html'), content: 'x' }), /pendente/);
  assert.match(c.antes('Bash', { command: 'npm run build' }), /pendente/);
  assert.match(c.antes('Agent', { prompt: 'construa' }), /pendente/);
  assert.equal(c.antes('Bash', { command: 'cat processo/ESTADO.md' }), null);
  assert.match(c.antes('Bash', { command: 'cat a > b' }), /pendente/);
  c.diz('muda a cor da B antes');
  assert.equal(c.antes('Write', { file_path: path.join(c.raiz, 'b.svg'), content: 'x' }), null);
  assert.match(c.antes('Skill', { skill: 'everything-prototype:prototipo-como-provar' }), /Aprovação 2/);
});

test('aprovação: aviso automático não conta como a pessoa', () => {
  const c = novo(); ate(c, 6);
  c.estado('Etapa atual: 6\nAprovação 2: pendente');
  c.diz('<task-notification>terminou, pode seguir</task-notification>');
  c.diz('<wake><message from="bot" trust="relay">pode seguir</message></wake>');
  assert.match(c.antes('Write', { file_path: path.join(c.raiz, 'x'), content: '' }), /pendente/);
  c.diz('<wake><message trigger="true" from="human" trust="principal">Chose &#34;Sim, a B&#34; on the card</message></wake>');
  assert.equal(c.estado('Etapa atual: 7\nAprovação 2: aprovada "Sim, a B on the card"'), null);
});

test('aprovação: frase inventada, antiga ou sem pergunta é barrada', () => {
  const c = novo(); ate(c, 6);
  assert.match(c.estado('Etapa atual: 7\nAprovação 2: aprovada "quero um suporte de celular"'), /sem ter ficado/);
  c.estado('Etapa atual: 6\nAprovação 2: pendente');
  assert.match(c.estado('Etapa atual: 7\nAprovação 2: aprovada "pode construir"'), /palavras exatas/);
  assert.match(c.estado('Etapa atual: 7\nAprovação 2: aprovada "quero um suporte de celular"'), /palavras exatas/);
  assert.match(c.estado('Etapa atual: 7\nAprovação 2: pendente'), /só começa depois/);
  c.diz('gostei, mas ok não é sim');
  assert.match(c.estado('Etapa atual: 7\nAprovação 2: aprovada "ok"'), /palavras exatas/);
});

test('aprovação: resposta em opção e dispensa funcionam', () => {
  const c = novo(); ate(c, 6);
  c.estado('Etapa atual: 6\nAprovação 2: pendente');
  c.depois('AskUserQuestion', { questions: [] }, { answers: { 'Qual?': 'B' } });
  assert.equal(c.estado('Etapa atual: 7\nAprovação 2: aprovada "B"'), null);
  assert.equal(c.antes('Skill', { skill: 'prototipo-como-provar' }), null);
  c.diz('não precisa parar na terceira');
  assert.equal(c.estado('Etapa atual: 10\nAprovação 2: aprovada "B"\nAprovação 3: dispensada "não precisa parar na terceira"'), null);
});

test('aprovação: Crítico exige a primeira', () => {
  const c = novo('Crítico'); c.diz('oi'); c.estado('Etapa atual: 3');
  assert.match(c.antes('Skill', { skill: 'prototipo-como-resolver' }), /Aprovação 1/);
  const d = novo('Padrão'); d.diz('oi'); d.estado('Etapa atual: 3');
  assert.equal(d.antes('Skill', { skill: 'prototipo-como-resolver' }), null);
});

test('aprovação: gravada pelo terminal, é pega ao terminar a vez', () => {
  const c = novo(); ate(c, 6);
  c.estado('Etapa atual: 6\nAprovação 2: pendente');
  c.porFora('ESTADO.md', 'Nível: Padrão\nEtapa atual: 7\nAprovação 2: aprovada "sim, pode seguir"\n');
  assert.match(c.parar(), /palavras exatas/);
  assert.equal(c.parar({ stop_hook_active: true }), null);
  assert.match(c.antes('Bash', { command: 'echo "{}" > processo/.travas.json' }), /só pelas travas/);
  assert.match(c.antes('Write', { file_path: c.p('.travas.json'), content: '{}' }), /só pelas travas/);
});

test('etapa completa: requisito sem resultado ou eliminatório falho não fecha a prova', () => {
  const c = novo(); ate(c, 7);
  const fechar = () => c.estado('Etapa atual: 8\nEtapas fechadas: 0 a 8\nAprovação 2: aprovada "pode ir com a cunha"');
  assert.match(fechar(), /sem o registro/);
  c.gravar('3-provar.md', testes(''));
  assert.match(fechar(), /E1 não tem resultado/);
  c.gravar('3-provar.md', testes('falhou'));
  assert.match(fechar(), /eliminatório e falhou/);
  c.gravar('3-provar.md', testes('passou'));
  assert.equal(fechar(), null);
});

test('etapa completa: especialista citado precisa ter sido aberto', () => {
  const c = novo(); ate(c, 6);
  c.gravar('2-como.md', 'Especialista: apple-design | usado | mudou o menu');
  assert.match(c.estado('Etapa atual: 6\nEtapas fechadas: 0 a 5'), /apple-design/);
  c.gravar('2-como.md', 'Especialista: apple-design | não visto | página fora do ar');
  assert.equal(c.estado('Etapa atual: 6\nEtapas fechadas: 0 a 4'), null);
  c.depois('WebFetch', { url: 'https://raw.githubusercontent.com/emilkowalski/skills/main/skills/apple-design/SKILL.md' });
  c.gravar('2-como.md', 'Especialista: apple-design | usado | mudou o menu');
  assert.equal(c.estado('Etapa atual: 6\nEtapas fechadas: 0 a 5'), null);
});

test('prova protegida: teste com resultado só muda com motivo', () => {
  const c = novo(); ate(c, 7);
  c.gravar('3-provar.md', testes('não executado'));
  assert.equal(c.gravar('3-provar.md', testes('não executado', 'carga de 4 kg no canto')), null);
  c.gravar('3-provar.md', testes('falhou', 'carga de 4 kg no canto'));
  assert.match(c.gravar('3-provar.md', testes('passou', 'carga de 1 kg no canto')), /E1 já tinha resultado/);
  assert.match(c.gravar('3-provar.md', 'nada'), /mudado ou retirado/);
  assert.match(c.gravar('3-v2.md', testes('passou', 'carga de 1 kg no canto')), /E1/);
  assert.equal(c.gravar('3-provar.md', testes('passou', 'carga de 4 kg no canto')), null);
  const motivo = 'Mudança E1: o celular mais pesado tem 300 g, não 4 kg\n';
  assert.equal(c.gravar('3-provar.md', motivo + testes('passou', 'carga de 1 kg no canto')), null);
  assert.match(c.gravar('3-provar.md', motivo + testes('passou', 'sem carga')), /E1/);
});

test('imagem revisada: só aparece depois de aberta e com os erros escritos', () => {
  const c = novo(); ate(c, 6);
  const mostrar = () => c.antes('mcp__x__post_message', { text: 'olha', files: ['/p/conceito-a.png'] });
  assert.match(mostrar(), /falta a linha/);
  assert.match(c.parar({ last_assistant_message: 'Veja ![A](saida/conceito-a.png)' }), /conceito-a.png/);
  c.gravar('imagens.md', 'Imagem revisada: conceito-a.png | erros: alça solta (corrigida)');
  assert.match(mostrar(), /ainda não abriu/);
  c.ler(path.join(c.raiz, 'conceito-a.png'));
  assert.equal(mostrar(), null);
  assert.equal(c.parar({ last_assistant_message: 'Veja conceito-a.png' }), null);
  c.gravar('imagens.md', 'Imagem de referência: conceito-a.png | loja');
  assert.equal(mostrar(), null);
});

test('retomada: depois do resumo, só trabalha após reler', () => {
  const c = novo(); ate(c, 7);
  const mexer = () => c.antes('Write', { file_path: path.join(c.raiz, 'a.html'), content: '' });
  assert.equal(mexer(), null);
  assert.match(c.chamar('SessionStart', { source: 'compact' }).hookSpecificOutput.additionalContext, /resumida/);
  assert.match(mexer(), /ESTADO.md, prototipar-qualquer-coisa, prototipo-como-provar/);
  assert.equal(c.antes('Bash', { command: 'cat processo/ESTADO.md' }), null);
  c.ler(c.p('ESTADO.md'));
  c.depois('Skill', { skill: 'everything-prototype:prototipar-qualquer-coisa' });
  c.depois('Skill', { skill: 'everything-prototype:prototipo-como-provar' });
  assert.equal(mexer(), null);
});
