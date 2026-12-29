// As cinco travas. Só agem quando existe um processo/ESTADO.md; em erro próprio, deixam passar.
// O formato das linhas que elas leem está em skills/prototipar-qualquer-coisa/references/registros.md
const fs = require('fs');
const path = require('path');
const os = require('os');

const DADOS = process.env.CLAUDE_PLUGIN_DATA || path.join(os.tmpdir(), 'everything-prototype');
const IMAGEM = /[^\s"'`()<>|\[\]\\/]+\.(?:png|jpe?g|webp|gif)\b/gi;
const RESULTADO = /^(passou|falhou|nao deu para saber|nao executado)/;
const ESCREVE = ['Write', 'Edit', 'NotebookEdit'];
const TERMINAL = ['Bash', 'PowerShell'];
const FASES = { 'prototipo-triagem': 0, 'prototipo-para-que': 1, 'prototipo-como-resolver': 4, 'prototipo-como-provar': 7, 'prototipo-fazer': 9 };

const ler = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };
const normal = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const contem = (texto, trecho) => ` ${normal(texto)} `.includes(` ${normal(trecho)} `);

// ---------- memória da conversa: uma linha por acontecimento ----------

const arquivoSessao = (id) => path.join(DADOS, `sessao-${String(id).replace(/[^\w-]/g, '')}.jsonl`);

function anotar(id, tipo, valor) {
  fs.mkdirSync(DADOS, { recursive: true });
  fs.appendFileSync(arquivoSessao(id), JSON.stringify({ t: Date.now(), tipo, valor }) + '\n');
}

function lerSessao(id) {
  return ler(arquivoSessao(id)).split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return {}; } });
}

// Só guarda algo quando a skill está em uso: já há registro da conversa, a skill foi chamada ou há protótipo na pasta.
const NOSSAS = /prototipar-qualquer-coisa|prototipo-(triagem|para-que|como-resolver|como-provar|fazer)/;
const emUso = (entrada, sessao, texto) => sessao.length > 0 || NOSSAS.test(texto) || Boolean(acharProjeto(entrada, sessao));

function limparAntigos() {
  try {
    for (const f of fs.readdirSync(DADOS)) {
      const p = path.join(DADOS, f);
      if (f.startsWith('sessao-') && Date.now() - fs.statSync(p).mtimeMs > 7 * 864e5) fs.unlinkSync(p);
    }
  } catch { /* pasta ainda não existe */ }
}

// Avisos automáticos também chegam como mensagem. Só conta o que a pessoa escreveu.
function falaDaPessoa(prompt) {
  const p = String(prompt || '').trim();
  if (!p.startsWith('<')) return p;
  const falas = [];
  for (const m of p.matchAll(/<message\b([^>]*)>([\s\S]*?)<\/message>/g)) {
    if (/from="human"/.test(m[1]) && /trust="principal"/.test(m[1])) falas.push(m[2]);
  }
  for (const m of p.matchAll(/<cited author="user"[^>]*>([\s\S]*?)<\/cited>/g)) falas.push(m[1]);
  return falas.join('\n').replace(/&#34;|&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}

// ---------- projeto ----------

function acharProjeto(entrada, sessao) {
  const subir = (d) => {
    for (let p = path.resolve(d); ; p = path.dirname(p)) {
      const raiz = path.basename(p) === 'processo' ? path.dirname(p) : p;
      if (fs.existsSync(path.join(raiz, 'processo', 'ESTADO.md'))) return raiz;
      if (p === path.dirname(p)) return null;
    }
  };
  const alvo = arquivoAlvo(entrada);
  if (alvo) {
    const daqui = subir(path.dirname(alvo));
    if (daqui) return daqui;
    if (/[\\/]processo[\\/]ESTADO\.md$/.test(alvo)) return path.dirname(path.dirname(alvo));
  }
  const ultimo = sessao.filter((e) => e.tipo === 'projeto').pop();
  if (ultimo && fs.existsSync(path.join(ultimo.valor, 'processo', 'ESTADO.md'))) return ultimo.valor;
  const base = entrada.cwd || process.cwd();
  const acima = subir(base);
  if (acima) return acima;
  const achados = [];
  const descer = (d, n) => {
    let itens = [];
    try { itens = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const i of itens) {
      if (!i.isDirectory() || i.name.startsWith('.') || i.name === 'node_modules') continue;
      const p = path.join(d, i.name);
      if (fs.existsSync(path.join(p, 'processo', 'ESTADO.md'))) achados.push(p);
      else if (n > 1) descer(p, n - 1);
    }
  };
  descer(base, 2);
  const data = (p) => fs.statSync(path.join(p, 'processo', 'ESTADO.md')).mtimeMs;
  return achados.sort((a, b) => data(b) - data(a))[0] || null;
}

function arquivoAlvo(entrada) {
  const f = (entrada.tool_input || {}).file_path || (entrada.tool_input || {}).notebook_path;
  return f ? path.resolve(entrada.cwd || '.', f) : null;
}

function textoNovo(entrada, alvo) {
  const i = entrada.tool_input;
  if (entrada.tool_name === 'Write') return i.content || '';
  const atual = ler(alvo);
  return i.replace_all ? atual.split(i.old_string).join(i.new_string) : atual.replace(i.old_string, () => i.new_string);
}

function lerEstado(texto) {
  const campo = (nome) => (texto.match(new RegExp(`^[-* \\t]*${nome}[ \\t]*:\\**[ \\t]*(.*)$`, 'mi')) || [])[1] || '';
  const fechadas = new Set();
  for (const m of campo('Etapas fechadas').matchAll(/(\d+)(?:\s*(?:a|-|–|até)\s*(\d+))?/g)) {
    for (let n = +m[1]; n <= +(m[2] || m[1]) && n <= 11; n++) fechadas.add(n);
  }
  const aprovacoes = {};
  for (const n of [1, 2, 3]) {
    const m = campo(`Aprovação ${n}`).match(/^(pendente|aprovada|dispensada)\b(?:[^"“]*["“](.+)["”])?/i);
    if (m) aprovacoes[n] = { situacao: m[1].toLowerCase(), frase: m[2] || '' };
  }
  const atual = campo('Etapa atual').match(/\d+/);
  const nivel = normal(campo('Nível')).split(' ')[0];
  return { atual: atual ? +atual[0] : null, fechadas, aprovacoes, nivel };
}

function lerRegistros(raiz, troca) {
  const pasta = path.join(raiz, 'processo');
  const nomes = new Set();
  try { fs.readdirSync(pasta).forEach((f) => nomes.add(f)); } catch { /* pasta nova */ }
  Object.keys(troca).filter((f) => path.dirname(f) === pasta).forEach((f) => nomes.add(path.basename(f)));
  return [...nomes].filter((f) => f.endsWith('.md') && f !== 'ESTADO.md').sort()
    .map((nome) => ({ nome, texto: troca[path.join(pasta, nome)] ?? ler(path.join(pasta, nome)) }));
}

const celulas = (linha) => linha.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

// Linhas da tabela de testes: a que tem as colunas ID e Resultado.
function lerTestes(registros) {
  const linhas = [];
  for (const { texto } of registros) {
    let cab = null;
    for (const l of texto.split('\n')) {
      if (!l.trim().startsWith('|')) { cab = null; continue; }
      const c = celulas(l);
      if (!cab) { cab = c.map(normal); continue; }
      const id = cab.indexOf('id');
      const res = cab.indexOf('resultado');
      const m = id >= 0 && res >= 0 && (c[id] || '').match(/^\W*([ED]\d+)\b/);
      if (!m) continue;
      const teste = cab.findIndex((x) => x.startsWith('teste'));
      const req = cab.indexOf('requisito');
      linhas.push({ id: m[1], resultado: normal(c[res] || ''), criterio: normal(`${c[req] || ''} ${c[teste] || ''}`) });
    }
  }
  return linhas;
}

const arquivoTravas = (raiz) => path.join(raiz, 'processo', '.travas.json');
function lerTravas(raiz) {
  const vazio = { pendentes: {}, aprovadas: {}, especialistas: [], criterios: {} };
  try { return { ...vazio, ...JSON.parse(ler(arquivoTravas(raiz))) }; } catch { return vazio; }
}

const exigidas = (etapa, nivel) => [
  ...(etapa >= 4 && nivel === 'critico' ? [1] : []), ...(etapa >= 7 ? [2] : []), ...(etapa >= 10 ? [3] : []),
];

// ---------- conferência: devolve problemas e o que já pode ser dado como conferido ----------

function conferir(raiz, sessao, troca = {}) {
  const travas = lerTravas(raiz);
  const estado = lerEstado(troca[path.join(raiz, 'processo', 'ESTADO.md')] ?? ler(path.join(raiz, 'processo', 'ESTADO.md')));
  const registros = lerRegistros(raiz, troca);
  const problemas = [];
  const falta = (chave, texto) => problemas.push({ chave, texto });

  // 1. Aprovação
  for (const [n, a] of Object.entries(estado.aprovacoes)) {
    if (a.situacao === 'pendente') continue;
    const marca = `${a.situacao} ${normal(a.frase)}`;
    if (travas.aprovadas[n] === marca) continue;
    const desde = a.situacao === 'aprovada' ? travas.pendentes[n] : 0;
    const curta = normal(a.frase).length < 8;
    const achou = normal(a.frase) && sessao.some((e) => e.tipo === 'pessoa' && e.t >= (desde || 0)
      && (curta ? normal(e.valor) === normal(a.frase) : contem(e.valor, a.frase)));
    if (desde === undefined) falta(`ap${n}`, `A Aprovação ${n} foi marcada como aprovada sem ter ficado "pendente". Marque "Aprovação ${n}: pendente", mostre à pessoa e espere. Se ela dispensou a parada, use "dispensada" com as palavras dela.`);
    else if (!achou) falta(`ap${n}`, `A Aprovação ${n} precisa das palavras exatas da pessoa, entre aspas, ditas depois da pergunta. Não encontrei essa frase em nenhuma mensagem dela.`);
    else travas.aprovadas[n] = marca;
  }
  const etapa = Math.max(estado.atual ?? 0, ...estado.fechadas);
  for (const n of exigidas(etapa, estado.nivel)) {
    const a = estado.aprovacoes[n];
    if (!a || a.situacao === 'pendente') falta(`etapa-ap${n}`, `A etapa ${etapa} só começa depois da Aprovação ${n}, que ainda não foi dada.`);
  }

  // 2. Etapa completa
  if (estado.nivel === 'padrao' || estado.nivel === 'critico') {
    for (const n of estado.fechadas) {
      const prefixo = estado.nivel === 'critico' ? n : n === 0 ? 0 : n <= 3 ? 1 : n <= 6 ? 2 : n <= 8 ? 3 : 4;
      if (!registros.some((r) => parseInt(r.nome, 10) === prefixo && r.texto.trim())) {
        falta(`registro${n}`, `A etapa ${n} foi fechada sem o registro dela em processo/ (arquivo que começa com ${estado.nivel === 'critico' ? String(n).padStart(2, '0') : prefixo}-).`);
      }
    }
  }
  const testes = lerTestes(registros);
  const ultimo = Object.fromEntries(testes.map((t) => [t.id, t]));
  if (estado.fechadas.has(8) || estado.fechadas.has(11)) {
    const ids = new Set();
    for (const r of registros) for (const m of r.texto.matchAll(/^[\s|*-]*([ED]\d+)\b/gm)) ids.add(m[1]);
    if (!ids.size) falta('sem-requisitos', 'A etapa foi fechada, mas não há nenhum requisito numerado (E1, D1) nos registros.');
    for (const id of ids) {
      if (!RESULTADO.test(ultimo[id]?.resultado || '')) falta(`res${id}`, `${id} não tem resultado na tabela de testes. Escreva passou, falhou, não deu para saber ou não executado.`);
      else if (id[0] === 'E' && ultimo[id].resultado.startsWith('falhou')) falta(`res${id}`, `${id} é eliminatório e falhou. Ele não atravessa a porta do como: volte à etapa 7 ou à 5.`);
    }
  }
  if (estado.fechadas.size) {
    for (const r of registros) for (const m of r.texto.matchAll(/^[-* \t]*Especialista[ \t]*:\**[ \t]*([^|\n]+)\|[ \t]*usad[oa]\b/gmi)) {
      const nome = m[1].trim();
      if (travas.especialistas.includes(nome)) continue;
      if (sessao.some((e) => e.tipo === 'aberto' && contem(e.valor, nome))) travas.especialistas.push(nome);
      else falta(`esp${nome}`, `O especialista "${nome}" está como usado, mas não foi aberto. Abra e leia, ou escreva "não visto".`);
    }
  }

  // 3. Prova protegida: depois que há resultado, o critério só muda com motivo escrito
  const tudo = registros.map((r) => r.texto).join('\n');
  for (const id of new Set([...Object.keys(travas.criterios), ...testes.map((t) => t.id)])) {
    const motivos = [...tudo.matchAll(new RegExp(`^[-* \\t]*Mudança ${id}[ \\t]*:\\**[ \\t]*\\S.{9,}$`, 'gmi'))].length;
    const antes = travas.criterios[id];
    const mudou = antes && (!ultimo[id] || testes.some((t) => t.id === id && !antes.textos.includes(t.criterio)));
    if (mudou && motivos <= antes.motivos) {
      falta(`crit${id}`, `O teste de ${id} já tinha resultado e foi mudado ou retirado. Volte ao texto anterior ou escreva "Mudança ${id}: motivo" no registro, e rode o teste de novo.`);
    } else if (ultimo[id] && (antes || /^(passou|falhou|nao deu)/.test(ultimo[id].resultado))) {
      travas.criterios[id] = { textos: [...new Set(testes.filter((t) => t.id === id).map((t) => t.criterio))], motivos };
    } else if (mudou) delete travas.criterios[id];
  }

  // Aprovação que voltou a ficar pendente perde a anterior
  for (const n of [1, 2, 3]) {
    if (estado.aprovacoes[n]?.situacao === 'pendente') {
      travas.pendentes[n] ??= Date.now();
      delete travas.aprovadas[n];
    } else if (travas.aprovadas[n]) delete travas.pendentes[n];
  }
  return { problemas, travas, estado, tudo };
}

function guardar(raiz, travas) {
  const texto = JSON.stringify(travas, null, 1);
  if (texto === ler(arquivoTravas(raiz))) return;
  const tmp = `${arquivoTravas(raiz)}.${process.pid}`;
  fs.writeFileSync(tmp, texto);
  fs.renameSync(tmp, arquivoTravas(raiz));
}

// 4. Imagem revisada
function imagensSemRevisao(texto, tudo, sessao) {
  const faltam = [];
  for (const nome of new Set(String(texto).match(IMAGEM) || [])) {
    const linha = tudo.split('\n').find((l) => l.toLowerCase().includes(nome.toLowerCase()) && /Imagem (revisada|de referência)\s*:/i.test(l));
    if (linha && /de referência/i.test(linha)) continue;
    if (!linha || !/erros?\s*:\s*\S/i.test(linha)) faltam.push(`${nome}: falta a linha "Imagem revisada: ${nome} | erros: ..." em processo/`);
    else if (!sessao.some((e) => e.tipo === 'aberto' && e.valor.toLowerCase().includes(nome.toLowerCase()))) faltam.push(`${nome}: você ainda não abriu a imagem para olhar`);
  }
  return faltam;
}

const soLeitura = (cmd) => /^\s*(cat|ls|head|tail|sed -n|grep|rg|pwd|find|wc|git (status|log|diff|show))\b/.test(cmd) && !/[>;&`]|\$\(|-delete|-exec|\btee\b|\bxargs\b/.test(cmd);

// 5. Retomada
function faltaReler(sessao, estado) {
  const i = sessao.map((e) => e.tipo).lastIndexOf('resumo');
  if (i < 0) return [];
  const lidos = sessao.slice(i).filter((e) => e.tipo === 'aberto').map((e) => e.valor);
  const fase = Object.entries(FASES).filter(([, n]) => n <= (estado.atual ?? 0)).pop()[0];
  return ['ESTADO.md', 'prototipar-qualquer-coisa', fase].filter((x) => !lidos.some((v) => v.includes(x)));
}

// ---------- eventos ----------

const responder = (o) => process.stdout.write(JSON.stringify(o));
const contexto = (evento, texto) => responder({ hookSpecificOutput: { hookEventName: evento, additionalContext: texto } });
const barrar = (trava, texto) => responder({ hookSpecificOutput: {
  hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: `Trava ${trava}: ${texto}`,
} });

function antes(entrada, sessao) {
  const { tool_name: ferramenta, tool_input: dados = {} } = entrada;
  const comando = String(dados.command || '');
  const alvo = arquivoAlvo(entrada);
  if ((alvo && path.basename(alvo) === '.travas.json') || (TERMINAL.includes(ferramenta) && comando.includes('.travas.json') && !soLeitura(comando))) {
    return barrar('aprovação', 'o arquivo .travas.json é escrito só pelas travas.');
  }
  const raiz = acharProjeto(entrada, sessao);
  if (!raiz) return;
  const { problemas, travas, estado, tudo } = conferir(raiz, sessao);
  const noEstado = alvo === path.join(raiz, 'processo', 'ESTADO.md');
  const mexe = ESCREVE.includes(ferramenta) || ['Agent', 'Task'].includes(ferramenta) || (TERMINAL.includes(ferramenta) && !soLeitura(comando));

  const reler = faltaReler(sessao, estado);
  if (mexe && reler.length) return barrar('retomada', `a conversa foi resumida. Antes de continuar, abra de novo: ${reler.join(', ')}.`);

  const esperando = Object.keys(travas.pendentes).filter((n) => estado.aprovacoes[n]?.situacao === 'pendente'
    && !sessao.some((e) => e.tipo === 'pessoa' && e.t >= travas.pendentes[n]));
  if (mexe && !noEstado && esperando.length) return barrar('aprovação', `a Aprovação ${esperando[0]} está pendente e a pessoa ainda não respondeu. Mostre a pergunta e termine a vez.`);

  let etapa = null;
  if (ferramenta === 'Skill') etapa = FASES[String(dados.skill || '').split(':').pop()] ?? null;
  else if (alvo && path.dirname(alvo) === path.join(raiz, 'processo') && ESCREVE.includes(ferramenta)) {
    const n = parseInt(path.basename(alvo), 10);
    if (!Number.isNaN(n)) etapa = estado.nivel === 'critico' ? n : [0, 1, 4, 7, 9][n] ?? null;
  }
  const semAprovacao = etapa === null ? [] : exigidas(etapa, estado.nivel).filter((n) => !travas.aprovadas[n]);
  if (semAprovacao.length) return barrar('aprovação', `esta fase só começa depois da Aprovação ${semAprovacao[0]}. Registre em ESTADO.md as palavras da pessoa ou espere a resposta.`);

  if (['Write', 'Edit'].includes(ferramenta) && alvo && path.dirname(alvo) === path.join(raiz, 'processo')) {
    const ja = new Set(problemas.map((p) => p.chave));
    const novos = conferir(raiz, sessao, { [alvo]: textoNovo(entrada, alvo) }).problemas.filter((p) => !ja.has(p.chave));
    if (novos.length) {
      const trava = novos[0].chave.startsWith('crit') ? 'prova protegida' : /^(ap|etapa-ap)/.test(novos[0].chave) ? 'aprovação' : 'etapa completa';
      return barrar(trava, novos.map((p) => p.texto).join('\n'));
    }
  }

  if (!mexe && !['Skill', ...TERMINAL].includes(ferramenta)) {
    const faltam = imagensSemRevisao(JSON.stringify(dados), tudo, sessao);
    if (faltam.length) return barrar('imagem revisada', `olhe a imagem e escreva os erros antes de mostrar.\n${faltam.join('\n')}`);
  }
}

function depois(entrada, sessao) {
  const { session_id: id, tool_name: ferramenta, tool_input: dados = {} } = entrada;
  const alvo = arquivoAlvo(entrada);
  if (!emUso(entrada, sessao, ferramenta === 'Skill' ? String(dados.skill) : '')) return;
  if (ferramenta === 'AskUserQuestion') {
    const respostas = (entrada.tool_response || {}).answers || dados.answers || {};
    for (const r of Object.values(respostas).flat()) anotar(id, 'pessoa', String(r));
    return;
  }
  if (ferramenta === 'Read') anotar(id, 'aberto', alvo);
  if (ferramenta === 'Skill') anotar(id, 'aberto', String(dados.skill));
  if (ferramenta === 'WebFetch') anotar(id, 'aberto', String(dados.url));
  if (TERMINAL.includes(ferramenta) && /\b(curl|wget|gh|cat|head|sed -n|Get-Content)\b/.test(dados.command || '')) anotar(id, 'aberto', String(dados.command).slice(0, 2000));
  if (!['Write', 'Edit', ...TERMINAL].includes(ferramenta)) return;
  const raiz = acharProjeto(entrada, sessao);
  if (!raiz) return;
  if (alvo && alvo.startsWith(path.join(raiz, 'processo') + path.sep) && !sessao.some((e) => e.tipo === 'projeto' && e.valor === raiz)) anotar(id, 'projeto', raiz);
  guardar(raiz, conferir(raiz, sessao).travas);
}

function parar(entrada, sessao) {
  const raiz = acharProjeto(entrada, sessao);
  if (!raiz || entrada.stop_hook_active || !sessao.some((e) => e.tipo === 'projeto' && e.valor === raiz)) return;
  const { problemas, travas, tudo } = conferir(raiz, sessao);
  guardar(raiz, travas);
  const textos = [...problemas.map((p) => p.texto), ...imagensSemRevisao(entrada.last_assistant_message || '', tudo, sessao)];
  if (textos.length) responder({ decision: 'block', reason: `As travas acharam pendências em processo/:\n${textos.join('\n')}` });
}

function comecar(entrada, sessao) {
  limparAntigos();
  const raiz = acharProjeto(entrada, sessao);
  if (entrada.source === 'compact' && raiz && sessao.some((e) => e.tipo === 'projeto')) {
    anotar(entrada.session_id, 'resumo', '');
    const { estado } = conferir(raiz, sessao);
    return contexto('SessionStart', `Travas do Everything Prototype ativas. A conversa foi resumida: antes de mexer em algo, abra de novo ${path.join(raiz, 'processo', 'ESTADO.md')}, a skill prototipar-qualquer-coisa e a da fase atual (etapa ${estado.atual ?? 'não informada'}).`);
  }
  contexto('SessionStart', `Travas do Everything Prototype ativas.${raiz ? ` Há um protótipo em ${raiz}; se o pedido for continuá-lo, comece por processo/ESTADO.md.` : ''}`);
}

try {
  const entrada = JSON.parse(fs.readFileSync(0, 'utf8'));
  const sessao = lerSessao(entrada.session_id);
  const evento = entrada.hook_event_name;
  if (evento === 'SessionStart') comecar(entrada, sessao);
  else if (evento === 'UserPromptSubmit') {
    const fala = falaDaPessoa(entrada.prompt);
    if (fala.trim() && emUso(entrada, sessao, fala)) anotar(entrada.session_id, 'pessoa', fala.slice(0, 4000));
  } else if (evento === 'PreToolUse') antes(entrada, sessao);
  else if (evento === 'PostToolUse') depois(entrada, sessao);
  else if (evento === 'Stop') parar(entrada, sessao);
} catch (erro) {
  process.stderr.write(`Everything Prototype: a trava falhou e deixou passar. ${erro.message}\n`);
  process.exitCode = 1;
}
