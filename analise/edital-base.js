// =====================================================================
// SEEDF · Professor de Educação Básica, Língua Portuguesa (cargo 26) · Instituto Quadrix
// Base: Edital nº 50, publicado em 22/12/2026 (datado de 21/12/2026). Só a prova objetiva; discursivas fora desta central.
// ARQUIVO GERADO por analise/gerar-edital.js a partir de analise/edital-base.js: edite lá e rode o script.
// =====================================================================
(window.EDITAIS = window.EDITAIS || {})['seedf-lp'] = {
  esquema: 1,
  id: 'seedf-lp',

  titulo: 'Central de Estudos SEEDF',
  subtitulo: 'Professor de Língua Portuguesa · Cargo 26 · Quadrix',
  rotuloProva: 'Prova objetiva · SEEDF',
  banca: 'Instituto Quadrix',
  saudacao: 'Maurício',                   // dado do cliente: só neste arquivo
  dataProvaPadrao: '2027-05-16',          // Anexo I, item 17 (data provável), turno da manhã

  // Prova objetiva (itens 11.1 e 12): 120 itens CERTO ou ERRADO, 120 pontos, 3 horas.
  // Áreas: básicos 30, complementares 40, específicos 50.
  // O edital NÃO divide os itens dentro de cada área. A divisão entre disciplinas abaixo é uma ESTIMATIVA
  // (só afeta o peso no plano e os simulados por disciplina): ajuste em analise/disciplinas.json.
  disciplinas: [
/*@DISCIPLINAS@*/
  ],

  blocos: [
    { id: 'basicos', nome: 'Conhecimentos básicos', discs: ['portugues_basico', 'df_legislacao', 'normas_carreira'], minimoPontos: 8 },
    { id: 'complementares', nome: 'Conhecimentos complementares', discs: ['educacao_especial', 'equidade'], minimoPontos: 12 },
    { id: 'especificos', nome: 'Conhecimentos específicos', discs: ['fundamentos_legais', 'praticas_pedagogicas', 'portugues_cargo'], minimoPontos: 16 }
  ],

  // Eliminação (item 12.4.4): menos de 8, 12 ou 16 pontos nas áreas, ou menos de 38 no total.
  eliminacao: { minimo: 0.30, minimoTotalPontos: 38, zerarElimina: false },

  // Pontuação (item 12.4.2): certo +1, errado −1, em branco ou dupla marcação 0.
  pontuacao: { erroDesconta: true },

  // Sem histórico da banca para este cargo: nenhum tópico vem marcado. O peso vem dos itens de cada disciplina
  // e do nível (0 a 4) informado pelo cliente.
  plano: { versao: 1, horasSemana: [0, 3, 3, 3, 3, 3, 4], itens: {} },

  metaSemanal: { semanas: 3, ganho: 0 },
  depoisSimulado: { regras: [] },

  planoTatico: {
    titulo: 'Plano tático até a prova objetiva',
    fases: [
      { nome: 'Fase 1 · Base do cargo', deDiasAntes: 145, ateDiasAntes: 96,
        foco: 'Conhecimentos específicos de Língua Portuguesa e a Língua Portuguesa dos básicos.',
        tarefas: [
          'Cargo 26: fonologia, ortografia, morfologia, sintaxe e semântica (tópicos 1 a 5), com questões certo/errado.',
          'Cargo 26: estilística, leitura e produção textual e literatura (tópicos 6 a 8).',
          'Língua Portuguesa dos básicos: aproveite o mesmo estudo e treine reescrita de frases.',
          'Lançar cada erro no Caderno de Erros com o motivo.'
        ] },
      { nome: 'Fase 2 · Complementares e legislação', deDiasAntes: 95, ateDiasAntes: 50,
        foco: 'Os 40 itens complementares e a legislação da educação.',
        tarefas: [
          'Educação Especial e Equidade: lei seca (LBI, Decreto 12.686/2025, resoluções) e questões.',
          'Fundamentos legais: CF, LDB, ECA, gestão democrática e PNE.',
          'Práticas pedagógicas, ensino de Língua Portuguesa, BNCC e Currículo em Movimento (cargo 26, tópicos 9 a 11).',
          'DF e RIDE, LC 840/2011, Lei Maria da Penha, primeiros socorros, SEI e normas da carreira.'
        ] },
      { nome: 'Fase 3 · Questões e simulados', deDiasAntes: 49, ateDiasAntes: 8,
        foco: 'Treinar a prova inteira com desconto por erro.',
        tarefas: [
          'Um simulado completo por semana (120 itens, 3 horas), pela manhã, registrando certos e errados.',
          'Depois de cada um: abrir "Depois do simulado" na tela Simulados e adequar o ciclo.',
          'Conferir se cada área está bem acima do mínimo (8, 12 e 16 pontos líquidos).'
        ] },
      { nome: 'Fase 4 · Revisão final', deDiasAntes: 7, ateDiasAntes: 0,
        foco: 'Sem conteúdo novo: revisar, consolidar e descansar.',
        tarefas: [
          'Rever o Caderno de Erros e as leis mais erradas.',
          'Conferir local e horário da prova no site do Instituto Quadrix.',
          'Nos 2 últimos dias, só revisão leve e sono em dia.'
        ] }
    ],
    regras: [
      'Cada item errado anula um certo: marque só quando a chance de acerto for maior que 50%; abaixo disso, deixe em branco.',
      'Mínimos: básicos 8, complementares 12, específicos 16 e total 38 pontos líquidos.',
      'Passar do mínimo não basta: só os mais bem classificados seguem para as discursivas (item 12.4.5). Mire o mais alto possível.',
      'São 3 horas para 120 itens (1min30 por item). Reserve 15 minutos para a folha de respostas.'
    ],
    rotinaSemanal: [
      { dia: 'Segunda', foco: 'Conhecimentos do cargo: língua (teoria + questões).' },
      { dia: 'Terça', foco: 'Educação Especial.' },
      { dia: 'Quarta', foco: 'Conhecimentos do cargo: texto, literatura e ensino.' },
      { dia: 'Quinta', foco: 'Equidade e Direitos Humanos; fundamentos legais.' },
      { dia: 'Sexta', foco: 'Pedagogia, DF e legislação, normas da carreira.' },
      { dia: 'Sábado', foco: 'Questões mistas ou simulado e Caderno de Erros.' },
      { dia: 'Domingo', foco: 'Descanso. Se quiser, 30 minutos de revisão leve.' }
    ]
  },

  fraseHeroi: 'Quem ensina também aprende: um tópico por vez até a sala de aula.',
  frases: [
    { texto: '"Constância vence a pressa: um passo por dia até a prova."', ref: '' },
    { texto: '"Quem revisa hoje lembra amanhã."', ref: '' },
    { texto: '"Errar no simulado custa pouco; aprender com o erro vale muito."', ref: '' },
    { texto: '"A sala de aula que você quer começa na mesa de estudos."', ref: '' },
    { texto: '"Ler com atenção é metade do acerto."', ref: '' },
    { texto: '"Na dúvida, respire; no certo ou errado, a calma também pontua."', ref: '' },
    { texto: '"Descanso também faz parte do plano."', ref: '' }
  ],

  cores: {
    escuro: { '--hr-acento': '#fbbf24', '--hr-acento-bg': 'rgba(251,191,36,.10)' },
    claro: { '--hr-acento': '#fbbf24', '--hr-acento-bg': 'rgba(251,191,36,.10)' }
  },

  // Enviadas pelo cliente: símbolo do Governo de Brasília (barra lateral), Congresso Nacional (herói) e 4 fotos de família (mural).
  imagens: {
    perfil: 'img/logo-brasilia.jpg', perfilTipo: 'logo',
    banner: 'img/banner-lateral.jpg', veuBanner: 0.12,
    fundoCabecalho: 'img/heroi-brasilia.jpg', veuCabecalho: 0.76,
    mural: ['img/familia-1.jpg', 'img/familia-2.jpg', 'img/familia-3.jpg', 'img/familia-4.jpg']
  }
};
