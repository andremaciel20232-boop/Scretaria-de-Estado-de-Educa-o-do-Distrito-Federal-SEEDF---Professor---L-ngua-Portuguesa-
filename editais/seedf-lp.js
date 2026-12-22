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
    {
      id: "portugues_basico", nome: "Língua Portuguesa (básicos)", curto: "Português", cor: "#7c3aed",
      capa: { grad: ["#7c3aed","#4c1d95"], icone: "fa-feather-pointed" },
      questoes: 14, pontosPorQuestao: 1,
      linhas: [
        "1 1. Compreensão e interpretação de textos de gêneros variados.",
        "1 2. Reconhecimento de tipos e gêneros textuais.",
        "1 3. Domínio da ortografia oficial.",
        "2 3.1. Acentuação gráfica e emprego do hífen.",
        "1 4. Domínio dos mecanismos de coesão e coerência textual.",
        "2 4.1. Emprego de elementos de referenciação, substituição e repetição, de conectores e de outros elementos de sequenciação textual.",
        "2 4.2. Emprego de tempos e modos verbais.",
        "2 4.3. Coerência e progressão textual.",
        "1 5. Domínio da estrutura morfossintática do período.",
        "2 5.1. Emprego das classes de palavras.",
        "2 5.2. Relações de coordenação entre orações e entre termos da oração.",
        "2 5.3. Relações de subordinação entre orações e entre termos da oração.",
        "2 5.4. Emprego dos sinais de pontuação.",
        "2 5.5. Concordância verbal e nominal.",
        "2 5.6. Regência verbal e nominal.",
        "2 5.7. Emprego do sinal indicativo de crase.",
        "2 5.8. Colocação dos pronomes átonos.",
        "1 6. Reescrita de frases e parágrafos do texto.",
        "2 6.1. Significação das palavras.",
        "2 6.2. Substituição de palavras ou de trechos de texto.",
        "2 6.3. Reorganização da estrutura de orações e de períodos do texto.",
        "2 6.4. Reescrita de textos de diferentes gêneros e níveis de formalidade.",
        "1 7. Figuras de linguagem: reconhecimento e efeitos de sentido no texto."
      ]
    },
    {
      id: "df_legislacao", nome: "DF e RIDE, Legislação, Mulheres, Primeiros Socorros e SEI", curto: "DF e Legislação", cor: "#0f766e",
      capa: { grad: ["#0d9488","#134e4a"], icone: "fa-building-columns" },
      questoes: 10, pontosPorQuestao: 1,
      linhas: [
        "1 1. Realidade étnica, social, histórica, geográfica, cultural, política e econômica do Distrito Federal e da Região Integrada de Desenvolvimento do Distrito Federal e Entorno (RIDE), instituída pela Lei Complementar Federal nº 94/1998 e suas alterações; e regulamentada pelo Decreto Federal nº 7.469/2011 e suas alterações.",
        "1 2. II Plano Distrital de Políticas para Mulheres, aprovado pelo Decreto Distrital nº 42.590/2021: eixos, objetivos, metas e ações.",
        "1 3. Lei Orgânica do Distrito Federal e suas alterações (Título I; Título II, Capítulo V, Seção I, e Capítulo VI; Título VI, Capítulo IV, Seção I).",
        "1 4. Lei Complementar Distrital nº 840/2011 e suas alterações (Títulos I, V, VI e VII).",
        "1 5. Lei Federal nº 11.340/2006 e suas alterações (Lei Maria da Penha).",
        "1 6. Decreto Distrital nº 44.918/2023 (Valorização das mulheres e combate ao machismo na Rede Pública de Ensino do Distrito Federal).",
        "1 7. Noções básicas de primeiros socorros no ambiente escolar.",
        "2 7.1. Segurança do local, proteção do socorrista e prevenção de acidentes.",
        "2 7.2. Reconhecimento de situações de urgência e emergência e acionamento do socorro especializado.",
        "2 7.3. Cuidados iniciais em casos de engasgo, sangramento, fratura, queimadura, desmaio, convulsão e intoxicação.",
        "2 7.4. Reconhecimento de parada cardiorrespiratória e noções de ressuscitação cardiopulmonar.",
        "2 7.5. Particularidades do atendimento a lactentes, crianças, adolescentes e adultos no ambiente escolar.",
        "1 8. Noções de utilização do Sistema Eletrônico de Informações (SEI), versão 4.0 (Manual SEI-USAR 4.0, da Secretaria de Estado de Economia do Distrito Federal)."
      ]
    },
    {
      id: "normas_carreira", nome: "Normas da Carreira e da Educação Básica", curto: "Normas", cor: "#a16207",
      capa: { grad: ["#ca8a04","#713f12"], icone: "fa-file-contract" },
      questoes: 6, pontosPorQuestao: 1,
      linhas: [
        "1 1. Lei Distrital nº 5.105/2013 e suas alterações (Capítulos I, II e III).",
        "1 2. Resolução CEDF nº 2/2023 e suas alterações (Títulos IV, V e VIII).",
        "1 3. Diretrizes Curriculares Nacionais Gerais para a Educação Básica (Resolução CNE/CEB nº 4/2010).",
        "1 4. Diretrizes Curriculares Nacionais para a Educação Infantil (Resolução CNE/CEB nº 5/2009).",
        "1 5. Diretrizes Curriculares Nacionais para o Ensino Fundamental de nove anos (Resolução CNE/CEB nº 7/2010).",
        "1 6. Diretrizes Curriculares Nacionais para o Ensino Médio (Resolução CNE/CEB nº 2/2024 e suas alterações).",
        "1 7. Diretrizes Operacionais Nacionais para a Educação de Jovens e Adultos (Resolução CNE/CEB nº 3/2025, alterada pela Resolução CNE/CEB nº 6/2025, e demais alterações)."
      ]
    },
    {
      id: "educacao_especial", nome: "Educação Especial na Perspectiva Inclusiva", curto: "Ed. Especial", cor: "#0369a1",
      capa: { grad: ["#0284c7","#0c4a6e"], icone: "fa-hand-holding-heart" },
      questoes: 24, pontosPorQuestao: 1,
      linhas: [
        "1 1. Fundamentos da educação inclusiva.",
        "2 1.1. Trajetória histórica da educação especial: exclusão, segregação, integração e inclusão.",
        "2 1.2. Educação inclusiva como direito humano e responsabilidade institucional.",
        "2 1.3. Educação especial como modalidade transversal aos níveis, às etapas e às modalidades de educação e ensino.",
        "2 1.4. Igualdade de oportunidades, equidade e respeito às diferenças.",
        "2 1.5. Acesso, permanência, participação e aprendizagem dos estudantes.",
        "2 1.6. Contribuição da Declaração de Salamanca para a consolidação dos princípios da educação inclusiva e da escolarização com respeito às necessidades educacionais individuais.",
        "2 1.7. Capacitismo, discriminação e práticas de exclusão no ambiente educacional.",
        "1 2. Público da educação especial e necessidades de apoio.",
        "2 2.1. Estudantes com deficiência, com transtorno do espectro autista e com altas habilidades ou superdotação.",
        "2 2.2. Noções sobre deficiência física, intelectual, visual, auditiva, surdocegueira e deficiência múltipla: diversidade de características, identificação de barreiras e necessidades de acessibilidade no contexto escolar.",
        "2 2.3. Transtorno do espectro autista: diversidade de características e necessidades de apoio à comunicação, à interação, à participação e à aprendizagem.",
        "2 2.4. Altas habilidades ou superdotação: reconhecimento de potencialidades, diversidade de manifestações e necessidades educacionais.",
        "2 2.5. Noções de dupla excepcionalidade.",
        "2 2.6. Distinções entre deficiência, dificuldades de aprendizagem, transtornos funcionais específicos e transtorno do déficit de atenção com hiperatividade.",
        "2 2.7. Observação de necessidades educacionais, acolhimento e encaminhamento aos profissionais e serviços responsáveis, respeitadas as atribuições de cada profissional.",
        "1 3. Acessibilidade e eliminação de barreiras.",
        "2 3.1. Barreiras arquitetônicas, urbanísticas, nos transportes, nas comunicações e na informação, atitudinais e tecnológicas e suas repercussões na vida escolar.",
        "2 3.2. Acessibilidade dos espaços, dos serviços, dos materiais e das atividades escolares.",
        "2 3.3. Desenho universal, adaptações razoáveis e noções de desenho universal para a aprendizagem.",
        "2 3.4. Tecnologia assistiva: conceitos, finalidades e exemplos de utilização no ambiente educacional.",
        "2 3.5. Noções sobre recursos de comunicação aumentativa e alternativa, Língua Brasileira de Sinais, Sistema Braille, audiodescrição e materiais em formatos acessíveis.",
        "2 3.6. Acolhimento, comunicação acessível e atendimento respeitoso aos estudantes e às famílias.",
        "2 3.7. Autonomia, participação e respeito às escolhas e às formas de expressão dos estudantes.",
        "1 4. Atendimento educacional especializado e planejamento individualizado.",
        "2 4.1. Atendimento Educacional Especializado (AEE): finalidade, público, organização e articulação com a escolarização.",
        "2 4.2. Caráter complementar ou suplementar do AEE.",
        "2 4.3. Salas de recursos e outros espaços de atendimento: funções e articulação com a unidade escolar.",
        "2 4.4. Estudo de caso: finalidade educacional, identificação de barreiras, potencialidades e necessidades de apoio.",
        "2 4.5. Plano de Atendimento Educacional Especializado (PAEE) e Plano Educacional Individualizado (PEI): finalidades, distinções, articulação, acompanhamento e atualização.",
        "2 4.6. Noções de acessibilidade curricular, adequações e adaptações pedagógicas e avaliativas.",
        "2 4.7. Participação do estudante e da família no planejamento e no acompanhamento dos apoios.",
        "2 4.8. Garantia de matrícula, escolarização e atendimento educacional especializado e regras relativas à exigência de diagnóstico e de documentação de saúde.",
        "1 5. Responsabilidades institucionais e trabalho colaborativo.",
        "2 5.1. Responsabilidades da gestão escolar, dos professores, dos profissionais do AEE e dos demais servidores na promoção da inclusão.",
        "2 5.2. Profissional de apoio escolar: funções e limites de atuação. Oferta de tradutor e intérprete de Libras e de guia-intérprete conforme as necessidades de acessibilidade dos estudantes.",
        "2 5.3. Distinção entre atribuições docentes, apoio escolar e atendimento clínico ou terapêutico.",
        "2 5.4. Colaboração entre equipes pedagógicas, administrativas e de apoio.",
        "2 5.5. Articulação entre educação, saúde, assistência social e rede de proteção.",
        "2 5.6. Comunicação com as famílias, registro de informações e encaminhamento de demandas.",
        "2 5.7. Privacidade, sigilo e proteção das informações pessoais dos estudantes.",
        "2 5.8. Prevenção e enfrentamento da discriminação, do capacitismo, da violência e da intimidação sistemática (bullying) contra estudantes que integram o público da educação especial.",
        "1 6. Inclusão nas etapas e modalidades da educação básica.",
        "2 6.1. Acolhimento e apoio à participação dos estudantes nas diferentes etapas e modalidades.",
        "2 6.2. Noções sobre atenção e educação precoce.",
        "2 6.3. Continuidade dos apoios nas transições entre etapas, turmas e unidades escolares.",
        "2 6.4. Educação de jovens e adultos na perspectiva inclusiva: aprendizagem ao longo da vida, autonomia, participação social e acesso ao mundo do trabalho.",
        "2 6.5. Educação bilíngue de surdos: reconhecimento das especificidades linguísticas e culturais.",
        "2 6.6. Organização da educação especial no sistema de ensino do Distrito Federal: matrícula, permanência, serviços, apoios e articulação entre os atendimentos.",
        "1 7. Legislações, normas e documentos de referência.",
        "2 7.1. Declaração de Salamanca, de 1994 (princípios da educação inclusiva e da escolarização com respeito às necessidades individuais).",
        "2 7.2. Lei Federal nº 13.146/2015 e suas alterações (Lei Brasileira de Inclusão da Pessoa com Deficiência).",
        "2 7.3. Decreto Federal nº 12.686/2025, com as alterações do Decreto Federal nº 12.773/2025 (Política Nacional de Educação Especial Inclusiva-PNEEI).",
        "2 7.4. Portaria MEC nº 421/2026 e suas alterações (Política Nacional de Educação Especial Inclusiva e Rede Nacional de Educação Especial Inclusiva).",
        "2 7.5. Resolução CNE/CEB nº 4/2009 (Diretrizes Operacionais para o Atendimento Educacional Especializado na Educação Básica, modalidade Educação Especial).",
        "2 7.6. Resolução CEDF nº 3/2023 (Educação Especial no sistema de ensino do Distrito Federal).",
        "2 7.7. Currículo em Movimento da Educação Básica (caderno Educação Especial, SEEDF, 2014).",
        "2 7.8. Orientações pedagógicas da Educação Especial (2010).",
        "2 7.9. Lei Federal nº 12.764/2012 e suas alterações (Política Nacional de Proteção dos Direitos da Pessoa com Transtorno do Espectro Autista).",
        "2 7.10. Lei Federal nº 15.436/2026 (Política Nacional para Estudantes com Altas Habilidades ou Superdotação).",
        "2 7.11. Lei Federal nº 14.254/2021 (acompanhamento integral de educandos com dislexia, transtorno do déficit de atenção com hiperatividade ou outro transtorno de aprendizagem).",
        "2 7.12. Lei Federal nº 13.185/2015 (Programa de Combate à Intimidação Sistemática).",
        "2 7.13. Lei Federal nº 13.709/2018 e suas alterações (Lei Geral de Proteção de Dados Pessoais: arts. 5º, 6º, 7º, 11, 14, 23, 26, 46 e 47, aplicados ao tratamento de informações pessoais dos estudantes)."
      ]
    },
    {
      id: "equidade", nome: "Equidade, Diversidade e Direitos Humanos", curto: "Equidade e DH", cor: "#be185d",
      capa: { grad: ["#db2777","#831843"], icone: "fa-scale-balanced" },
      questoes: 16, pontosPorQuestao: 1,
      linhas: [
        "1 1. Educação em direitos humanos.",
        "2 1.1. Dignidade humana, igualdade de direitos, reconhecimento e valorização das diferenças e das diversidades.",
        "2 1.2. Educação em direitos humanos como prática transversal à organização e às relações escolares.",
        "2 1.3. Respeito à diversidade étnico-racial, cultural, religiosa, linguística, geracional, de gênero e de orientação sexual.",
        "2 1.4. Laicidade do Estado e respeito à liberdade de consciência e de crença.",
        "2 1.5. Convivência democrática, participação e cultura de paz.",
        "2 1.6. Responsabilidade dos profissionais da educação na prevenção e no enfrentamento de discriminações e violações de direitos.",
        "1 2. Educação para as relações étnico-raciais.",
        "2 2.1. Educação antirracista e enfrentamento do racismo nas relações e nas práticas institucionais.",
        "2 2.2. Valorização da história e das culturas africanas, afro-brasileiras e indígenas.",
        "2 2.3. Reconhecimento das identidades, dos conhecimentos e das formas de organização dos povos indígenas e das comunidades quilombolas.",
        "2 2.4. Igualdade de oportunidades e enfrentamento das desigualdades étnico-raciais na educação.",
        "2 2.5. Princípios de acolhimento, acesso e permanência de estudantes indígenas na rede pública de ensino do Distrito Federal.",
        "2 2.6. Finalidades, diretrizes e objetivos da Política Nacional de Equidade, Educação para as Relações Étnico-Raciais e Educação Escolar Quilombola (PNEERQ).",
        "1 3. Acolhimento e inclusão intercultural.",
        "2 3.1. Acolhimento de estudantes migrantes, refugiados, apátridas e solicitantes de refúgio.",
        "2 3.2. Respeito às diferenças culturais e linguísticas e enfrentamento da xenofobia.",
        "2 3.3. Comunicação com estudantes e famílias e articulação com os serviços de apoio.",
        "2 3.4. Direito à matrícula e à permanência escolar.",
        "2 3.5. Política distrital de proteção e direito de matrícula de crianças migrantes, refugiadas, apátridas e solicitantes de refúgio abrangidas pela Lei Distrital nº 7.395/2024.",
        "1 4. Equidade de gênero e prevenção de violências.",
        "2 4.1. Promoção da igualdade e do respeito nas relações escolares.",
        "2 4.2. Prevenção e enfrentamento do sexismo, do machismo e da LGBTfobia.",
        "2 4.3. Educação para a prevenção da violência contra as mulheres.",
        "2 4.4. Inserção transversal de conteúdos relativos à Lei Maria da Penha na educação básica da rede pública de ensino do Distrito Federal.",
        "2 4.5. Acolhimento de pessoas em situação de discriminação ou violência no contexto escolar. Proteção de crianças e adolescentes vítimas ou testemunhas de violência: respeito à intimidade, dever de comunicação aos órgãos competentes e articulação com a rede de proteção.",
        "1 5. Legislação, normas e documentos de referência.",
        "2 5.1. Constituição Federal de 1988 (art. 5º).",
        "2 5.2. Resolução CNE/CP nº 1/2012 (Diretrizes Nacionais para a Educação em Direitos Humanos).",
        "2 5.3. Resolução CNE/CP nº 1/2004 (Diretrizes Curriculares Nacionais para a Educação das Relações Étnico-Raciais e para o Ensino de História e Cultura Afro-Brasileira e Africana) e respectivo Plano Nacional de Implementação (MEC/SECADI, 2013).",
        "2 5.4. Portaria MEC nº 470/2024, com as alterações da Portaria MEC nº 1.082/2024 (Política Nacional de Equidade, Educação para as Relações Étnico-Raciais e Educação Escolar Quilombola).",
        "2 5.5. Lei Distrital nº 5.816/2017 (prioridade de matrícula de crianças indígenas e garantia de permanência dos estudantes beneficiados na rede pública de ensino do Distrito Federal).",
        "2 5.6. Portaria SEEDF nº 279/2018 (Política de Acolhimento e Atendimento de Estudantes Indígenas na Rede Pública de Ensino do Distrito Federal).",
        "2 5.7. Lei Distrital nº 7.540/2024 (diretrizes para instituição da Política Distrital para a População Imigrante no Distrito Federal).",
        "2 5.8. Lei Distrital nº 7.395/2024 (Política Distrital de Proteção e Direito de Matrícula de Crianças Migrantes, Refugiadas, Apátridas e Solicitantes de Refúgio).",
        "2 5.9. Portaria SEEDF nº 94/2025 (Política de Acolhimento a Migrantes Internacionais Falantes de Outras Línguas na Rede Pública de Ensino do Distrito Federal).",
        "2 5.10. Lei Distrital nº 6.367/2019 e Decreto Distrital nº 47.495/2025 (ensino de noções básicas sobre a Lei Maria da Penha como conteúdo transversal do currículo nas escolas públicas do Distrito Federal).",
        "2 5.11. Lei Distrital nº 4.374/2009, com a redação dada pela Lei Distrital nº 6.053/2017 (Dia de Combate à LGBTfobia no Distrito Federal).",
        "2 5.12. Lei Federal nº 13.431/2017 e suas alterações (proteção de crianças e adolescentes vítimas ou testemunhas de violência)."
      ]
    },
    {
      id: "fundamentos_legais", nome: "Fundamentos Legais e Políticas Educacionais", curto: "Fund. Legais", cor: "#b45309",
      capa: { grad: ["#d97706","#78350f"], icone: "fa-gavel" },
      questoes: 10, pontosPorQuestao: 1,
      linhas: [
        "1 1. Constituição Federal de 1988 e suas alterações (Título VIII, Capítulo III, Seção I).",
        "1 2. Lei de Diretrizes e Bases da Educação Nacional (Lei Federal nº 9.394/1996 e suas alterações: Títulos I a IV; Título V, Capítulos I, II, III, V e V-A; Títulos VI a VIII).",
        "1 3. Estatuto da Criança e do Adolescente (Lei Federal nº 8.069/1990 e suas alterações: Livro I: Título I; Título II, Capítulo I, Capítulo II, e Capítulo IV; Título III, Capítulo I. Livro II: Título II; Título IV; Título V).",
        "1 4. Gestão democrática da educação básica na rede pública de ensino do Distrito Federal (Lei Distrital nº 4.751/2012 e suas alterações: Capítulo I; Capítulo II; Capítulo III; Capítulo IV).",
        "1 5. Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei Federal nº 13.146/2015 e suas alterações: Livro I, Título II, Capítulo IV).",
        "1 6. Resolução CEDF nº 2/2023 e suas alterações (Títulos I, II, III e VII, relativos à educação e ao sistema de ensino do Distrito Federal, à educação básica, à organização geral das instituições educacionais e aos profissionais da educação).",
        "1 7. Lei Henry Borel: prevenção e enfrentamento da violência doméstica e familiar contra a criança e o adolescente (Lei Federal nº 14.344/2022 e suas alterações).",
        "1 8. Plano Nacional de Educação-PNE (Lei Federal nº 15.388/2026: Capítulos I a VI e Anexo I).",
        "1 9. Pacto Nacional pela Recomposição das Aprendizagens (Decreto Federal nº 12.391/2025 e suas alterações)."
      ]
    },
    {
      id: "praticas_pedagogicas", nome: "Fundamentos e Práticas Pedagógicas", curto: "Pedagogia", cor: "#4d7c0f",
      capa: { grad: ["#65a30d","#365314"], icone: "fa-brain" },
      questoes: 10, pontosPorQuestao: 1,
      linhas: [
        "1 1. Educação e sociedade: função social da escola pública e tendências pedagógicas na prática escolar.",
        "1 2. Planejamento e organização do trabalho pedagógico: concepções, níveis, planejamento participativo e articulação entre os planos da escola, do ensino e da aula.",
        "1 3. Projeto político-pedagógico: construção coletiva, implementação e avaliação. Gestão democrática e participação da comunidade escolar.",
        "1 4. Currículo: relações entre o proposto e a prática; articulação entre a Base Nacional Comum Curricular e o currículo escolar; interdisciplinaridade e transversalidade. Currículo em Movimento da Educação Básica — Pressupostos Teóricos: seção 2.3 Pedagogia Histórico-Crítica e Psicologia Histórico-Cultural: base teórico-metodológica; seção 3.1 Princípios epistemológicos.",
        "1 5. Didática e processos de ensino e de aprendizagem: objetivos, conteúdos, métodos, estratégias e recursos didáticos. Mediação pedagógica e relação professor-estudante.",
        "1 6. Avaliação educacional: funções diagnóstica, formativa e somativa; instrumentos e critérios; recuperação e recomposição das aprendizagens. Relações entre avaliação da aprendizagem, institucional e em larga escala.",
        "1 7. Trabalho pedagógico coletivo: coordenação pedagógica, formação continuada e articulação entre professores, orientação educacional e demais profissionais da escola. Compromisso social e ético dos profissionais do Magistério Público.",
        "1 8. Educação integral, Educação do Campo e Educação de Jovens e Adultos: concepções e especificidades pedagógicas.",
        "1 9. Educação ambiental e sustentabilidade: abordagem transversal e articulação com a realidade da comunidade escolar.",
        "1 10. Tecnologias digitais na educação: uso pedagógico, leitura crítica das mídias e utilização ética e responsável de informações e recursos digitais."
      ]
    },
    {
      id: "portugues_cargo", nome: "Língua Portuguesa · Conhecimentos do cargo 26", curto: "LP (cargo)", cor: "#1d4ed8",
      capa: { grad: ["#2563eb","#1e3a8a"], icone: "fa-briefcase" },
      questoes: 30, pontosPorQuestao: 1,
      linhas: [
        "1 1. Fonética e Fonologia.",
        "2 1.1. Relação entre fonema e letra.",
        "2 1.2. Encontros vocálicos e consonantais, dígrafos.",
        "2 1.3. Acentuação gráfica e tônica: regras do Acordo Ortográfico da Língua Portuguesa.",
        "2 1.4. Separação silábica e translineação.",
        "1 2. Ortografia e Pontuação.",
        "2 2.1. Ortografia oficial: regras atualizadas, uso do hífen, grafia de palavras.",
        "2 2.2. Emprego dos sinais de pontuação: valor sintático e semântico.",
        "2 2.3. Efeitos de sentido provocados pela pontuação.",
        "1 3. Morfologia.",
        "2 3.1. Estrutura e formação de palavras: radicais, afixos, desinências, vogal temática.",
        "2 3.2. Processos de formação de palavras.",
        "2 3.3. Classes de palavras: características morfológicas e sintáticas, flexão e emprego.",
        "1 4. Sintaxe.",
        "2 4.1. Termos essenciais, integrantes e acessórios da oração.",
        "2 4.2. Frase, oração e período: distinções e classificações.",
        "2 4.3. Período simples: análise morfossintática.",
        "2 4.4. Período composto por coordenação: tipos e relações semânticas.",
        "2 4.5. Período composto por subordinação: orações subordinadas substantivas, adjetivas e adverbiais.",
        "2 4.6. Concordância verbal e nominal.",
        "2 4.7. Regência verbal e nominal.",
        "2 4.8. Colocação pronominal.",
        "1 5. Semântica.",
        "2 5.1. Relações semânticas: sinonímia, antonímia, homonímia, paronímia, polissemia e ambiguidade.",
        "2 5.2. Conotação e denotação.",
        "2 5.3. Variação linguística: aspectos históricos, regionais, sociais e situacionais.",
        "2 5.4. Ambiguidades e implicações no uso da linguagem.",
        "1 6. Linguagem e Estilística.",
        "2 6.1. Funções da linguagem.",
        "2 6.2. Figuras de linguagem.",
        "2 6.3. Variação e usos da linguagem: registros formal e informal; gírias, jargões, regionalismos e estrangeirismos.",
        "2 6.4. Noções de estilística: escolha lexical, construção sintática, efeitos de sentido.",
        "1 7. Leitura, Produção Textual e Análise Discursiva.",
        "2 7.1. Coesão e coerência textual: referenciação, substituição, elipse, conectores, progressão temática.",
        "2 7.2. Tipologia textual.",
        "2 7.3. Gêneros textuais.",
        "2 7.4. Leitura crítica e interpretação de textos verbais e não verbais.",
        "2 7.5. Reescrita e reformulação de textos.",
        "2 7.6. Multiletramentos, semiótica e multimodalidade.",
        "2 7.7. Leitura e produção de textos em diferentes níveis de formalidade e contextos de uso.",
        "1 8. Literatura: teoria, história e ensino.",
        "2 8.1. Conceito de literatura e funções da arte literária: literatura como manifestação estética da linguagem, experiência humana e construção simbólica; função artística, cognitiva, social, cultural, política e formativa da literatura.",
        "2 8.2. Teoria dos gêneros literários: lírico, narrativo (ou épico) e dramático, suas características estruturais, temáticas e estilísticas.",
        "2 8.3. Estilos de época e movimentos literários na história da literatura brasileira: literatura de tradição oral e literatura colonial (manifestações indígenas, jesuíticas e barrocas); Arcadismo (Neoclassicismo); Romantismo (três gerações e construção da identidade nacional); Realismo e Naturalismo; Parnasianismo; Simbolismo; Pré-Modernismo; Modernismo (Primeira, Segunda e Terceira Fases); tendências contemporâneas (pós-modernismo, literatura marginal e periférica, literatura afro-brasileira, indígena, regionalismos e outras vozes emergentes).",
        "2 8.4. Literatura brasileira: principais autores, obras e temas representativos de cada período histórico e estilo literário.",
        "2 8.5. Relações entre literatura, cultura e sociedade: literatura como instrumento de construção de identidades, memória coletiva, crítica social e representação das diversidades culturais e étnicas.",
        "2 8.6. Metodologias e práticas de leitura literária na Educação Básica: mediação da leitura estética e crítica; formação do leitor literário.",
        "1 9. Ensino da Língua Portuguesa.",
        "2 9.1. Práticas pedagógicas e organização do trabalho pedagógico no ensino de Língua Portuguesa.",
        "2 9.2. Planejamento de atividades de leitura e escuta, oralidade, produção de textos e análise linguística/semiótica, articuladas à formação do leitor literário.",
        "2 9.3. Ensino e aprendizagem da produção textual: planejamento, escrita, revisão e reescrita; gêneros textuais diversos e suas funções sociais; adequação à norma-padrão e à situação comunicativa; coesão, coerência textual e progressão temática.",
        "2 9.4. Ensino da leitura e da escuta ativa: estratégias de leitura; leitura de textos verbais, não verbais e multimodais; formação de leitores competentes, críticos e autônomos.",
        "2 9.5. Ensino da gramática em contextos de uso: abordagem reflexiva da gramática integrada à leitura e à produção textual; análise linguística como instrumento para compreensão e aperfeiçoamento da escrita; ensino de aspectos morfossintáticos, semânticos e ortográficos com base em situações reais de comunicação.",
        "2 9.6. Metodologias e abordagens para o ensino de Língua Portuguesa: ensino por projetos, sequências didáticas e atividades contextualizadas; uso de metodologias ativas, oficinas de leitura e escrita; incorporação de recursos digitais e tecnologias educacionais.",
        "2 9.7. Avaliação para as aprendizagens em Língua Portuguesa: avaliação diagnóstica, formativa e somativa; diversificação de procedimentos e instrumentos avaliativos.",
        "2 9.8. Integração do ensino de Língua Portuguesa com os demais componentes da área de Linguagens e suas Tecnologias no Ensino Médio.",
        "2 9.9. A língua portuguesa como instrumento de comunicação, de acesso ao conhecimento, de exercício da cidadania e de desenvolvimento dos letramentos e multiletramentos.",
        "1 10. Competências e habilidades da Base Nacional Comum Curricular (BNCC) para Língua Portuguesa no Ensino Fundamental e da área de Linguagens e suas Tecnologias no Ensino Médio relacionadas ao ensino de Língua Portuguesa, incluindo as habilidades específicas desse componente.",
        "1 11. Objetivos de aprendizagem do Currículo em Movimento do Distrito Federal para o componente curricular de Língua Portuguesa no Ensino Fundamental e no Ensino Médio."
      ]
    }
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
