/**
 * Pele — Guia Clínico APS Porto Alegre / SUS
 * Frente 2: Seção de Feridas (js/feridas.js)
 *
 * Funcionalidades:
 * - Barra de ações superior (Copiar resumo SOAP, Limpar avaliação, prévia SOAP expansível)
 * - Etapa 2 (Coluna principal): Calculadora de ITB + Classificação de Úlcera Venosa
 * - Etapa 3 (Coluna principal): Seletor de Coberturas (Padrão APS POA) + Cuidados gerais de insumos
 * - Etapa 1 (Coluna lateral fixa desktop / Gaveta retrátil + FAB mobile):
 *   Banco de Imagens de Referência (8 categorias com SVGs semânticos) + Modal de zoom
 *
 * API pública: window.PeleFeridas = { init, reset, buildSoapSummary }
 */
(function () {
  'use strict';

  /**
   * Altere para `true` após colocar as fotos reais em `/assets/feridas/<arquivo>.jpg`
   * (consulte `/assets/feridas/README.md` para a lista completa de nomes de arquivo).
   */
  var USE_REAL_IMAGES = false;

  var IMAGES_BASE_PATH = 'assets/feridas/';

  var ALERT_OPTIONS = [
    { id: 'infeccao', label: 'Infecção / histórico de infecção recorrente' },
    { id: 'claudicacao', label: 'Claudicação / dor ao repouso' },
    { id: 'diabetes', label: 'Diabetes / neuropatia' },
    { id: 'artrite', label: 'Artrite reumatoide' },
    { id: 'ic', label: 'Insuficiência cardíaca (IC) descompensada' },
    { id: 'naoReducao', label: 'Não redução de 20–30% em 4–6 semanas' }
  ];

  var TISSUE_OPTIONS = [
    {
      id: 'necrose_seca',
      label: 'Necrose seca (escara)',
      presentations: [
        { id: 'default', label: 'Escara seca / aderida (sem exsudato)' }
      ]
    },
    {
      id: 'esfacelo',
      label: 'Esfacelos com exsudato',
      presentations: [
        { id: 'default', label: 'Com exsudato' }
      ]
    },
    {
      id: 'granulacao',
      label: 'Tecido de granulação',
      presentations: [
        { id: 'sem_exsudato', label: 'Sem exsudato' },
        { id: 'seroso', label: 'Com exsudato seroso / hemorrágico / fibrinoso' },
        { id: 'purulento', label: 'Com exsudato purulento / supurativo' }
      ]
    },
    {
      id: 'epitelizado',
      label: 'Tecido epitelizado',
      presentations: [
        { id: 'default', label: 'Epitelização completa / pele neoformada' }
      ]
    },
    {
      id: 'queimadura',
      label: 'Queimaduras (espessura parcial)',
      presentations: [
        { id: 'com_bolha', label: 'Com bolha / epiderme íntegra' },
        { id: 'sem_bolha', label: 'Sem bolha / epitelização' }
      ]
    },
    {
      id: 'skin_tear',
      label: 'Lesão por fricção (skin tear)',
      presentations: [
        { id: 'default', label: 'Com ou sem retalho epidérmico preservado' }
      ]
    },
    {
      id: 'tumoral',
      label: 'Lesão tumoral',
      presentations: [
        { id: 'default', label: 'Friável / risco de aderência e sangramento' }
      ]
    }
  ];

  var COVERAGE_SCENARIOS = {
    'necrose_seca:default': {
      title: 'Necrose seca (escara)',
      badge: 'Desbridamento / umidificação',
      badgeVariant: 'warning',
      actions: [
        'Limpeza adequada do leito e bordas.',
        'Coberturas indicadas: hidrogel, hidrogel com PHMB, hidrogel amorfo ou colagenase.'
      ],
      tags: ['Hidrogel', 'Hidrogel com PHMB', 'Hidrogel amorfo', 'Colagenase'],
      note: 'Nota clínica: avaliar desbridamento autolítico ou instrumental por enfermeiro habilitado (conforme protocolo municipal APS POA). Em lesões secas com isquemia grave ou necrose em calcâneo estável sem sinais infecciosos, confirmar perfusão antes de desbridar.',
      soapSummary: 'Necrose seca (escara): limpeza + hidrogel / hidrogel com PHMB / hidrogel amorfo / colagenase (avaliar desbridamento autolítico/instrumental por enfermeiro habilitado).'
    },
    'esfacelo:default': {
      title: 'Esfacelos com exsudato',
      badge: 'Desbridamento + controle de exsudato',
      badgeVariant: 'warning',
      actions: [
        'Limpeza adequada do leito e remoção suave de resíduos soltos.',
        'Coberturas indicadas: alginato de cálcio, hidrofibra com prata, hidrogel com PHMB, tela parafinada ou AGE.'
      ],
      tags: ['Alginato de cálcio', 'Hidrofibra com prata', 'Hidrogel com PHMB', 'Tela parafinada', 'AGE'],
      note: 'Selecionar a cobertura de acordo com o volume de exsudato e presença de sinais de carga microbiana elevada.',
      soapSummary: 'Esfacelos com exsudato: limpeza + alginato de cálcio / hidrofibra com prata / hidrogel com PHMB / tela parafinada / AGE.'
    },
    'granulacao:sem_exsudato': {
      title: 'Tecido de granulação (sem exsudato)',
      badge: 'Manter umidade e proteger leito',
      badgeVariant: 'success',
      actions: [
        'Limpeza suave preservando o tecido de granulação.',
        'Coberturas indicadas: hidrogel, malha de algodão com parafina, película de silicone ou malha com emulsão de petrolato.'
      ],
      tags: ['Hidrogel', 'Malha com parafina', 'Película de silicone', 'Malha com petrolato'],
      note: 'Proteger contra ressecamento e trauma mecânico na troca.',
      soapSummary: 'Tecido de granulação (sem exsudato): limpeza + hidrogel / malha de algodão com parafina / película de silicone / malha com emulsão de petrolato.'
    },
    'granulacao:seroso': {
      title: 'Tecido de granulação (com exsudato seroso/hemorrágico/fibrinoso)',
      badge: 'Gerenciar umidade / considerar compressão',
      badgeVariant: 'info',
      actions: [
        'Limpeza suave do leito e proteção das bordas.',
        'Coberturas indicadas: alginato de cálcio, hidrofibra com prata, hidrogel com PHMB ou Bota de Unna (se indicada).'
      ],
      tags: ['Alginato de cálcio', 'Hidrofibra com prata', 'Hidrogel com PHMB', 'Bota de Unna (se indicada)'],
      note: 'Antes de aplicar Bota de Unna ou outra terapia compressiva, confirmar ITB entre 0,80 e 1,30 e ausência de sinais arteriais/contraindicações.',
      soapSummary: 'Tecido de granulação (exsudato seroso/hemorrágico/fibrinoso): limpeza + alginato de cálcio / hidrofibra com prata / hidrogel com PHMB / Bota de Unna (se indicada).'
    },
    'granulacao:purulento': {
      title: 'Tecido de granulação (com exsudato purulento/supurativo)',
      badge: 'Atenção — controle antimicrobiano',
      badgeVariant: 'danger',
      actions: [
        'Limpeza criteriosa do leito e reavaliação de sinais sistêmicos/locais de infecção.',
        'Coberturas indicadas: hidrofibra com prata, hidrogel com PHMB ou cobertura antimicrobiana.'
      ],
      tags: ['Hidrofibra com prata', 'Hidrogel com PHMB', 'Cobertura antimicrobiana'],
      note: 'Avaliar necessidade de revisão médica se sinais de infecção invasiva, celulite, febre ou piora clínica.',
      soapSummary: 'Tecido de granulação (exsudato purulento/supurativo): limpeza + hidrofibra com prata / hidrogel com PHMB / cobertura antimicrobiana.'
    },
    'epitelizado:default': {
      title: 'Tecido epitelizado',
      badge: 'Hidratação e fotoproteção',
      badgeVariant: 'success',
      actions: [
        'Hidratação com creme tipo lanete (sem perfume).',
        'Orientar proteção solar sobre a área cicatrizada/neoformada.'
      ],
      tags: ['Creme tipo lanete (sem perfume)', 'Proteção solar'],
      note: 'Evitar fricção e produtos perfumados na pele recém-epitelizada.',
      soapSummary: 'Tecido epitelizado: hidratação com creme tipo lanete (sem perfume) e proteção solar.'
    },
    'queimadura:com_bolha': {
      title: 'Queimaduras (espessura parcial) — Com bolha / epiderme íntegra',
      badge: 'Proteger epiderme ou antimicrobiano',
      badgeVariant: 'warning',
      actions: [
        'Opção 1 (epiderme íntegra): opção de drenagem mantendo a epiderme como curativo biológico + tela parafinada ou gaze de viscose com AGE ou petrolatum.',
        'Opção 2 (desbridamento): desbridamento + cobertura antimicrobiana (hidrofibra/espuma com prata ou hidrogel com PHMB).'
      ],
      tags: ['Tela parafinada', 'Gaze de viscose com AGE/petrolatum', 'Hidrofibra/espuma com prata', 'Hidrogel com PHMB'],
      note: 'Avaliar extensão, localização (face, mãos, pés, genitália, articulações), dor e sinais de alerta para encaminhamento.',
      soapSummary: 'Queimadura espessura parcial (com bolha/epiderme íntegra): drenagem mantendo epiderme como curativo biológico + tela parafinada/gaze de viscose com AGE ou petrolatum; ou desbridamento + antimicrobiano (hidrofibra/espuma com prata, hidrogel com PHMB).'
    },
    'queimadura:sem_bolha': {
      title: 'Queimaduras (espessura parcial) — Sem bolha / epitelização',
      badge: 'Hidratação local',
      badgeVariant: 'info',
      actions: [
        'Aplicar creme tipo lanete sem perfume.',
        'Orientar proteção solar e hidratação regular.'
      ],
      tags: ['Creme tipo lanete sem perfume', 'Proteção solar'],
      note: 'Monitorar sinais de infecção secundária ou atraso na reepitelização.',
      soapSummary: 'Queimadura espessura parcial (sem bolha/epitelização): creme tipo lanete sem perfume.'
    },
    'skin_tear:default': {
      title: 'Lesão por fricção (skin tear)',
      badge: 'Reposicionar retalho / não aderente',
      badgeVariant: 'info',
      actions: [
        'Reposição cuidadosa do retalho epidérmico sobre o leito.',
        'Coberturas indicadas: tela parafinada, gaze de viscose com AGE ou petrolatum, tela de silicone ou espuma de poliuretano.'
      ],
      tags: ['Tela parafinada', 'Gaze de viscose com AGE/petrolatum', 'Tela de silicone', 'Espuma de poliuretano'],
      note: 'Remover sempre no sentido do retalho para evitar novo deslocamento e reforçar medidas preventivas em pele frágil.',
      soapSummary: 'Lesão por fricção (skin tear): reposição do retalho epidérmico + tela parafinada / gaze de viscose com AGE ou petrolatum / tela de silicone / espuma de poliuretano.'
    },
    'tumoral:default': {
      title: 'Lesão tumoral',
      badge: 'Conforto / atraumático',
      badgeVariant: 'warning',
      actions: [
        'Priorizar manejo que evite aderência e sangramentos.',
        'Coberturas indicadas: tela parafinada, hidrogel com gaze de viscose, petrolatum, tela de silicone ou espuma de poliuretano.'
      ],
      tags: ['Tela parafinada', 'Hidrogel com gaze de viscose', 'Petrolatum', 'Tela de silicone', 'Espuma de poliuretano'],
      note: 'Umedecer antes de remover caso haja risco de aderência. Avaliar odor, sangramento e dor em conjunto com a equipe médica/paliativa.',
      soapSummary: 'Lesão tumoral: evitar aderência e sangramentos (tela parafinada, hidrogel com gaze de viscose, petrolatum, tela de silicone, espuma de poliuretano).'
    }
  };

  var GENERAL_INSUMOS = [
    {
      name: 'Creme barreira',
      detail: 'Camada fina nas bordas limpas; remover todo excesso na troca seguinte.'
    },
    {
      name: 'Apósito 15x30 cm',
      detail: 'Cobertura secundária; trocar sempre que úmido.'
    },
    {
      name: 'Malha de algodão com parafina / Malha com emulsão de petrolato',
      detail: 'Troca em no máximo 72h (recortável; emulsão de petrolato pode causar alergia local).'
    }
  ];

  var REFERENCE_IMAGES = [
    {
      id: 'necrose-purulento',
      filename: 'necrose-seca-exsudato-purulento.jpg',
      title: 'Necrose seca e exsudato purulento',
      shortTag: 'Escara / purulência',
      recognition: 'Placa enegrecida/marrom-escura, seca e endurecida (escara) ou presença de secreção espessa amarelada/esverdeada (exsudato purulento).',
      differential: 'Diferenciar necrose seca aderida de esfacelo úmido; na presença de purulência, eritema perilesional, calor ou odor fétido, investigar infecção e reavaliar necessidade de conduta médica.'
    },
    {
      id: 'esfacelo',
      filename: 'esfacelo-ferida-gelatinosa.jpg',
      title: 'Esfacelo / ferida gelatinosa',
      shortTag: 'Tecido amarelo úmido',
      recognition: 'Camada amarelada, esbranquiçada ou acinzentada de consistência gelatinosa/filamentosa aderida ao leito, geralmente acompanhada de exsudato.',
      differential: 'Pode coexistir com granulação ou áreas de necrose; costuma retardar a epitelização se não controlada com limpeza e cobertura adequada.'
    },
    {
      id: 'granulacao',
      filename: 'tecido-granulacao.jpg',
      title: 'Tecido de granulação',
      shortTag: 'Vermelho vivo / granular',
      recognition: 'Leito vermelho vivo, aspecto granular (em "framboesa"), brilhante e úmido, que sangra discretamente à manipulação suave.',
      differential: 'Granulação pálida, escurecida ou hipertrófica pode indicar hipóxia, anemia, infecção local ou excesso de umidade.'
    },
    {
      id: 'epibolia',
      filename: 'epibolia-hiperqueratose-borda.jpg',
      title: 'Epibolia e hiperqueratose de borda',
      shortTag: 'Borda enrolada / calosa',
      recognition: 'Epibolia: bordas enroladas para dentro do leito, impedindo avanço epitelial. Hiperqueratose: bordas espessadas, endurecidas e esbranquiçadas/amareladas.',
      differential: 'Associadas à cronicidade, pressão local ou edema persistente; exigem avaliação de desbridamento/hidratação de bordas e correção da causa base.'
    },
    {
      id: 'dermatite-ocre',
      filename: 'dermatite-ocre.jpg',
      title: 'Dermatite ocre',
      shortTag: 'Hiperpigmentação venosa',
      recognition: 'Coloração acastanhada, ferruginosa ou arroxeada na pele do terço distal da perna (região maleolar), frequentemente associada a edema e varizes.',
      differential: 'Sinal clássico de insuficiência venosa crônica (depósito de hemossiderina); diferenciar de celulite aguda ou erisipela (calor, dor súbita, febre).'
    },
    {
      id: 'tumoral',
      filename: 'lesao-tumoral-neoplasica.jpg',
      title: 'Lesão tumoral / neoplásica',
      shortTag: 'Vegetante / friável',
      recognition: 'Lesão de aspecto vegetante, exofítico ou ulcerado com bordas elevadas e endurecidas, superfície irregular, friável e propensa a sangramento.',
      differential: 'Ferida de evolução atípica ou refratária ao tratamento convencional deve levantar suspeita de neoplasia e ser avaliada pelo médico.'
    },
    {
      id: 'queimadura',
      filename: 'queimadura-espessura-parcial.jpg',
      title: 'Queimadura de espessura parcial (com e sem bolha)',
      shortTag: 'Flictena / eritema úmido',
      recognition: 'Com bolha (flictena): epiderme elevada por líquido seroso claro. Sem bolha: base rósea/avermelhada, úmida e dolorosa ao toque.',
      differential: 'Queimaduras de espessura total tendem a ser esbranquiçadas/nacaradas ou acastanhadas, secas e com redução de sensibilidade dolorosa.'
    },
    {
      id: 'skin-tear',
      filename: 'lesao-friccao-skin-tear.jpg',
      title: 'Lesão por fricção (skin tear)',
      shortTag: 'Retalho epidérmico',
      recognition: 'Separação da epiderme e derme causada por cisalhamento ou fricção em pele frágil, formando retalho cutâneo parcial ou total.',
      differential: 'Avaliar viabilidade do retalho (cor e aderência) e proteger para evitar avulsão adicional durante as trocas.'
    }
  ];

  var DEFAULT_STATE = {
    pasTornozelo: '',
    pasBraco: '',
    area: 'lt100',
    tempo: 'lt6m',
    alertas: {
      infeccao: false,
      claudicacao: false,
      diabetes: false,
      artrite: false,
      ic: false,
      naoReducao: false
    },
    tissue: 'necrose_seca',
    presentation: 'default',
    soapExpanded: true,
    mobileDrawerOpen: false,
    modalImageId: null,
    modalZoomed: false
  };

  var state = cloneDefaultState();
  var rootEl = null;
  var listenersBound = false;
  var lastModalTrigger = null;

  function cloneDefaultState() {
    return {
      pasTornozelo: DEFAULT_STATE.pasTornozelo,
      pasBraco: DEFAULT_STATE.pasBraco,
      area: DEFAULT_STATE.area,
      tempo: DEFAULT_STATE.tempo,
      alertas: {
        infeccao: false,
        claudicacao: false,
        diabetes: false,
        artrite: false,
        ic: false,
        naoReducao: false
      },
      tissue: DEFAULT_STATE.tissue,
      presentation: DEFAULT_STATE.presentation,
      soapExpanded: true,
      mobileDrawerOpen: false,
      modalImageId: null,
      modalZoomed: false
    };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function notify(message, type) {
    if (window.PeleApp && typeof window.PeleApp.showToast === 'function') {
      window.PeleApp.showToast(message, type || 'info');
    }
  }

  function copyToClipboard(text) {
    if (window.PeleApp && typeof window.PeleApp.copyText === 'function') {
      return window.PeleApp.copyText(text);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopyText(text); }
      );
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (e) {
      return false;
    }
  }

  function parseNumericInput(raw) {
    if (raw === null || raw === undefined) return null;
    var trimmed = String(raw).trim();
    if (trimmed === '') return null;
    if (!/^[+-]?\d+([.,]\d+)?$/.test(trimmed)) return NaN;
    var num = Number(trimmed.replace(',', '.'));
    if (!Number.isFinite(num)) return NaN;
    return num;
  }

  function formatPtBr(num, decimals) {
    var d = typeof decimals === 'number' ? decimals : 2;
    return num.toFixed(d).replace('.', ',');
  }

  function formatItb(itb) {
    var needsThreeDecimals =
      (itb < 0.5 && itb >= 0.495) ||
      (itb >= 0.795 && itb < 0.8) ||
      (itb > 1.3 && itb <= 1.305);
    return formatPtBr(itb, needsThreeDecimals ? 3 : 2);
  }

  function evaluateItb() {
    var ankle = parseNumericInput(state.pasTornozelo);
    var arm = parseNumericInput(state.pasBraco);
    var complexReasons = [];

    if (state.tempo === 'gte6m') {
      complexReasons.push('Tempo de evolução ≥ 6 meses');
    }
    if (state.area === 'gte100') {
      complexReasons.push('Área da ferida ≥ 100 cm²');
    }
    if (state.alertas.infeccao) {
      complexReasons.push('Infecção / histórico de infecção recorrente');
    }
    if (state.alertas.naoReducao) {
      complexReasons.push('Não redução de 20–30% em 4–6 semanas');
    }
    if (state.alertas.diabetes) {
      complexReasons.push('Diabetes / neuropatia');
    }
    if (state.alertas.artrite) {
      complexReasons.push('Artrite reumatoide');
    }
    if (state.alertas.ic) {
      complexReasons.push('Insuficiência cardíaca (IC) descompensada');
    }

    var selectedAlerts = ALERT_OPTIONS.filter(function (opt) {
      return Boolean(state.alertas[opt.id]);
    }).map(function (opt) { return opt.label; });

    if (ankle === null || arm === null) {
      return {
        status: 'neutral',
        variant: 'neutral',
        badgeVariant: 'info',
        valueText: '—',
        badgeText: 'Aguardando valores',
        classification: 'ITB não calculado',
        conduct: 'Informe a PAS do tornozelo (mmHg) e a PAS do braço (mmHg) para calcular o ITB automaticamente.',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: null,
        ankle: ankle,
        arm: arm
      };
    }

    if (Number.isNaN(ankle) || Number.isNaN(arm) || ankle <= 0 || arm <= 0) {
      return {
        status: 'invalid',
        variant: 'neutral',
        badgeVariant: 'warning',
        valueText: 'Inválido',
        badgeText: 'Valores inválidos',
        classification: 'ITB não calculado (valores inválidos)',
        conduct: 'Informe valores numéricos maiores que zero para PAS do tornozelo e PAS do braço (mmHg).',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: null,
        ankle: ankle,
        arm: arm
      };
    }

    var itb = ankle / arm;
    var formatted = formatItb(itb);

    if (itb < 0.5) {
      return {
        status: 'critical',
        variant: 'danger',
        badgeVariant: 'danger',
        valueText: formatted,
        badgeText: 'ITB < 0,50 — Alerta vermelho',
        classification: 'Isquemia crítica (ITB < 0,50)',
        conduct: 'NÃO comprimir e referenciar com urgência (risco de isquemia crítica).',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: itb,
        ankle: ankle,
        arm: arm
      };
    }

    if (itb < 0.8) {
      return {
        status: 'moderate_arterial',
        variant: 'warning',
        badgeVariant: 'warning',
        valueText: formatted,
        badgeText: 'ITB 0,50–0,79 — Atenção',
        classification: 'Perfusão reduzida / possível doença arterial moderada (ITB 0,50–0,79)',
        conduct: 'Cautela: evitar compressão alta sem avaliação especializada e encaminhar para avaliação médica / vascular.',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: itb,
        ankle: ankle,
        arm: arm
      };
    }

    if (itb > 1.3) {
      return {
        status: 'calcified',
        variant: 'warning',
        badgeVariant: 'warning',
        valueText: formatted,
        badgeText: 'ITB > 1,30 — Atenção',
        classification: 'Possível calcificação arterial / incompressibilidade (ITB > 1,30)',
        conduct: 'Investigar etiologia mista / encaminhar para avaliação especializada. Evitar compressão sem confirmação vascular.',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: itb,
        ankle: ankle,
        arm: arm
      };
    }

    // Faixa ITB 0,80 a 1,30
    if (state.alertas.claudicacao) {
      return {
        status: 'arterial_symptoms',
        variant: 'warning',
        badgeVariant: 'warning',
        valueText: formatted,
        badgeText: 'ITB normal + sintomas arteriais',
        classification: 'Sintomas arteriais mesmo com ITB normal (0,80–1,30)',
        conduct: 'Claudicação / dor ao repouso presente mesmo com ITB normal: investigar etiologia mista / encaminhar antes de iniciar compressão.',
        reasons: ['Claudicação / dor ao repouso'].concat(complexReasons),
        selectedAlerts: selectedAlerts,
        rawValue: itb,
        ankle: ankle,
        arm: arm
      };
    }

    if (complexReasons.length > 0) {
      return {
        status: 'complex',
        variant: 'warning',
        badgeVariant: 'warning',
        valueText: formatted,
        badgeText: 'Úlcera venosa complexa',
        classification: 'Úlcera venosa "complexa" (ITB 0,80–1,30)',
        conduct: 'Orientar encaminhamento ao serviço especializado (via Gercon). Avaliar e manter cuidados locais na APS enquanto aguarda.',
        reasons: complexReasons,
        selectedAlerts: selectedAlerts,
        rawValue: itb,
        ankle: ankle,
        arm: arm
      };
    }

    return {
      status: 'simple',
      variant: 'success',
      badgeVariant: 'success',
      valueText: formatted,
      badgeText: 'Úlcera venosa simples',
      classification: 'Úlcera venosa "simples" (ITB 0,80–1,30)',
      conduct: 'Manejo na APS com terapia compressiva (ex.: Bota de Unna ou bandagem elástica). Área < 100 cm², tempo < 6 meses e sem sinais de alerta.',
      reasons: [],
      selectedAlerts: selectedAlerts,
      rawValue: itb,
      ankle: ankle,
      arm: arm
    };
  }

  function getCurrentTissueOption() {
    for (var i = 0; i < TISSUE_OPTIONS.length; i++) {
      if (TISSUE_OPTIONS[i].id === state.tissue) {
        return TISSUE_OPTIONS[i];
      }
    }
    return TISSUE_OPTIONS[0];
  }

  function getCurrentCoverage() {
    var tissueOpt = getCurrentTissueOption();
    var key = tissueOpt.id + ':' + state.presentation;
    if (COVERAGE_SCENARIOS[key]) {
      return COVERAGE_SCENARIOS[key];
    }
    var fallbackKey = tissueOpt.id + ':' + tissueOpt.presentations[0].id;
    return COVERAGE_SCENARIOS[fallbackKey];
  }

  function buildSoapSummary() {
    var itbResult = evaluateItb();
    var coverage = getCurrentCoverage();

    var ankleStr = (itbResult.ankle !== null && !Number.isNaN(itbResult.ankle) && itbResult.ankle > 0)
      ? formatPtBr(itbResult.ankle, Number.isInteger(itbResult.ankle) ? 0 : 1) + ' mmHg'
      : 'não informada';
    var armStr = (itbResult.arm !== null && !Number.isNaN(itbResult.arm) && itbResult.arm > 0)
      ? formatPtBr(itbResult.arm, Number.isInteger(itbResult.arm) ? 0 : 1) + ' mmHg'
      : 'não informada';
    var itbStr = itbResult.rawValue !== null ? itbResult.valueText : 'não calculado';
    var areaStr = state.area === 'gte100' ? '≥ 100 cm²' : '< 100 cm²';
    var tempoStr = state.tempo === 'gte6m' ? '≥ 6 meses' : '< 6 meses';
    var alertasStr = itbResult.selectedAlerts.length > 0
      ? itbResult.selectedAlerts.join('; ')
      : 'nenhum sinal de alerta selecionado';

    var assessmentLine = itbResult.classification;
    if (itbResult.status === 'complex' && itbResult.reasons.length > 0) {
      assessmentLine += ' — critérios: ' + itbResult.reasons.join('; ');
    }

    var lines = [
      'Avaliação de Ferida — Pele (APS Porto Alegre / SUS)',
      'S/O: PAS tornozelo: ' + ankleStr + ' | PAS braço: ' + armStr + ' | ITB: ' + itbStr + ' | Área: ' + areaStr + ' | Evolução: ' + tempoStr + ' | Sinais de alerta: ' + alertasStr + '.',
      'A: ' + assessmentLine + '. Conduta ITB: ' + itbResult.conduct,
      'P: Cobertura — ' + coverage.soapSummary,
      'Cuidados gerais APS POA: creme barreira fino nas bordas limpas (remover excesso na troca); apósito 15x30 cm como secundária (trocar se úmido); malha parafina/petrolato máx. 72h (recortável; atenção a alergia ao petrolato).'
    ];

    return lines.join('\n');
  }

  /**
   * Ilustrações vetoriais esquemáticas e semânticas (sem 404 de imagens ausentes).
   * Pronto para substituição pelas fotos reais em /assets/feridas/<arquivo>.jpg.
   */
  function getPlaceholderSvg(imageId) {
    switch (imageId) {
      case 'necrose-purulento':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de necrose seca e exsudato purulento">' +
            '<rect width="280" height="180" fill="#eef2f6"/>' +
            '<ellipse cx="140" cy="90" rx="112" ry="66" fill="#e8cbb5" stroke="#c99c80" stroke-width="2"/>' +
            '<path d="M58 88 C62 48, 126 36, 168 54 C198 66, 198 118, 152 132 C102 146, 54 126, 58 88 Z" fill="#b44332" opacity="0.22"/>' +
            '<path d="M68 86 C72 56, 122 48, 146 66 C160 80, 154 116, 124 124 C92 132, 66 112, 68 86 Z" fill="#2d2420" stroke="#181210" stroke-width="2"/>' +
            '<path d="M84 78 L112 70 M88 94 L126 88 M96 108 L134 104" stroke="#4a3c35" stroke-width="2" stroke-linecap="round"/>' +
            '<ellipse cx="176" cy="98" rx="34" ry="26" fill="#d8c85a" stroke="#9e8f2a" stroke-width="2"/>' +
            '<circle cx="170" cy="92" r="7" fill="#e9df80" opacity="0.85"/>' +
            '<circle cx="186" cy="105" r="9" fill="#c7b944" opacity="0.75"/>' +
            '<text x="110" y="158" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#2d2420" text-anchor="middle">Escara seca</text>' +
            '<text x="196" y="158" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#706413" text-anchor="middle">Exsudato purulento</text>' +
          '</svg>'
        );
      case 'esfacelo':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de esfacelo / ferida gelatinosa">' +
            '<rect width="280" height="180" fill="#f3f5f8"/>' +
            '<ellipse cx="140" cy="90" rx="108" ry="64" fill="#ebd2be" stroke="#c8a287" stroke-width="2"/>' +
            '<ellipse cx="140" cy="90" rx="76" ry="44" fill="#d67066"/>' +
            '<path d="M84 82 C98 58, 152 54, 178 72 C196 86, 186 116, 148 122 C110 128, 74 108, 84 82 Z" fill="#efe29f" stroke="#c4b254" stroke-width="2"/>' +
            '<path d="M100 84 C118 74, 144 74, 162 86" fill="none" stroke="#fff7cc" stroke-width="4" stroke-linecap="round" opacity="0.85"/>' +
            '<path d="M108 100 C124 94, 150 96, 168 104" fill="none" stroke="#d9c66c" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="196" cy="112" r="5" fill="#d4e6f1" stroke="#7aa3bd" stroke-width="1"/>' +
            '<circle cx="206" cy="100" r="3.5" fill="#d4e6f1" stroke="#7aa3bd" stroke-width="1"/>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#6d601e" text-anchor="middle">Esfacelo amarelado / exsudato</text>' +
          '</svg>'
        );
      case 'granulacao':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de tecido de granulação">' +
            '<rect width="280" height="180" fill="#f3f6f8"/>' +
            '<ellipse cx="140" cy="88" rx="108" ry="62" fill="#edd2be" stroke="#c9a287" stroke-width="2"/>' +
            '<ellipse cx="140" cy="88" rx="74" ry="42" fill="#cf4545" stroke="#9e2a2a" stroke-width="2"/>' +
            '<g fill="#e36464" opacity="0.9">' +
              '<circle cx="104" cy="80" r="8"/><circle cx="122" cy="70" r="9"/><circle cx="144" cy="68" r="10"/>' +
              '<circle cx="166" cy="76" r="8"/><circle cx="182" cy="90" r="7"/><circle cx="164" cy="104" r="9"/>' +
              '<circle cx="140" cy="108" r="10"/><circle cx="116" cy="102" r="8"/><circle cx="132" cy="88" r="11"/>' +
              '<circle cx="154" cy="90" r="9"/>' +
            '</g>' +
            '<g fill="#ffb3b3" opacity="0.55">' +
              '<circle cx="119" cy="67" r="2.5"/><circle cx="142" cy="64" r="3"/><circle cx="130" cy="84" r="3"/>' +
              '<circle cx="153" cy="86" r="2.5"/><circle cx="139" cy="104" r="2.5"/>' +
            '</g>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#8d2424" text-anchor="middle">Granulação vermelho vivo / úmido</text>' +
          '</svg>'
        );
      case 'epibolia':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de epibolia e hiperqueratose de borda">' +
            '<rect width="280" height="180" fill="#f2f5f8"/>' +
            '<ellipse cx="140" cy="88" rx="112" ry="62" fill="#e9cfba" stroke="#c39e82" stroke-width="2"/>' +
            '<ellipse cx="140" cy="88" rx="84" ry="48" fill="#f1ead8" stroke="#c9bc9a" stroke-width="9" stroke-dasharray="18 4"/>' +
            '<ellipse cx="140" cy="88" rx="64" ry="34" fill="#c75c55" stroke="#8a2f2a" stroke-width="5"/>' +
            '<path d="M74 88 C74 66, 98 54, 114 54" fill="none" stroke="#6d221e" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M206 88 C206 110, 182 122, 166 122" fill="none" stroke="#6d221e" stroke-width="3" stroke-linecap="round"/>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#5b4d32" text-anchor="middle">Borda enrolada (epibolia) + calo</text>' +
          '</svg>'
        );
      case 'dermatite-ocre':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de dermatite ocre">' +
            '<rect width="280" height="180" fill="#f1f5f8"/>' +
            '<path d="M98 16 C98 52, 92 94, 88 128 C84 146, 80 158, 76 168 L204 168 C200 158, 196 146, 192 128 C188 94, 182 52, 182 16 Z" fill="#ebd2be" stroke="#c39f83" stroke-width="2"/>' +
            '<path d="M92 78 C118 68, 164 66, 188 80 C191 108, 194 128, 188 144 C156 156, 114 156, 88 140 C86 118, 90 96, 92 78 Z" fill="#9a6440" opacity="0.62"/>' +
            '<path d="M104 94 C124 88, 152 92, 174 106 C178 124, 166 138, 140 140 C114 142, 98 122, 104 94 Z" fill="#704229" opacity="0.5"/>' +
            '<ellipse cx="144" cy="112" rx="18" ry="12" fill="#b47550" opacity="0.45"/>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#5c331c" text-anchor="middle">Hiperpigmentação acastanhada (distal)</text>' +
          '</svg>'
        );
      case 'tumoral':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de lesão tumoral / neoplásica">' +
            '<rect width="280" height="180" fill="#f3f5f8"/>' +
            '<ellipse cx="140" cy="90" rx="108" ry="62" fill="#e8cbb6" stroke="#c39c81" stroke-width="2"/>' +
            '<path d="M84 94 C78 62, 112 40, 146 46 C182 44, 206 72, 194 104 C184 132, 142 140, 106 128 C88 122, 86 108, 84 94 Z" fill="#b5595f" stroke="#7d2f35" stroke-width="2.5"/>' +
            '<circle cx="118" cy="76" r="16" fill="#d17c80"/>' +
            '<circle cx="152" cy="70" r="19" fill="#c96b70"/>' +
            '<circle cx="166" cy="98" r="16" fill="#ba5e65"/>' +
            '<circle cx="128" cy="102" r="15" fill="#d68c8e"/>' +
            '<circle cx="144" cy="86" r="10" fill="#e6b0b0"/>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#6b232a" text-anchor="middle">Superfície vegetante / friável</text>' +
          '</svg>'
        );
      case 'queimadura':
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de queimadura de espessura parcial com e sem bolha">' +
            '<rect width="280" height="180" fill="#f3f6f9"/>' +
            '<rect x="18" y="24" width="114" height="118" rx="14" fill="#edd2be" stroke="#c8a287" stroke-width="1.5"/>' +
            '<ellipse cx="75" cy="82" rx="42" ry="34" fill="#e36f63" opacity="0.72"/>' +
            '<ellipse cx="75" cy="80" rx="28" ry="22" fill="#f6f9fc" stroke="#8ab0cc" stroke-width="2" opacity="0.88"/>' +
            '<path d="M58 72 C64 64, 78 62, 86 68" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>' +
            '<text x="75" y="160" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#1b4f72" text-anchor="middle">Com bolha (íntegra)</text>' +
            '<rect x="148" y="24" width="114" height="118" rx="14" fill="#edd2be" stroke="#c8a287" stroke-width="1.5"/>' +
            '<ellipse cx="205" cy="82" rx="42" ry="34" fill="#df6458" opacity="0.82"/>' +
            '<ellipse cx="205" cy="82" rx="24" ry="18" fill="#ef8f86" opacity="0.9"/>' +
            '<path d="M192 78 C200 72, 212 72, 218 78" fill="none" stroke="#ffd6d2" stroke-width="2.5" stroke-linecap="round"/>' +
            '<text x="205" y="160" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#922b21" text-anchor="middle">Sem bolha (úmida)</text>' +
          '</svg>'
        );
      case 'skin-tear':
      default:
        return (
          '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração esquemática de lesão por fricção / skin tear">' +
            '<rect width="280" height="180" fill="#f2f6f8"/>' +
            '<rect x="26" y="26" width="228" height="118" rx="18" fill="#edd4c0" stroke="#c6a084" stroke-width="2"/>' +
            '<path d="M72 58 C108 50, 166 56, 200 78 C210 92, 202 114, 174 120 C134 128, 92 118, 74 96 C64 82, 62 66, 72 58 Z" fill="#d45e5a" stroke="#99322f" stroke-width="2"/>' +
            '<path d="M72 58 C110 72, 134 90, 136 122 C110 122, 82 112, 74 96 C64 82, 62 66, 72 58 Z" fill="#f2dccb" stroke="#b98f70" stroke-width="2"/>' +
            '<path d="M126 88 L156 80" stroke="#0b5a8a" stroke-width="2.5" stroke-dasharray="4 3" marker-end="none"/>' +
            '<polygon points="158,79 148,76 151,86" fill="#0b5a8a"/>' +
            '<text x="140" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#0b5a8a" text-anchor="middle">Retalho epidérmico (reposicionar)</text>' +
          '</svg>'
        );
    }
  }

  function renderGalleryThumb(item) {
    var src = IMAGES_BASE_PATH + item.filename;
    if (USE_REAL_IMAGES) {
      return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(item.title) + '" loading="lazy">';
    }
    return getPlaceholderSvg(item.id);
  }

  function renderGalleryCardsHtml(scopePrefix) {
    return REFERENCE_IMAGES.map(function (item) {
      var src = IMAGES_BASE_PATH + item.filename;
      return (
        '<button type="button" class="gallery-card" ' +
          'data-action="open-image-modal" ' +
          'data-image-id="' + escapeHtml(item.id) + '" ' +
          'data-image-src="' + escapeHtml(src) + '" ' +
          'id="' + escapeHtml(scopePrefix + '-card-' + item.id) + '" ' +
          'aria-label="Ampliar referência: ' + escapeHtml(item.title) + '">' +
          '<div class="gallery-thumb">' + renderGalleryThumb(item) + '</div>' +
          '<div class="gallery-card-body">' +
            '<div class="gallery-card-title">' + escapeHtml(item.title) + '</div>' +
            '<div class="gallery-card-meta">' + escapeHtml(item.shortTag) + '</div>' +
            '<span class="gallery-path-badge">' + escapeHtml(item.filename) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderItbResultInner(res) {
    var reasonsHtml = '';
    if (res.reasons && res.reasons.length > 0 && res.status !== 'neutral' && res.status !== 'invalid') {
      reasonsHtml = (
        '<div class="itb-reasons">' +
          '<strong>Critérios observados:</strong>' +
          '<ul>' +
            res.reasons.map(function (r) {
              return '<li>' + escapeHtml(r) + '</li>';
            }).join('') +
          '</ul>' +
        '</div>'
      );
    }

    return (
      '<div class="itb-result itb-result--' + escapeHtml(res.variant) + '" role="status" aria-live="polite">' +
        '<div class="itb-value">' +
          '<span style="font-size:0.85em;font-weight:600;opacity:0.85;">ITB:</span> ' +
          '<span>' + escapeHtml(res.valueText) + '</span>' +
          '<span class="itb-badge badge badge--' + escapeHtml(res.badgeVariant) + '">' + escapeHtml(res.badgeText) + '</span>' +
        '</div>' +
        '<div class="itb-conduct"><strong>' + escapeHtml(res.classification) + '.</strong> ' + escapeHtml(res.conduct) + '</div>' +
        reasonsHtml +
      '</div>'
    );
  }

  function renderCoverageOutputInner(cov) {
    return (
      '<div class="coverage-output">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.65rem;">' +
          '<strong>' + escapeHtml(cov.title) + '</strong>' +
          '<span class="badge badge--' + escapeHtml(cov.badgeVariant) + '">' + escapeHtml(cov.badge) + '</span>' +
        '</div>' +
        '<ul class="coverage-list">' +
          cov.actions.map(function (a) {
            return '<li>' + escapeHtml(a) + '</li>';
          }).join('') +
        '</ul>' +
        '<div class="coverage-tag-group">' +
          cov.tags.map(function (t) {
            return '<span class="coverage-tag">' + escapeHtml(t) + '</span>';
          }).join('') +
        '</div>' +
        (cov.note ? '<div class="coverage-note">' + escapeHtml(cov.note) + '</div>' : '') +
      '</div>'
    );
  }

  function renderPresentationOptionsHtml(tissueOpt) {
    return tissueOpt.presentations.map(function (p) {
      var selected = p.id === state.presentation ? ' selected' : '';
      return '<option value="' + escapeHtml(p.id) + '"' + selected + '>' + escapeHtml(p.label) + '</option>';
    }).join('');
  }

  function renderModalInner() {
    var item = null;
    for (var i = 0; i < REFERENCE_IMAGES.length; i++) {
      if (REFERENCE_IMAGES[i].id === state.modalImageId) {
        item = REFERENCE_IMAGES[i];
        break;
      }
    }
    if (!item) return '';

    var src = '/' + IMAGES_BASE_PATH + item.filename;
    return (
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="feridas-modal-title">' +
        '<div class="modal-header">' +
          '<h3 class="modal-title" id="feridas-modal-title">' + escapeHtml(item.title) + '</h3>' +
          '<button type="button" class="modal-close" data-action="close-modal" aria-label="Fechar modal">&times;</button>' +
        '</div>' +
        '<div class="modal-body">' +
          '<div class="modal-zoom-stage' + (state.modalZoomed ? ' is-zoomed' : '') + '" id="feridas-modal-stage">' +
            renderGalleryThumb(item) +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;margin-top:0.75rem;">' +
            '<span class="gallery-path-badge">' + escapeHtml(src) + '</span>' +
            '<button type="button" class="btn btn-outline btn-sm modal-zoom-btn" data-action="toggle-zoom">' +
              (state.modalZoomed ? 'Reduzir zoom (1×)' : 'Ampliar zoom (1,6×)') +
            '</button>' +
          '</div>' +
          '<div class="modal-meta">' +
            '<p><strong>Como reconhecer:</strong> ' + escapeHtml(item.recognition) + '</p>' +
            '<p><strong>Notas diferenciais:</strong> ' + escapeHtml(item.differential) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="modal-footer">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="close-modal">Fechar</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderFull() {
    if (!rootEl) return;

    var itbResult = evaluateItb();
    var tissueOpt = getCurrentTissueOption();
    var coverage = getCurrentCoverage();
    var soapText = buildSoapSummary();

    var tissueOptionsHtml = TISSUE_OPTIONS.map(function (t) {
      var selected = t.id === state.tissue ? ' selected' : '';
      return '<option value="' + escapeHtml(t.id) + '"' + selected + '>' + escapeHtml(t.label) + '</option>';
    }).join('');

    var alertsHtml = ALERT_OPTIONS.map(function (opt) {
      var checked = state.alertas[opt.id] ? ' checked' : '';
      return (
        '<label class="checkbox-item">' +
          '<input type="checkbox" data-field="alerta" data-alert-id="' + escapeHtml(opt.id) + '"' + checked + '>' +
          '<span>' + escapeHtml(opt.label) + '</span>' +
        '</label>'
      );
    }).join('');

    var insumosHtml = GENERAL_INSUMOS.map(function (ins) {
      return (
        '<div class="insumo-item">' +
          '<strong>' + escapeHtml(ins.name) + '</strong>' +
          '<span>' + escapeHtml(ins.detail) + '</span>' +
        '</div>'
      );
    }).join('');

    rootEl.innerHTML =
      '<div class="feridas-actions-bar">' +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-primary" data-action="copy-soap">Copiar resumo para prontuário (e-SUS/SOAP)</button>' +
          '<button type="button" class="btn btn-danger-outline" data-action="reset-form">Limpar avaliação</button>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="toggle-soap" id="feridas-toggle-soap-btn" aria-expanded="' + (state.soapExpanded ? 'true' : 'false') + '">' +
          (state.soapExpanded ? 'Ocultar prévia SOAP' : 'Ver prévia SOAP') +
        '</button>' +
      '</div>' +

      '<div class="soap-preview" id="feridas-soap-preview"' + (state.soapExpanded ? '' : ' hidden') + '>' +
        '<div class="soap-preview-header">' +
          '<strong>Prévia do resumo SOAP (pronto para e-SUS/PEC)</strong>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="copy-soap">Copiar</button>' +
        '</div>' +
        '<pre class="soap-preview-text" id="feridas-soap-text">' + escapeHtml(soapText) + '</pre>' +
      '</div>' +

      '<div class="feridas-layout">' +
        '<div class="feridas-main">' +
          '<section class="card" aria-labelledby="etapa2-title">' +
            '<div class="card-header">' +
              '<span class="step-badge">Etapa 2</span>' +
              '<div>' +
                '<h2 class="card-title" id="etapa2-title">Calculadora de ITB + Classificação de Úlcera Venosa</h2>' +
                '<p class="card-subtitle">ITB = PAS tornozelo ÷ PAS braço (valores em mmHg)</p>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="pas-tornozelo">PAS do tornozelo (mmHg)</label>' +
                '<input id="pas-tornozelo" class="form-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Ex.: 114" data-field="pasTornozelo" value="' + escapeHtml(state.pasTornozelo) + '">' +
                '<span class="form-hint">Maior pressão sistólica no tornozelo (pediosa/tibial posterior).</span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pas-braco">PAS do braço (mmHg)</label>' +
                '<input id="pas-braco" class="form-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Ex.: 120" data-field="pasBraco" value="' + escapeHtml(state.pasBraco) + '">' +
                '<span class="form-hint">Maior pressão sistólica braquial bilateral.</span>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid" style="margin-top:1rem;">' +
              '<div class="form-group">' +
                '<span class="form-label">Área da ferida</span>' +
                '<div class="radio-group" role="radiogroup" aria-label="Área da ferida">' +
                  '<label class="radio-option">' +
                    '<input type="radio" name="ferida-area" value="lt100" data-field="area"' + (state.area === 'lt100' ? ' checked' : '') + '>' +
                    '<span>&lt; 100 cm²</span>' +
                  '</label>' +
                  '<label class="radio-option">' +
                    '<input type="radio" name="ferida-area" value="gte100" data-field="area"' + (state.area === 'gte100' ? ' checked' : '') + '>' +
                    '<span>&ge; 100 cm²</span>' +
                  '</label>' +
                '</div>' +
              '</div>' +
              '<div class="form-group">' +
                '<span class="form-label">Tempo de evolução</span>' +
                '<div class="radio-group" role="radiogroup" aria-label="Tempo de evolução">' +
                  '<label class="radio-option">' +
                    '<input type="radio" name="ferida-tempo" value="lt6m" data-field="tempo"' + (state.tempo === 'lt6m' ? ' checked' : '') + '>' +
                    '<span>&lt; 6 meses</span>' +
                  '</label>' +
                  '<label class="radio-option">' +
                    '<input type="radio" name="ferida-tempo" value="gte6m" data-field="tempo"' + (state.tempo === 'gte6m' ? ' checked' : '') + '>' +
                    '<span>&ge; 6 meses</span>' +
                  '</label>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="form-group" style="margin-top:1rem;">' +
              '<span class="form-label">Sinais de alerta clínicos</span>' +
              '<div class="checkbox-list">' + alertsHtml + '</div>' +
            '</div>' +

            '<div id="feridas-itb-output" style="margin-top:1.1rem;">' +
              renderItbResultInner(itbResult) +
            '</div>' +
          '</section>' +

          '<section class="card" aria-labelledby="etapa3-title">' +
            '<div class="card-header">' +
              '<span class="step-badge">Etapa 3</span>' +
              '<div>' +
                '<h2 class="card-title" id="etapa3-title">Seletor de Coberturas (Padrão APS Porto Alegre)</h2>' +
                '<p class="card-subtitle">Selecione o tipo de tecido/situação clínica e o exsudato ou apresentação</p>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="ferida-tissue">Tipo de tecido / situação clínica</label>' +
                '<select id="ferida-tissue" class="form-select" data-field="tissue">' + tissueOptionsHtml + '</select>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="ferida-presentation">Exsudato / apresentação</label>' +
                '<select id="ferida-presentation" class="form-select" data-field="presentation"' + (tissueOpt.presentations.length <= 1 ? ' disabled' : '') + '>' +
                  renderPresentationOptionsHtml(tissueOpt) +
                '</select>' +
              '</div>' +
            '</div>' +

            '<div id="feridas-coverage-output" style="margin-top:1rem;">' +
              renderCoverageOutputInner(coverage) +
            '</div>' +

            '<div class="insumos-card" aria-labelledby="insumos-title" style="margin-top:1.15rem;">' +
              '<h3 class="card-title" id="insumos-title" style="font-size:1rem;margin-bottom:0.6rem;">Cuidados gerais de insumos APS POA</h3>' +
              '<div class="insumos-grid">' + insumosHtml + '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="feridas-sidebar" aria-labelledby="etapa1-desktop-title">' +
          '<div class="card">' +
            '<div class="card-header">' +
              '<span class="step-badge">Etapa 1</span>' +
              '<div>' +
                '<h2 class="card-title" id="etapa1-desktop-title">Apoio Visual</h2>' +
                '<p class="card-subtitle">Clique em qualquer card para ampliar e ver dicas de reconhecimento</p>' +
              '</div>' +
            '</div>' +
            '<div class="gallery-grid">' + renderGalleryCardsHtml('desktop') + '</div>' +
          '</div>' +
        '</aside>' +
      '</div>' +

      '<button type="button" class="mobile-aid-fab btn btn-primary" data-action="open-drawer" aria-expanded="' + (state.mobileDrawerOpen ? 'true' : 'false') + '" aria-controls="feridas-mobile-drawer">Apoio Visual</button>' +

      '<div class="mobile-aid-drawer-backdrop' + (state.mobileDrawerOpen ? ' is-open' : '') + '" id="feridas-drawer-backdrop" data-action="close-drawer"' + (state.mobileDrawerOpen ? '' : ' aria-hidden="true"') + '></div>' +
      '<aside class="mobile-aid-drawer' + (state.mobileDrawerOpen ? ' is-open' : '') + '" id="feridas-mobile-drawer" role="dialog" aria-modal="true" aria-labelledby="etapa1-mobile-title" aria-hidden="' + (state.mobileDrawerOpen ? 'false' : 'true') + '"' + (state.mobileDrawerOpen ? '' : ' inert') + '>' +
        '<div class="mobile-aid-drawer-header">' +
          '<div>' +
            '<span class="step-badge">Etapa 1</span>' +
            '<h2 class="card-title" id="etapa1-mobile-title" style="margin-top:0.25rem;">Banco de Imagens de Referência</h2>' +
          '</div>' +
          '<button type="button" class="mobile-aid-drawer-close" data-action="close-drawer" aria-label="Fechar apoio visual">&times;</button>' +
        '</div>' +
        '<div class="mobile-aid-drawer-body">' +
          '<p class="card-subtitle" style="margin-bottom:0.75rem;">Toque em um card para ampliar. Arquivos locais em <code>/assets/feridas/</code>.</p>' +
          '<div class="gallery-grid">' + renderGalleryCardsHtml('mobile') + '</div>' +
        '</div>' +
      '</aside>' +

      '<div class="modal-backdrop' + (state.modalImageId ? ' is-open' : '') + '" id="feridas-modal-backdrop" data-action="modal-backdrop" aria-hidden="' + (state.modalImageId ? 'false' : 'true') + '">' +
        (state.modalImageId ? renderModalInner() : '') +
      '</div>';
  }

  function updateDynamicOutputs() {
    var itbContainer = rootEl.querySelector('#feridas-itb-output');
    if (itbContainer) {
      itbContainer.innerHTML = renderItbResultInner(evaluateItb());
    }
    var covContainer = rootEl.querySelector('#feridas-coverage-output');
    if (covContainer) {
      covContainer.innerHTML = renderCoverageOutputInner(getCurrentCoverage());
    }
    var soapTextEl = rootEl.querySelector('#feridas-soap-text');
    if (soapTextEl) {
      soapTextEl.textContent = buildSoapSummary();
    }
  }

  function updateDrawerUi() {
    var backdrop = rootEl.querySelector('#feridas-drawer-backdrop');
    var drawer = rootEl.querySelector('#feridas-mobile-drawer');
    var fab = rootEl.querySelector('.mobile-aid-fab');
    if (backdrop) {
      backdrop.classList.toggle('is-open', state.mobileDrawerOpen);
      backdrop.setAttribute('aria-hidden', state.mobileDrawerOpen ? 'false' : 'true');
    }
    if (drawer) {
      drawer.classList.toggle('is-open', state.mobileDrawerOpen);
      drawer.setAttribute('aria-hidden', state.mobileDrawerOpen ? 'false' : 'true');
      drawer.inert = !state.mobileDrawerOpen;
      if (state.mobileDrawerOpen) {
        drawer.removeAttribute('inert');
      } else {
        drawer.setAttribute('inert', '');
      }
    }
    if (fab) {
      fab.setAttribute('aria-expanded', state.mobileDrawerOpen ? 'true' : 'false');
    }
  }

  function updateModalUi() {
    var modalBackdrop = rootEl.querySelector('#feridas-modal-backdrop');
    if (!modalBackdrop) return;
    if (state.modalImageId) {
      modalBackdrop.innerHTML = renderModalInner();
      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      var closeBtn = modalBackdrop.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    } else {
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      modalBackdrop.innerHTML = '';
    }
  }

  function openImageModal(imageId, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement || null;
    state.modalImageId = imageId;
    state.modalZoomed = false;
    updateModalUi();
  }

  function closeImageModal() {
    if (!state.modalImageId) return;
    state.modalImageId = null;
    state.modalZoomed = false;
    updateModalUi();
    if (lastModalTrigger && document.contains(lastModalTrigger) && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  function toggleModalZoom() {
    state.modalZoomed = !state.modalZoomed;
    var stage = rootEl.querySelector('#feridas-modal-stage');
    var btn = rootEl.querySelector('.modal-zoom-btn');
    if (stage) {
      stage.classList.toggle('is-zoomed', state.modalZoomed);
    }
    if (btn) {
      btn.textContent = state.modalZoomed ? 'Reduzir zoom (1×)' : 'Ampliar zoom (1,6×)';
    }
  }

  function setDrawerOpen(isOpen) {
    state.mobileDrawerOpen = Boolean(isOpen);
    updateDrawerUi();
  }

  function reset() {
    state = cloneDefaultState();
    if (rootEl) {
      renderFull();
    }
    notify('Avaliação de ferida limpa.', 'info');
  }

  function handleInput(evt) {
    var target = evt.target;
    if (!target || !target.dataset) return;
    var field = target.dataset.field;
    if (field === 'pasTornozelo' || field === 'pasBraco') {
      state[field] = target.value;
      updateDynamicOutputs();
    }
  }

  function handleChange(evt) {
    var target = evt.target;
    if (!target || !target.dataset) return;
    var field = target.dataset.field;

    if (field === 'area' || field === 'tempo') {
      state[field] = target.value;
      updateDynamicOutputs();
    } else if (field === 'alerta') {
      var alertId = target.dataset.alertId;
      if (alertId && Object.prototype.hasOwnProperty.call(state.alertas, alertId)) {
        state.alertas[alertId] = Boolean(target.checked);
        updateDynamicOutputs();
      }
    } else if (field === 'tissue') {
      state.tissue = target.value;
      var tissueOpt = getCurrentTissueOption();
      state.presentation = tissueOpt.presentations[0].id;
      var presSelect = rootEl.querySelector('#ferida-presentation');
      if (presSelect) {
        presSelect.innerHTML = renderPresentationOptionsHtml(tissueOpt);
        presSelect.disabled = tissueOpt.presentations.length <= 1;
        presSelect.value = state.presentation;
      }
      updateDynamicOutputs();
    } else if (field === 'presentation') {
      state.presentation = target.value;
      updateDynamicOutputs();
    }
  }

  function handleClick(evt) {
    var target = evt.target;
    if (!target) return;

    // Fechar modal clicando fora do diálogo
    if (target.id === 'feridas-modal-backdrop' && state.modalImageId) {
      closeImageModal();
      return;
    }

    var actionEl = target.closest('[data-action]');
    if (!actionEl) return;

    var action = actionEl.dataset.action;

    if (action === 'copy-soap') {
      var summary = buildSoapSummary();
      copyToClipboard(summary).then(function (ok) {
        if (ok) {
          notify('Resumo SOAP copiado para a área de transferência!', 'success');
        } else {
          notify('Não foi possível copiar automaticamente. Use a prévia SOAP abaixo.', 'warning');
          if (!state.soapExpanded) {
            state.soapExpanded = true;
            var preview = rootEl.querySelector('#feridas-soap-preview');
            var toggleBtn = rootEl.querySelector('#feridas-toggle-soap-btn');
            if (preview) preview.hidden = false;
            if (toggleBtn) {
              toggleBtn.textContent = 'Ocultar prévia SOAP';
              toggleBtn.setAttribute('aria-expanded', 'true');
            }
          }
        }
      });
    } else if (action === 'reset-form') {
      reset();
    } else if (action === 'toggle-soap') {
      state.soapExpanded = !state.soapExpanded;
      var previewEl = rootEl.querySelector('#feridas-soap-preview');
      if (previewEl) {
        previewEl.hidden = !state.soapExpanded;
      }
      actionEl.textContent = state.soapExpanded ? 'Ocultar prévia SOAP' : 'Ver prévia SOAP';
      actionEl.setAttribute('aria-expanded', state.soapExpanded ? 'true' : 'false');
    } else if (action === 'open-image-modal') {
      var imageId = actionEl.dataset.imageId;
      if (imageId) openImageModal(imageId, actionEl);
    } else if (action === 'close-modal') {
      closeImageModal();
    } else if (action === 'toggle-zoom') {
      toggleModalZoom();
    } else if (action === 'open-drawer') {
      setDrawerOpen(true);
    } else if (action === 'close-drawer') {
      setDrawerOpen(false);
    }
  }

  function handleEscape() {
    if (state.modalImageId) {
      closeImageModal();
    } else if (state.mobileDrawerOpen) {
      setDrawerOpen(false);
    }
  }

  function init() {
    rootEl = document.getElementById('feridas-root');
    if (!rootEl) return;

    renderFull();

    if (!listenersBound) {
      rootEl.addEventListener('input', handleInput);
      rootEl.addEventListener('change', handleChange);
      rootEl.addEventListener('click', handleClick);
      document.addEventListener('pele:escape', handleEscape);
      listenersBound = true;
    }
  }

  window.PeleFeridas = {
    init: init,
    reset: reset,
    buildSoapSummary: buildSoapSummary
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
