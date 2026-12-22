#!/usr/bin/env node
// Gera editais/seedf-lp.js a partir de analise/conteudo.json (conteúdo programático extraído do edital),
// analise/disciplinas.json (itens por disciplina) e analise/edital-base.js (datas, regras, plano tático, imagens).
'use strict';
const fs = require('fs'), path = require('path');
const AQUI = __dirname, ler = f => fs.readFileSync(path.join(AQUI, f), 'utf8');
const conteudo = JSON.parse(ler('conteudo.json')), discs = JSON.parse(ler('disciplinas.json'));
const js = JSON.stringify;
const blocos = discs.map(d => `    {
      id: ${js(d.id)}, nome: ${js(d.nome)}, curto: ${js(d.curto)}, cor: ${js(d.cor)},
      capa: { grad: ${js(d.grad)}, icone: ${js(d.icone)} },
      questoes: ${d.q}, pontosPorQuestao: 1,
      linhas: [
${conteudo[d.id].map(t => `        ${js(t.nivel + ' ' + t.num + '. ' + t.texto.replace(/[.;]$/, '') + '.')}`).join(',\n')}
      ]
    }`).join(',\n');
fs.writeFileSync(path.join(AQUI, '..', 'editais', 'seedf-lp.js'), ler('edital-base.js').replace('/*@DISCIPLINAS@*/', () => blocos));
console.log('editais/seedf-lp.js gerado.');
