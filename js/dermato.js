(function () {
  'use strict';

  var CONDITIONS = [
    {
      id: 'pediculose',
      title: 'Pediculose',
      subtitle: 'Infestação por piolhos (couro cabeludo)',
      keywords: [
        'piolho', 'lendea', 'lendeas', 'coceira', 'prurido', 'couro cabeludo',
        'cabelo', 'infestacao', 'parasitose', 'nuca', 'atras da orelha', 'permetrina', 'escola'
      ],
      sinais: [
        'Prurido intenso no couro cabeludo, mais acentuado na região retroauricular e na nuca.',
        'Visualização de parasitas adultos vivos ou lêndeas aderidas firmemente à haste capilar (próximas ao couro cabeludo).',
        'Pode haver escoriações por coçadura e, ocasionalmente, sinais de infecção secundária.'
      ],
      enfermagem: [
        'Orientações ambientais: lavar roupas, roupas de cama, toalhas e bonés utilizados recentemente em água quente (ou ensacar por alguns dias se não laváveis).',
        'Higienizar e/ou trocar pentes e escovas; orientar não compartilhar objetos de uso pessoal.',
        'Orientar passagem de pente fino regularmente para remoção mecânica das lêndeas.',
        'Realizar verificação de contatos domiciliares e escolares próximos; tratar apenas os infestados.'
      ],
      encaminhamento: [
        'Sinais de infecção bacteriana secundária (crostas melicéricas, secreção purulenta, calor/rubor local ou febre).',
        'Presença de linfonodomegalias cervicais ou retroauriculares dolorosas/persistentes.',
        'Falha terapêutica após tratamento adequado e revisão da adesão/ambiente, ou dúvida diagnóstica.'
      ],
      tratamento: [
        'Permetrina 1% tópica (loção/xampu) aplicada nos cabelos conforme protocolo municipal, com reaplicação para controle de lêndeas eclodidas.',
        'Contraindicação: não usar permetrina em crianças menores de 2 meses de idade.'
      ]
    },
    {
      id: 'escabiose',
      title: 'Escabiose',
      subtitle: 'Sarna humana (Sarcoptes scabiei)',
      keywords: [
        'sarna', 'escabiose', 'coceira noturna', 'prurido noturno', 'interdigital',
        'punho', 'axila', 'genital', 'permetrina', 'ivermectina', 'contatos', 'familia', 'surto'
      ],
      sinais: [
        'Prurido intenso, classicamente com piora noturna.',
        'Pápulas eritematosas, escoriações e túneis/sulcos lineares finos em espaços interdigitais, punhos, axilas, região periumbilical, nádegas, genitália e mamas (em lactentes pode acometer palmas, plantas e couro cabeludo).',
        'Frequentemente há relato de prurido semelhante em contatos domiciliares.'
      ],
      enfermagem: [
        'Cuidados ambientais: lavar roupas pessoais, roupas de cama e toalhas em água quente ou isolar em saco plástico fechado por pelo menos 3 dias.',
        'Tratamento simultâneo de todos os contatos domiciliares próximos (mesmo assintomáticos) no mesmo período para evitar reinfestação.',
        'Explicar que o prurido pode persistir por algumas semanas após erradicação (reação de hipersensibilidade) e não indica necessariamente falha imediata.',
        'Orientar unhas curtas e limpas para reduzir escoriações e risco de infecção secundária.'
      ],
      encaminhamento: [
        'Suspeita de sarna crostosa (norueguesa), lesões extensas ou pacientes imunossuprimidos.',
        'Infecção bacteriana secundária (impetiginização, celulite, febre ou dor intensa).',
        'Lactentes menores de 2 meses, gestantes/lactantes com necessidade de ajuste terapêutico ou persistência dos sinais após tratamento correto.'
      ],
      tratamento: [
        'Permetrina 5% tópica (loção/creme): aplicar do pescoço para baixo (em lactentes/crianças pequenas conforme orientação clínica) à noite e retirar na manhã seguinte; repetir conforme protocolo (em geral após 7 dias). Não usar em menores de 2 meses.',
        'Opção sistêmica (quando indicada): Ivermectina 6 mg via oral em dose única, com possível repetição conforme protocolo municipal.'
      ],
      ivermectina: {
        rows: [
          { weight: '15–24 kg', dose: '½ cp' },
          { weight: '25–35 kg', dose: '1 cp' },
          { weight: '36–45 kg', dose: '1½ cp' },
          { weight: '51–65 kg', dose: '2 cp' },
          { weight: '66–79 kg', dose: '2½ cp' },
          { weight: '> 80 kg', dose: '200 mcg/kg' }
        ],
        warning: 'Atenção: não usar ivermectina em crianças < 5 anos, peso < 15 kg ou gestantes.',
        note: 'Nota clínica: para a faixa de 46–50 kg (não listada na tabela rápida), confirmar a dose individualmente (~200 mcg/kg) com o médico ou protocolo vigente.'
      }
    },
    {
      id: 'impetigo',
      title: 'Impetigo',
      subtitle: 'Infecção bacteriana superficial da pele',
      keywords: [
        'impetigo', 'ferida com casca', 'crosta melicerica', 'crosta amarelada', 'bolha',
        'bolhoso', 'infeccao superficial', 'bacteria', 'crianca', 'rosto', 'nariz', 'boca', 'contagioso'
      ],
      sinais: [
        'Infecção bacteriana superficial, frequentemente em face (região perioral e perinasal) e extremidades.',
        'Forma crostosa: vesículas/pústulas que evoluem para crostas amareladas espessas ("cor de mel" / melicéricas).',
        'Forma bolhosa: bolhas flácidas que se rompem facilmente deixando área erodida brilhante e colarete descamativo.'
      ],
      enfermagem: [
        'Orientar limpeza suave das lesões 2x/dia com água e sabão neutro, removendo delicadamente as crostas soltas após amolecimento.',
        'Orientar lavagem frequente das mãos, unhas curtas e não compartilhar toalhas, roupas ou fronhas para evitar autoinoculação e transmissão.',
        'Cobrir lesões drenantes quando necessário para reduzir disseminação em domicílio/creche/escola.'
      ],
      encaminhamento: [
        'Encaminhar para avaliação médica para definição de antibioticoterapia tópica ou sistêmica.',
        'Priorizar avaliação médica se lesões extensas ou múltiplas, acometimento sistêmico (febre, prostração), lactentes pequenos, imunossupressão ou suspeita de celulite/erisipela associada.'
      ],
      tratamento: [
        'Limpeza local 2x/dia associada a encaminhamento para avaliação médica e prescrição antibiótica conforme extensão, idade e protocolo municipal.'
      ]
    },
    {
      id: 'dermatite-candidiase-fraldas',
      title: 'Dermatite e Candidíase de fraldas',
      subtitle: 'Diferenciação clínica na área coberta pela fralda',
      keywords: [
        'assadura', 'fralda', 'fraldas', 'dermatite de fralda', 'candidiase', 'candida',
        'fungo', 'satelite', 'lesoes satelites', 'pregas', 'dobras', 'bebe', 'lactente', 'idoso', 'incontinencia'
      ],
      sinais: [
        'Dermatite de fraldas (irritativa): eritema brilhante confluente nas áreas convexas em contato direto com a fralda (glúteos, abdome inferior, coxas), geralmente poupando as pregas/dobras cutâneas.',
        'Candidíase de fraldas: eritema vivo mais intenso com acometimento típico das pregas cutâneas e presença de lesões satélites (pápulas ou pústulas fora da placa principal).'
      ],
      enfermagem: [
        'Trocas frequentes de fraldas, mantendo a região limpa e seca; sempre que possível, permitir períodos sem fralda para arejamento.',
        'Higienizar delicadamente com água morna e algodão/pano macio, evitando lenços umedecidos com álcool ou fragrância e sabonetes agressivos.',
        'Secar por leves toques (sem friccionar) e aplicar camada protetora/barreira conforme orientação da equipe.'
      ],
      encaminhamento: [
        'Presença de lesões satélites/pregas acometidas sugerindo candidíase (para avaliação e prescrição antifúngica quando não resolvida por cuidados locais).',
        'Erosões/ulcerações profundas, sinais de infecção bacteriana secundária (pus, crostas melicéricas, febre) ou refratariedade aos cuidados adequados.',
        'Lesões extensas fora da área da fralda ou recorrência frequente.'
      ],
      tratamento: [
        'Dermatite irritativa: reforço de cuidados de barreira, higiene suave e redução do tempo de umidade/contato com urina e fezes.',
        'Candidíase de fraldas: manter medidas de higiene e secagem e definir tratamento antifúngico tópico conforme protocolo municipal após avaliação clínica.'
      ]
    },
    {
      id: 'pitiriase-rosea',
      title: 'Pitiríase rósea',
      subtitle: 'Erupção papuloescamosa autolimitada',
      keywords: [
        'pitiriase', 'pitiriase rosea', 'placa mae', 'medalhao', 'arvore de natal',
        'manchas', 'descamacao', 'prurido', 'coceira', 'tronco', 'dexametasona', 'loratadina'
      ],
      sinais: [
        'Frequentemente inicia com placa única maior ("placa-mãe" ou medalhão heráldico): ovalada, eritemato-descamativa, com colarete fino central.',
        'Após dias a semanas, surgem lesões menores semelhantes no tronco e raiz dos membros, alinhadas às linhas de clivagem da pele (aspecto em "árvore de Natal" no dorso).',
        'Geralmente poupa palmas e plantas; pode ser assintomática ou levemente/moderadamente pruriginosa.'
      ],
      enfermagem: [
        'Tranquilização do paciente: explicar que é uma condição benigna e autolimitada, com resolução espontânea em até 3 meses.',
        'Orientar hidratação da pele 2x/dia com emoliente/hidratante sem perfume.',
        'Evitar banhos muito quentes e sabonetes agressivos; lembrar que lesões em palmas/plantas ou evolução atípica devem ser reavaliadas (ex.: diagnóstico diferencial com sífilis secundária).'
      ],
      encaminhamento: [
        'Acometimento de palmas ou plantas, febre/mal-estar significativo ou suspeita de sífilis secundária (testar sífilis se rash extenso, recorrente ou difícil de tratar).',
        'Prurido intenso refratário ao manejo inicial, dúvida diagnóstica ou ausência de melhora/resolução após 3 meses.'
      ],
      tratamento: [
        'Sem prurido: conduta expectante + tranquilização (resolução em até 3 meses) + hidratação 2x/dia.',
        'Se prurido: dexametasona 0,1% creme 2x/dia por 2 semanas e loratadina 10 mg/dia por 5–7 dias (conforme protocolo/avaliação).'
      ]
    },
    {
      id: 'abscesso-furunculo',
      title: 'Abscesso / Furúnculo',
      subtitle: 'Infecção cutânea supurativa localizada',
      keywords: [
        'abscesso', 'furunculo', 'caroco', 'pus', 'flutuacao', 'drenagem', 'dor',
        'vermelhidao', 'paracetamol', 'dipirona', 'cefalexina', 'infeccao', 'nodulo'
      ],
      sinais: [
        'Nódulo eritematoso, quente, endurecido e doloroso (furúnculo centrado no folículo piloso; abscesso mais profundo/amplo).',
        'Pode evoluir com área central amolecida à palpação (ponto de flutuação) e drenagem espontânea de secreção purulenta.'
      ],
      enfermagem: [
        'Orientar aplicação de compressas mornas locais para auxílio no alívio da dor e maturação/drenagem.',
        'Não espremer manualmente a lesão (risco de disseminação infecciosa e piora da inflamação).',
        'Manter higiene local, cobertura limpa se houver drenagem, lavagem rigorosa das mãos e descarte adequado de curativos.'
      ],
      encaminhamento: [
        'Presença de flutuação (para avaliação de drenagem), dor intensa ou lesões em face (triângulo perigoso), área genital ou perianal.',
        'Múltiplas lesões, infecção extensa/celulite ao redor, febre/sinais sistêmicos, diabetes descompensado ou imunossupressão.'
      ],
      tratamento: [
        'Analgesia: paracetamol ou dipirona 500–1000 mg de 6/6h por até 5 dias (ajustar conforme idade, peso e contraindicações).',
        'Se houver flutuação: drenagem.',
        'Antibioticoterapia (se múltiplas lesões, infecção extensa ou imunossupressão): cefalexina 500 mg de 6/6h por 7 dias.'
      ]
    },
    {
      id: 'tinea',
      title: 'Tinea corporis / Tinea pedis',
      subtitle: 'Dermatofitoses (micoses superficiais)',
      keywords: [
        'tinea', 'tinha', 'micose', 'frieira', 'pe de atleta', 'corporis', 'pedis',
        'anel', 'borda elevada', 'clareamento central', 'fungo', 'descamacao', 'entre os dedos'
      ],
      sinais: [
        'Tinea corporis: placa anular ou policíclica com borda eritematosa elevada, descamativa (por vezes com microvesículas) e clareamento central progressivo.',
        'Tinea pedis ("frieira" / pé de atleta): maceração, fissuras, descamação e prurido principalmente nos espaços interdigitais dos pés ou região plantar.'
      ],
      enfermagem: [
        'Reforçar higiene diária com secagem cuidadosa da pele, especialmente entre os dedos dos pés e dobras cutâneas (manter seco).',
        'Não compartilhar toalhas, roupas, meias ou calçados.',
        'Preferir roupas leves/algodão e meias limpas; trocar meias úmidas e arejar calçados fechados.'
      ],
      encaminhamento: [
        'Lesões extensas, múltiplas, acometimento de couro cabeludo (tinea capitis) ou unhas (onicomicose).',
        'Sinais de infecção bacteriana secundária (celulite, dor intensa, pus), pacientes diabéticos/imunossuprimidos ou falha após tratamento tópico adequado.'
      ],
      tratamento: [
        'Medidas de higiene, manter áreas afetadas secas e evitar compartilhamento de toalhas/roupas.',
        'Antifúngico tópico ou sistêmico conforme extensão, localização e disponibilidade/protocolo municipal vigente (avaliar necessidade de prescrição médica em casos extensos ou recorrentes).'
      ]
    },
    {
      id: 'acne',
      title: 'Acne',
      subtitle: 'Acne vulgar (comedoniana e inflamatória)',
      keywords: [
        'acne', 'espinha', 'espinhas', 'cravo', 'cravos', 'comedao', 'oleosidade',
        'rosto', 'costas', 'adapaleno', 'doxiciclina', 'gravidez', 'adolescente'
      ],
      sinais: [
        'Lesões não inflamatórias: comedões abertos ("cravos pretos") e fechados ("cravos brancos").',
        'Lesões inflamatórias: pápulas eritematosas, pústulas e, nos quadros mais graves, nódulos e cistos, principalmente em face, tórax anterior e dorso.'
      ],
      enfermagem: [
        'Orientar higienização com sabão neutro 2x/dia, evitando lavagem excessiva ou esfoliação agressiva.',
        'Orientar não manipular/espremer lesões (risco de hiperpigmentação, cicatrizes e infecção secundária).',
        'Reforçar fotoproteção e uso de cosméticos/protetores não comedogênicos; explicar que a melhora tópica é gradual (semanas).'
      ],
      encaminhamento: [
        'Acne nodular/cística grave, tendência a cicatrizes ou grande impacto psicossocial.',
        'Gestantes ou mulheres com desejo reprodutivo (revisão obrigatória de contraindicações medicamentosas).',
        'Falha terapêutica após adesão adequada ao tratamento inicial.'
      ],
      tratamento: [
        'Sabão neutro 2x/dia.',
        'Adapaleno 0,1% gel 1x/noite (não usar na gravidez).',
        'Se acne inflamatória: doxiciclina 100 mg/dia (conforme avaliação médica e protocolo; evitar na gravidez).'
      ]
    },
    {
      id: 'alteracoes-umbigo-rn',
      title: 'Alterações de umbigo (RN)',
      subtitle: 'Hérnia umbilical, granuloma umbilical e sinais de alerta',
      keywords: [
        'umbigo', 'recem nascido', 'rn', 'bebe', 'hernia umbilical', 'granuloma umbilical',
        'onfalite', 'sal de cozinha', 'sal', 'secrecao', 'pus', 'odor fetido', 'vermelhidao', 'coto'
      ],
      sinais: [
        'Hérnia umbilical: abaulamento indolor na região umbilical, mais evidente ao choro ou esforço, geralmente redutível à leve compressão.',
        'Granuloma umbilical: pequena massa úmida, rosada ou avermelhada, friável, no leito do coto após sua queda, com discreta secreção serosa/amarelada sem odor fétido ou hiperemia periumbilical.',
        'Sinais de alerta (suspeita de onfalite/infecção): hiperemia e/ou edema ao redor do umbigo, calor local, dor ao toque, secreção purulenta ou odor fétido.'
      ],
      enfermagem: [
        'Orientar higiene habitual do coto/região umbilical mantendo o local limpo e seco; dobrar a borda da fralda abaixo do umbigo.',
        'Na hérnia umbilical: tranquilizar os pais quanto ao caráter benigno e contraindicar uso de moedas, faixas ou esparadrapos.',
        'No granuloma umbilical: explicar aplicação cuidadosa de sal de cozinha 2x/dia por 3 dias (protegendo a pele íntegra ao redor) e agendar reavaliação.',
        'Ensinar os sinais de alerta aos cuidadores para retorno imediato.'
      ],
      encaminhamento: [
        'Hiperemia, edema, calor local, secreção purulenta ou odor fétido (encaminhar para consulta médica / avaliação de urgência se febre ou queda do estado geral).',
        'Granuloma umbilical sem melhora após o ciclo de sal de cozinha por 3 dias.',
        'Hérnia umbilical encarcerada (endurecida, dolorosa, irredutível) ou persistente após 12 meses de vida.'
      ],
      tratamento: [
        'Hérnia umbilical: conduta expectante até 12 meses (orientar família e acompanhar na puericultura).',
        'Granuloma umbilical: tratamento com sal de cozinha 2x/dia por 3 dias e reavaliar.',
        'Sinais infecciosos (hiperemia/edema/secreção purulenta ou fétida): avaliação médica prioritária.'
      ]
    }
  ];

  var SUBSECTION_CONFIG = [
    {
      key: 'sinais',
      title: 'Sinais ao exame físico / como reconhecer',
      modifier: 'sinais',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>'
    },
    {
      key: 'enfermagem',
      title: 'Condutas e orientações de enfermagem',
      modifier: 'enfermagem',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>'
    },
    {
      key: 'encaminhamento',
      title: 'Alerta de quando encaminhar para avaliação médica',
      modifier: 'encaminhamento',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.29 3.86-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.71-3.14l-8-14a2 2 0 0 0-3.42 0Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    },
    {
      key: 'tratamento',
      title: 'Tratamento/prescrição prevista em protocolo',
      modifier: 'tratamento',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"></path><path d="m8.5 8.5 7 7"></path></svg>'
    }
  ];

  var state = {
    searchQuery: '',
    openIds: { pediculose: false }
  };

  var refs = {
    root: null,
    searchInput: null,
    clearBtn: null,
    countEl: null,
    listEl: null,
    emptyEl: null
  };

  function normalize(str) {
    if (window.PeleApp && typeof window.PeleApp.normalizeText === 'function') {
      return window.PeleApp.normalizeText(str);
    }
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildSearchIndex(condition) {
    var parts = [
      condition.title,
      condition.subtitle,
      condition.keywords.join(' '),
      condition.sinais.join(' '),
      condition.enfermagem.join(' '),
      condition.encaminhamento.join(' '),
      condition.tratamento.join(' ')
    ];
    if (condition.ivermectina) {
      parts.push('ivermectina 6 mg peso comprimido gestante 5 anos 15 kg');
    }
    return normalize(parts.join(' '));
  }

  var SEARCH_INDEX = CONDITIONS.map(buildSearchIndex);

  function getFilteredConditions() {
    var query = normalize(state.searchQuery);
    if (!query) return CONDITIONS.slice();

    var tokens = query.split(/\s+/).filter(Boolean);
    return CONDITIONS.filter(function (_, idx) {
      var haystack = SEARCH_INDEX[idx];
      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });
  }

  function renderTopAlert() {
    return (
      '<aside class="clinical-alert" role="region" aria-label="Alerta clínico prioritário">' +
        '<div class="clinical-alert-header">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="m10.29 3.86-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.71-3.14l-8-14a2 2 0 0 0-3.42 0Z"></path>' +
            '<line x1="12" y1="9" x2="12" y2="13"></line>' +
            '<line x1="12" y1="17" x2="12.01" y2="17"></line>' +
          '</svg>' +
          '<strong>Alerta clínico fixo — Sempre considerar antes de fechar conduta</strong>' +
        '</div>' +
        '<ul class="clinical-alert-list">' +
          '<li>Se <strong>rash + febre</strong>: considerar <strong>dengue, zika ou sarampo</strong>.</li>' +
          '<li>Se <strong>rash extenso/recorrente/difícil de tratar</strong>: <strong>testar para sífilis</strong>.</li>' +
          '<li>Se <strong>lesão com umbilicação central</strong> e contato/prevalência: considerar <strong>Mpox</strong>.</li>' +
        '</ul>' +
      '</aside>'
    );
  }

  function renderIvermectinaTable(data) {
    var rowsHtml = data.rows
      .map(function (row) {
        return (
          '<tr>' +
            '<td>' + escapeHtml(row.weight) + '</td>' +
            '<td><strong>' + escapeHtml(row.dose) + '</strong></td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      '<div class="dose-table-wrap">' +
        '<div class="dose-table-title">Tabela rápida — Ivermectina 6 mg (por peso)</div>' +
        '<div class="table-scroll">' +
          '<table class="dose-table">' +
            '<thead>' +
              '<tr>' +
                '<th scope="col">Peso</th>' +
                '<th scope="col">Dose (Ivermectina 6 mg)</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<p class="dose-warning" role="note">' +
          '<strong>' + escapeHtml(data.warning) + '</strong>' +
        '</p>' +
        '<p class="dose-note">' + escapeHtml(data.note) + '</p>' +
      '</div>'
    );
  }

  function renderSubsection(condition, config) {
    var items = condition[config.key] || [];
    var listHtml = items
      .map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      })
      .join('');

    var extraHtml = '';
    if (config.key === 'tratamento' && condition.ivermectina) {
      extraHtml = renderIvermectinaTable(condition.ivermectina);
    }

    return (
      '<div class="subsection subsection--' + config.modifier + '">' +
        '<h4 class="subsection-title">' +
          '<span class="subsection-icon">' + config.icon + '</span>' +
          '<span>' + escapeHtml(config.title) + '</span>' +
        '</h4>' +
        '<ul class="subsection-list">' + listHtml + '</ul>' +
        extraHtml +
      '</div>'
    );
  }

  function renderCard(condition) {
    var isOpen = Boolean(state.openIds[condition.id]);
    var panelId = 'dermato-panel-' + condition.id;
    var triggerId = 'dermato-trigger-' + condition.id;

    var subsectionsHtml = SUBSECTION_CONFIG.map(function (cfg) {
      return renderSubsection(condition, cfg);
    }).join('');

    return (
      '<article class="accordion-card' + (isOpen ? ' is-open' : '') + '" data-condition-id="' + escapeHtml(condition.id) + '">' +
        '<h3 class="accordion-heading">' +
          '<button' +
            ' type="button"' +
            ' id="' + triggerId + '"' +
            ' class="accordion-trigger"' +
            ' aria-expanded="' + (isOpen ? 'true' : 'false') + '"' +
            ' aria-controls="' + panelId + '"' +
            ' data-toggle-id="' + escapeHtml(condition.id) + '"' +
          '>' +
            '<span class="accordion-title-group">' +
              '<span class="accordion-title">' + escapeHtml(condition.title) + '</span>' +
              '<span class="accordion-subtitle">' + escapeHtml(condition.subtitle) + '</span>' +
            '</span>' +
            '<span class="accordion-chevron" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                '<polyline points="6 9 12 15 18 9"></polyline>' +
              '</svg>' +
            '</span>' +
          '</button>' +
        '</h3>' +
        '<div' +
          ' id="' + panelId + '"' +
          ' class="accordion-content"' +
          ' role="region"' +
          ' aria-labelledby="' + triggerId + '"' +
          (isOpen ? '' : ' hidden') +
        '>' +
          '<div class="accordion-body">' +
            subsectionsHtml +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderList() {
    if (!refs.listEl || !refs.countEl || !refs.emptyEl) return;

    var filtered = getFilteredConditions();
    var total = CONDITIONS.length;
    var countText = filtered.length + ' de ' + total + ' quadros encontrados';
    if (filtered.length === 1) {
      countText = '1 de ' + total + ' quadro encontrado';
    }
    refs.countEl.textContent = countText;

    if (refs.clearBtn) {
      refs.clearBtn.classList.toggle('is-hidden', !state.searchQuery);
    }

    if (filtered.length === 0) {
      refs.listEl.innerHTML = '';
      refs.emptyEl.classList.remove('is-hidden');
      return;
    }

    refs.emptyEl.classList.add('is-hidden');
    refs.listEl.innerHTML = filtered.map(renderCard).join('');
  }

  function setConditionOpen(conditionId, isOpen) {
    state.openIds[conditionId] = isOpen;
    if (!refs.listEl) return;

    var card = refs.listEl.querySelector('[data-condition-id="' + conditionId + '"]');
    if (!card) return;

    var trigger = card.querySelector('.accordion-trigger');
    var panel = card.querySelector('.accordion-content');
    card.classList.toggle('is-open', isOpen);
    if (trigger) {
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (panel) {
      panel.hidden = !isOpen;
    }
  }

  function setAllVisible(isOpen) {
    var filtered = getFilteredConditions();
    filtered.forEach(function (condition) {
      state.openIds[condition.id] = isOpen;
    });
    renderList();
  }

  function clearSearch() {
    state.searchQuery = '';
    if (refs.searchInput) {
      refs.searchInput.value = '';
      refs.searchInput.focus();
    }
    renderList();
  }

  function renderShell() {
    refs.root.innerHTML =
      renderTopAlert() +
      '<div class="dermato-toolbar card">' +
        '<div class="dermato-toolbar-top">' +
          '<div class="search-field">' +
            '<label for="dermato-search" class="sr-only">Buscar doença dermatológica ou queixa</label>' +
            '<span class="search-icon" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                '<circle cx="11" cy="11" r="7"></circle>' +
                '<path d="m20 20-3.5-3.5"></path>' +
              '</svg>' +
            '</span>' +
            '<input' +
              ' type="search"' +
              ' id="dermato-search"' +
              ' class="form-input search-input"' +
              ' placeholder="Buscar por nome ou queixa (ex.: piolho, sarna, coceira, umbigo, acne)..."' +
              ' autocomplete="off"' +
            '>' +
            '<button type="button" id="dermato-clear-search" class="search-clear is-hidden" aria-label="Limpar busca">×</button>' +
          '</div>' +
        '</div>' +
        '<div class="dermato-toolbar-meta">' +
          '<p id="dermato-count" class="result-count" aria-live="polite"></p>' +
          '<div class="toolbar-actions">' +
            '<button type="button" id="dermato-expand-all" class="btn btn-outline btn-sm">Expandir todos</button>' +
            '<button type="button" id="dermato-collapse-all" class="btn btn-outline btn-sm">Recolher todos</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="dermato-list" class="accordion-list"></div>' +
      '<div id="dermato-empty" class="empty-state card is-hidden">' +
        '<p class="empty-state-title">Nenhum quadro encontrado para essa busca.</p>' +
        '<p class="empty-state-text">Tente outro termo (ex.: <em>coceira</em>, <em>bolha</em>, <em>fralda</em>, <em>micose</em>, <em>sal</em>) ou limpe o filtro.</p>' +
        '<button type="button" id="dermato-empty-reset" class="btn btn-primary btn-sm">Limpar busca</button>' +
      '</div>';

    refs.searchInput = document.getElementById('dermato-search');
    refs.clearBtn = document.getElementById('dermato-clear-search');
    refs.countEl = document.getElementById('dermato-count');
    refs.listEl = document.getElementById('dermato-list');
    refs.emptyEl = document.getElementById('dermato-empty');
  }

  function bindEvents() {
    if (refs.searchInput) {
      refs.searchInput.addEventListener('input', function (event) {
        state.searchQuery = event.target.value || '';
        renderList();
      });
    }

    if (refs.clearBtn) {
      refs.clearBtn.addEventListener('click', clearSearch);
    }

    var emptyResetBtn = document.getElementById('dermato-empty-reset');
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', clearSearch);
    }

    var expandAllBtn = document.getElementById('dermato-expand-all');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        setAllVisible(true);
      });
    }

    var collapseAllBtn = document.getElementById('dermato-collapse-all');
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', function () {
        setAllVisible(false);
      });
    }

    if (refs.listEl) {
      refs.listEl.addEventListener('click', function (event) {
        var trigger = event.target.closest('.accordion-trigger');
        if (!trigger) return;
        var id = trigger.getAttribute('data-toggle-id');
        if (!id) return;
        setConditionOpen(id, !state.openIds[id]);
      });
    }

    document.addEventListener('pele:escape', function () {
      if (document.activeElement === refs.searchInput && state.searchQuery) {
        clearSearch();
      }
    });
  }

  function init() {
    refs.root = document.getElementById('dermato-root');
    if (!refs.root) return;

    renderShell();
    bindEvents();
    renderList();
  }

  window.PeleDermato = {
    init: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
