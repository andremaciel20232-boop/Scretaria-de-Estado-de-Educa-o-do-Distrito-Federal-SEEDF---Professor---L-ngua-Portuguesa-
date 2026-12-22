# Central de Estudos SEEDF · Professor de Língua Portuguesa (cargo 26)

Central de estudos para a prova objetiva do concurso da Secretaria de Educação do Distrito Federal, Edital nº 50 (2026), banca Instituto Quadrix. As fases discursivas não fazem parte desta central.

- **Configuração do edital:** `editais/seedf-lp.js`. O arquivo é **gerado**: edite `analise/edital-base.js` ou `analise/disciplinas.json` e rode `node analise/gerar-edital.js`.
- **Conteúdo programático:** `analise/conteudo.json`, extraído do item 22 do edital por `analise/extrair-conteudo.py`.
- **Edital ativo:** `editais/ativo.js`.
- **Como funciona:** o motor (`index.html`) lê tudo da configuração. Os dados de estudo ficam só no navegador. Guia completo em `MODELO.md`.
- **Plano de execução:** `PLANO-TATICO.md` e o cartão **Plano tático** no Painel.

## Para confirmar

1. **Itens por disciplina.** O edital dá o total de cada área (30, 40 e 50), sem dividir por disciplina. A divisão usada é uma estimativa: básicos 14, 10 e 6; complementares 24 e 16; específicos 10, 10 e 30. Os totais por área, que decidem a eliminação, são os do edital.
2. **Data da prova.** 16/05/2027 é a data provável do Anexo I. Se mudar, ajuste no Painel.
3. **Retificações.** O edital foi publicado agora; acompanhe o site do Instituto Quadrix.

## Aparência

- **Herói:** Congresso Nacional.
- **Barra lateral:** símbolo do Governo de Brasília sobre fundo verde.
- **Mural Minha Força & Inspiração:** 4 fotos de família enviadas pelo cliente (`img/familia-1.jpg` a `img/familia-4.jpg`), sem metadados de câmera. Dá para trocar em **Editar fotos**.

## Testes

```
npm install
npm test
npm run test:layout -- --edital=seedf-lp
TERMOS_PROIBIDOS="..." npm run privacidade
```
