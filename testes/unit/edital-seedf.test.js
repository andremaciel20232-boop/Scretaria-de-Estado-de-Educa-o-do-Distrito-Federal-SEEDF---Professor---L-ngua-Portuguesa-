'use strict';
// Confere a configuração do cargo 26 (SEEDF, Edital nº 50 de 21/12/2026, Quadrix) contra as regras do edital.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const RAIZ = path.resolve(__dirname, '../..');
const ID = 'seedf-lp';

const J = {}; J.window = J; J.globalThis = J; vm.createContext(J);
for (const f of ['editais/padroes.js', 'motor/validar-edital.js', `editais/${ID}.js`]) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), J);
const cfg = JSON.parse(JSON.stringify(J.EDITAIS[ID]));
const itens = ids => cfg.disciplinas.filter(d => ids.includes(d.id)).reduce((a, d) => a + d.questoes, 0);

test('a configuração é válida e sem avisos', () => {
  assert.deepEqual(Array.from(J.MODELO_validarEdital(J.EDITAIS[ID], ID)), []);
  assert.deepEqual(Array.from(J.MODELO_avisosEdital(J.EDITAIS[ID])), []);
});

test('prova objetiva (item 11.1): 30 básicos, 40 complementares e 50 específicos, 120 pontos', () => {
  assert.deepEqual(cfg.blocos.map(b => itens(b.discs)), [30, 40, 50]);
  assert.equal(cfg.disciplinas.reduce((a, d) => a + d.questoes * d.pontosPorQuestao, 0), 120);
});

test('eliminação (item 12.4.4) e desconto por erro (item 12.4.2)', () => {
  assert.deepEqual(cfg.blocos.map(b => b.minimoPontos), [8, 12, 16]);
  assert.equal(cfg.eliminacao.minimoTotalPontos, 38);
  assert.equal(cfg.pontuacao.erroDesconta, true);
});

test('data provável da prova objetiva (Anexo I) e nada de fase discursiva', () => {
  assert.equal(cfg.dataProvaPadrao, '2027-05-16');
  assert.ok(!cfg.disciplinas.some(d => /discursiva|redação|estudo de caso \(prova\)/i.test(d.nome)));
});

test('conteúdo: todos os tópicos extraídos do edital estão na configuração gerada', () => {
  const c = JSON.parse(fs.readFileSync(path.join(RAIZ, 'analise/conteudo.json'), 'utf8'));
  for (const d of cfg.disciplinas) assert.equal(d.linhas.length, c[d.id].length, d.id);
  const principais = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, v.filter(t => t.nivel === 1).length]));
  assert.deepEqual(principais, { portugues_basico: 7, df_legislacao: 8, normas_carreira: 7, educacao_especial: 7, equidade: 5, fundamentos_legais: 9, praticas_pedagogicas: 10, portugues_cargo: 11 });
});
