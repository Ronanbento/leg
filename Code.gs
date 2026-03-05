/**
 * @fileoverview Módulo de configuração do Painel FNP.
 * Centraliza nomes de abas, cabeçalhos de colunas, URLs de API,
 * mapeamento de siglas e domínios confiáveis para notícias.
 */

const Config = {

  // ===================== NOMES DAS ABAS =====================
  SHEET_PRIORIDADES : 'Prioridades',
  SHEET_NOTICIAS    : 'Noticias',
  SHEET_CONSELHOS   : 'Monitoramento Conselhos',
  SHEET_BUSCA_FNP   : 'Busca FNP',
  SHEET_LOGS        : 'Logs',

  // ===================== COLUNAS – ABA PRIORIDADES =====================
  PRIORIDADES_HEADERS: [
    'Proposição',
    'Ementa Resumida',
    'Tema',
    'Status da Tramitação',
    'Impacto Central (Estados/Municípios)',
    'Local',
    'Pauta',
    'Próximos Eventos/Ações Esperadas',
    'Interlocutores Estratégicos (Relatores, Lideranças, Técnicos)',
    'Prioridade FNP',
    'Ações de Incidência da FNP (realizadas e planejadas)',
    'Posicionamento da FNP',
    'Riscos e Oportunidades',
    'Link'
  ],

  // Atalhos para facilitar referência no código
  COL_PROPOSICAO          : 'Proposição',
  COL_EMENTA_RESUMIDA     : 'Ementa Resumida',
  COL_TEMA                : 'Tema',
  COL_STATUS              : 'Status da Tramitação',
  COL_IMPACTO             : 'Impacto Central (Estados/Municípios)',
  COL_PRIORIDADE_FNP      : 'Prioridade FNP',
  COL_LOCAL               : 'Local',
  COL_PROXIMOS_EVENTOS    : 'Próximos Eventos/Ações Esperadas',
  COL_INTERLOCUTORES      : 'Interlocutores Estratégicos (Relatores, Lideranças, Técnicos)',
  COL_ACOES_INCIDENCIA    : 'Ações de Incidência da FNP (realizadas e planejadas)',
  COL_POSICIONAMENTO      : 'Posicionamento da FNP',
  COL_RISCOS_OPORTUNIDADES: 'Riscos e Oportunidades',
  COL_CASA                : 'Casa',
  COL_PAUTA               : 'Pauta',
  COL_ULTIMA_MOV          : 'Última Movimentação',
  COL_LINK                : 'Link',

  // ── Colunas que o script PODE alterar ──
  AUTO_COLS: [
    'Ementa Resumida',
    'Tema',
    'Status da Tramitação',
    'Impacto Central (Estados/Municípios)',
    'Local',
    'Pauta',
    'Próximos Eventos/Ações Esperadas',
    'Interlocutores Estratégicos (Relatores, Lideranças, Técnicos)',
    'Link'
  ],

  // ── Colunas protegidas (uso manual/político) ──
  PROTECTED_COLS: [
    'Proposição',
    'Prioridade FNP',
    'Ações de Incidência da FNP (realizadas e planejadas)',
    'Posicionamento da FNP',
    'Riscos e Oportunidades'
  ],

  // ===================== COLUNAS – OUTRAS ABAS =====================
  NOTICIAS_HEADERS: ['Proposição', 'Data da Coleta', 'Data da Matéria', 'Título', 'Link', 'Fonte'],
  CONSELHOS_HEADERS: ['Data', 'Entidade', 'Proposição Citada', 'Link', 'Contexto/Resumo', 'Possível Impacto (Inferido)'],
  BUSCA_HEADERS: ['Data', 'Gatilho', 'Título', 'Link', 'Resumo'],

  // ===================== API & MODELOS =====================
  CAMARA_BASE_URL : 'https://dadosabertos.camara.leg.br/api/v2',
  SENADO_BASE_URL : 'https://legis.senado.leg.br/dadosabertos',
  GOOGLE_NEWS_RSS : 'https://news.google.com/rss/search?q=',
  
  GEMINI_API_KEY: 'AIzaSyC-gm26jA0sIgrFAAgvljiLMqX7pe4WRPM',
  GEMINI_API_KEY_PROP: 'GEMINI_API_KEY',
  GEMINI_MODEL: 'gemini-2.0-flash',

  // ===================== SCRAPING =====================
  CAMARA_FICHA_URL: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=',

  // ===================== PERFORMANCE E LIMITES =====================
  RETRY_ATTEMPTS      : 3,
  RETRY_DELAY_MS      : 2000,
  FETCH_SLEEP_MS      : 150,
  GEMINI_RPM_DELAY_MS : 20000, // 20s para respeitar Free Tier com segurança
  CACHE_EXPIRATION_SEC: 21600, // 6h
  MAX_EXECUTION_MS    : 1000 * 60 * 5, // 5 min para Apps Script

  // ===================== MAPEAMENTO DE SIGLAS =====================
  SIGLA_MAP: {
    'PL'  : 'PL',
    'PLP' : 'PLP',
    'PEC' : 'PEC',
    'MP'  : 'MPV',
    'MPV' : 'MPV',
    'PDC' : 'PDC',
    'PDL' : 'PDL',
    'PLN' : 'PLN',
    'PLS' : 'PLS',
    'PLC' : 'PLC',
    'VET' : 'VET',
    'VETO': 'VET',
    'EC'  : 'EC'
  },

  SIGLAS_SEM_API: ['VET', 'VETO', 'EC'],

  // ===================== NOTÍCIAS – DOMÍNIOS CONFIÁVEIS =====================
  TRUSTED_DOMAINS: [
    'congressoemfoco.uol.com.br', 'congressoemfoco.com.br',
    'camara.leg.br', 'senado.leg.br', 'jota.info',
    'uol.com.br', 'folha.uol.com.br', 'estadao.com.br',
    'valor.globo.com', 'fnp.org.br'
  ],

  EXCLUDED_NEWS_TERMS: [
    'cldf', 'câmara legislativa', 'câmara municipal',
    'assembleia legislativa', 'alesp', 'alerj', 'almg',
    'folha.pe', 'folhabv', 'folha de pernambuco', 'folha de boa vista'
  ],

  // ===================== ENTIDADES CONSELHOS =====================
  CONSELHO_ENTITIES: ['Comsefaz', 'Consed', 'Conasems', 'Abrasf', 'CNM'],

  // ===================== PROPRIEDADES DO SCRIPT =====================
  getProperty: function(key) {
    return PropertiesService.getScriptProperties().getProperty(key);
  }
};


/**
 * @fileoverview Funções utilitárias do Painel FNP.
 */

/**
 * Converte texto de proposição em objeto {sigla, numero, ano}.
 */
function parseProposicao(rawId) {
  if (!rawId) return null;
  var text = String(rawId).trim().toUpperCase().replace(/(\d)\.(\d)/g, '$1$2');
  var m = text.match(/\b([A-Z]{2,4})\s*[\.\-]?\s*(\d+)\s*[\/\-]?\s*(\d{4})\b/);
  if (!m) return null;

  var sigla = m[1];
  if (sigla === 'MP') sigla = 'MPV';
  if (Config.SIGLA_MAP[sigla]) sigla = Config.SIGLA_MAP[sigla];

  return { sigla: sigla, numero: m[2], ano: m[3] };
}

function isSemApi(rawId) {
  var p = parseProposicao(rawId);
  return p ? Config.SIGLAS_SEM_API.includes(p.sigla) : false;
}

/**
 * Hiperlinks parciais em células.
 */
function extractLinkFromCell(richTextValue) {
  if (!richTextValue) return null;
  var global = richTextValue.getLinkUrl();
  if (global) return global;
  var runs = richTextValue.getRuns();
  for (var r of runs) {
    if (r.getLinkUrl()) return r.getLinkUrl();
  }
  return null;
}

/**
 * Formatação e Fetch.
 */
function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) return '';
  return Utilities.formatDate(new Date(date), Session.getScriptTimeZone(), 'dd/MM/yyyy');
}

function fetchWithRetry(url, options = {}) {
  options.muteHttpExceptions = true;
  for (let i = 0; i < Config.RETRY_ATTEMPTS; i++) {
    try {
      if (i > 0) Utilities.sleep(Config.RETRY_DELAY_MS * Math.pow(2, i-1));
      let res = UrlFetchApp.fetch(url, options);
      let code = res.getResponseCode();
      if (code === 200 || code === 404) return res;
      if (code === 504) return res; // Pula imediatamente se for 504 (timeout clássico da câmara)
    } catch(e) {}
  }
  return { getResponseCode: () => 500 };
}

function cachedFetch(key, fetchFn) {
  var cache = CacheService.getScriptCache();
  var cached = cache.get(key);
  if (cached) try { return JSON.parse(cached); } catch(e) {}

  var res = fetchFn();
  if (res) {
    try {
      cache.put(key, JSON.stringify(res), Math.min(Config.CACHE_EXPIRATION_SEC || 21600, 21600));
    } catch(e) { log('[CacheService] Falha ao gravar no cache: ' + e.message, 'WARN'); }
  }
  return res;
}

/**
 * Logging.
 */
function log(msg, level = 'INFO') {
  console.log(`[${level}] ${msg}`);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(Config.SHEET_LOGS);
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet(Config.SHEET_LOGS);
      sheet.appendRow(['Timestamp', 'Level', 'Message']);
    }
    if (sheet.getLastRow() > 500) sheet.deleteRows(2, 50);
    sheet.appendRow([new Date(), level, msg]);
  } catch(e) {}
}

function getColIdx(headers, name) {
  if (!headers || typeof headers.length === 'undefined') return -1;
  let lowerName = String(name).trim().toLowerCase();
  for (let i = 0; i < headers.length; i++) {
    if (String(headers[i]).trim().toLowerCase() === lowerName) {
      return i;
    }
  }
  // Fallback para similaridade se não achar exato (útil se as aspas/ênfases mudarem)
  for (let i = 0; i < headers.length; i++) {
    if (String(headers[i]).toLowerCase().includes(lowerName)) {
      return i;
    }
  }
  return -1;
}




/**
 * @fileoverview Módulo da API da Câmara dos Deputados.
 * Busca detalhes de proposições, tramitações, relator/autor e pauta.
 */

/**
 * Busca atualizações de uma proposição na Câmara.
 */
function fetchCamaraUpdates(rawId, link) {
  var apiId = _extractCamaraId(rawId, link) || _searchCamaraId(rawId);
  if (!apiId) return null;

  return cachedFetch('camara_prop_' + apiId, () => _fetchCamaraDetails(apiId));
}

/** @private */
function _fetchCamaraDetails(apiId) {
  try {
    var url = Config.CAMARA_BASE_URL + '/proposicoes/' + apiId;
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    if (res.getResponseCode() !== 200) return null;

    var dados = JSON.parse(res.getContentText()).dados;
    var status = dados.statusProposicao || dados.ultimoStatus || {};
    
    // Tramitações e Histórico
    var tramitacoes = _fetchCamaraTramitacoes(apiId);
    var history = tramitacoes.slice(-5).reverse().map(t => 
      `${formatDate(new Date(t.dataHora))}: ${t.despacho || t.descricaoTramitacao} (${t.siglaOrgao || ''})`
    ).join('\n');

    return {
      apiId: String(apiId),
      status: status.descricaoTramitacao || status.descricaoSituacao || 'Em andamento',
      location: status.siglaOrgao ? `${status.siglaOrgao} - ${status.descricaoSituacao || ''}` : 'Câmara dos Deputados',
      lastMovement: status.despacho || '',
      history: history,
      ementa: dados.ementa || '',
      link: 'https://www.camara.leg.br/propostas-legislativas/' + apiId,
      relator: _extractRelatorCamara(tramitacoes),
      autor: _fetchCamaraAutor(apiId),
      autorUrgencia: _extractAutorUrgencia(tramitacoes)
    };
  } catch (e) {
    log(`[Câmara] Erro ID ${apiId}: ${e.message}`, 'ERROR');
    return null;
  }
}

/** @private Extração de autor de requerimento de urgência */
function _extractAutorUrgencia(tramitacoes) {
  if (!tramitacoes) return '';
  for (var t of tramitacoes) {
    var desc = (t.despacho || '').toLowerCase();
    if (desc.includes('urgência') || desc.includes('art. 155') || desc.includes('art.155')) {
      var m = t.despacho.match(/pelo\s+(?:Sr\.\s+)?(?:Deputado\s+)?([A-ZÀ-Úa-zà-ú\s]+(?:\([A-Za-z0-9\s]+-[A-Z]{2}\))?)/i);
      if (m) return m[1].trim();
      var m2 = t.despacho.match(/Autor:\s*([A-ZÀ-Úa-zà-ú\s]+(?:\([A-Za-z0-9\s]+-[A-Z]{2}\))?)/i);
      if (m2) return m2[1].trim();
    }
  }
  return '';
}

/** @private */
function _extractCamaraId(rawId, link) {
  if (link) {
    var m = link.match(/idProposicao=(\d+)/) || link.match(/propostas-legislativas\/(\d+)/);
    if (m) return m[1];
  }
  return /^\d+$/.test(String(rawId).trim()) ? String(rawId).trim() : null;
}

/** @private Search por sigla/número/ano */
function _searchCamaraId(rawId) {
  var p = parseProposicao(rawId);
  if (!p || Config.SIGLAS_SEM_API.includes(p.sigla)) return null;

  var url = `${Config.CAMARA_BASE_URL}/proposicoes?siglaTipo=${p.sigla}&numero=${p.numero}&ano=${p.ano}&ordem=ASC&ordenarPor=id`;
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var dados = JSON.parse(res.getContentText()).dados;
    return dados && dados.length > 0 ? String(dados[0].id) : null;
  } catch (e) { return null; }
}

/** @private */
function _fetchCamaraTramitacoes(apiId) {
  var url = `${Config.CAMARA_BASE_URL}/proposicoes/${apiId}/tramitacoes`;
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    return JSON.parse(res.getContentText()).dados || [];
  } catch (e) { return []; }
}

/** @private */
function _extractRelatorCamara(tramitacoes) {
  if (!tramitacoes) return '';
  var sorted = tramitacoes.slice().sort((a, b) => new Date(b.dataHora) - new Date(a.dataHora));
  for (var t of sorted) {
    var desc = t.despacho || '';
    var m = desc.match(/[Dd]esignad[oa]\s+[Rr]elator[a]?[,:\s]+(?:Dep\.?\s*|Deputad[oa]\s+)?([A-ZÀ-Úa-zà-ú\s]+(?:\([A-Za-z0-9\s]+-[A-Z]{2}\))?)/);
    if (m) return m[1].trim();
  }
  return '';
}

/** @private */
function _fetchCamaraAutor(apiId) {
  var url = `${Config.CAMARA_BASE_URL}/proposicoes/${apiId}/autores`;
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var dados = JSON.parse(res.getContentText()).dados;
    return dados && dados.length > 0 ? dados[0].nome : '';
  } catch (e) { return ''; }
}

/**
 * Pauta/Agenda da Câmara
 */
function getCamaraAgendaBatch() {
  var cache = new Map();
  var today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var url = `${Config.CAMARA_BASE_URL}/eventos?dataInicio=${today}&itens=100`;

  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var events = JSON.parse(res.getContentText()).dados || [];
    
    var requests = [];
    events.forEach(e => {
      requests.push({ url: `${Config.CAMARA_BASE_URL}/eventos/${e.id}/pauta`, muteHttpExceptions: true });
    });

    if (requests.length > 0) {
      // Chunk limits of 50 concurrent allowed by Google Apps Script limits for fetchAll
      // Let's assume there's under 50, but we can do chunks if needed. We'll pass all of them.
      var responses = UrlFetchApp.fetchAll(requests);
      
      for (var i = 0; i < events.length; i++) {
        if (responses[i].getResponseCode() === 200) {
          try {
            var itens = JSON.parse(responses[i].getContentText()).dados || [];
            itens.forEach(it => {
              var pid = it.proposicao?.id || it.codProposicao;
              if (pid) cache.set(String(pid), `Sim - ${events[i].descricaoTipo} em ${formatDate(new Date(events[i].dataHoraInicio))}`);
            });
          } catch(err) {}
        }
      }
    }
  } catch(e) { log('[Câmara] Erro Agenda: ' + e.message, 'ERROR'); }
  return cache;
}

/**
 * Scraping para detalhes específicos (regime de tramitação oficial)
 */
function scrapeCamaraFichaTramitacao(apiId) {
  var url = Config.CAMARA_FICHA_URL + apiId + '&fichaAmigavel=nao';
  try {
    var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    
    var html = res.getContentText();
    var $ = Cheerio.load(html);
    
    var regime = $('dt:contains("Regime de Tramita")').next('dd').text().trim();
    var situacao = $('dt:contains("Situa")').next('dd').text().trim();
    
    return {
      regime: regime,
      situacao: situacao,
      hasUrgencia: regime.toLowerCase().includes('urgência') || regime.toLowerCase().includes('155')
    };
  } catch(e) { return null; }
}



/**
 * @fileoverview Módulo da API do Senado Federal.
 * Busca detalhes de matérias, tramitações, relator/autor e agenda.
 */

/**
 * Busca atualizações de uma proposição no Senado.
 */
function fetchSenadoUpdates(rawId, link) {
  var codigo = _extractSenadoCode(rawId, link) || _searchSenadoCode(rawId);
  if (!codigo) return null;

  return cachedFetch('senado_prop_' + codigo, () => _fetchSenadoDetails(codigo));
}

/** @private */
function _fetchSenadoDetails(codigo) {
  try {
    var url = Config.SENADO_BASE_URL + '/materia/movimentacoes/' + codigo;
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    if (res.getResponseCode() !== 200) return null;

    var mat = JSON.parse(res.getContentText()).MovimentacaoMateria.Materia;
    var tramitacoes = Array.isArray(mat.Tramitacoes.Tramitacao) ? mat.Tramitacoes.Tramitacao : [mat.Tramitacoes.Tramitacao];
    tramitacoes.sort((a,b) => new Date(b.DataTramitacao) - new Date(a.DataTramitacao));

    var latest = tramitacoes[0] || {};
    var history = tramitacoes.slice(0, 5).map(t => 
      `${formatDate(new Date(t.DataTramitacao + 'T12:00:00'))}: ${t.TextoTramitacao || t.DescricaoTramitacao}`
    ).join('\n');

    var matInfo = _fetchSenadoMateriaInfo(codigo);

    return {
      apiId: String(codigo),
      status: latest.DescricaoSituacao || latest.DescricaoTramitacao || 'Em andamento',
      location: _formatSenadoLocal(latest),
      lastMovement: latest.TextoTramitacao || '',
      history: history,
      ementa: matInfo.ementa || mat.EmentaMateria || '',
      link: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/' + codigo,
      relator: matInfo.relator || _extractRelatorSenado(tramitacoes),
      autor: matInfo.autor || ''
    };
  } catch (e) { return null; }
}

/** @private */
function _fetchSenadoMateriaInfo(codigo) {
  try {
    var url = Config.SENADO_BASE_URL + '/materia/' + codigo;
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    if (res.getResponseCode() !== 200) return {};
    
    var json = JSON.parse(res.getContentText());
    var m = json.DetalheMateria?.Materia || json.MateriaParlamentar?.Materia;
    if (!m) return {};

    var autor = '';
    if (m.Autoria?.Autor) {
      var arr = Array.isArray(m.Autoria.Autor) ? m.Autoria.Autor : [m.Autoria.Autor];
      var a = arr[0];
      var nomeAutor = a.NomeAutor || a.NomeParlamentar || '';
      var siglaPartidoAutor = a.IdentificacaoParlamentar?.SiglaPartidoParlamentar || '';
      var ufAutor = a.IdentificacaoParlamentar?.UfParlamentar || '';
      
      autor = nomeAutor;
      if (siglaPartidoAutor) autor += ' (' + siglaPartidoAutor + (ufAutor ? '/' + ufAutor : '') + ')';
      if (arr.length > 1) autor += ' e outros';
    }

    var relator = '';
    if (m.Relatoria?.Relator) {
      var r = Array.isArray(m.Relatoria.Relator) ? m.Relatoria.Relator[0] : m.Relatoria.Relator;
      var nomeRelator = r.NomeParlamentar || r.IdentificacaoParlamentar?.NomeParlamentar || '';
      var siglaPartidoRelator = r.IdentificacaoParlamentar?.SiglaPartidoParlamentar || r.SiglaPartidoParlamentar || '';
      var ufRelator = r.IdentificacaoParlamentar?.UfParlamentar || r.UfParlamentar || '';
      
      relator = nomeRelator;
      if (siglaPartidoRelator) relator += ' (' + siglaPartidoRelator + (ufRelator ? '/' + ufRelator : '') + ')';
    }

    return { ementa: m.DadosBasicosMateria?.EmentaMateria || '', autor: autor, relator: relator };
  } catch(e) { return {}; }
}

/** @private */
function _extractSenadoCode(rawId, link) {
  if (link) {
    var m = link.match(/materia\/(\d+)/);
    if (m) return m[1];
  }
  return /^\d+$/.test(String(rawId).trim()) ? String(rawId).trim() : null;
}

/** @private */
function _searchSenadoCode(rawId) {
  var p = parseProposicao(rawId);
  if (!p) return null;
  var sigla = (p.sigla === 'PL') ? 'PLS' : p.sigla; // Senado usa PLS
  var url = `${Config.SENADO_BASE_URL}/materia/pesquisa/lista?sigla=${sigla}&numero=${p.numero}&ano=${p.ano}`;
  
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var json = JSON.parse(res.getContentText());
    var m = json.PesquisaBasicaMateria?.Materias?.Materia;
    if (Array.isArray(m)) m = m[0];
    return m?.IdentificacaoMateria?.CodigoMateria || m?.CodigoMateria ? String(m.IdentificacaoMateria?.CodigoMateria || m.CodigoMateria) : null;
  } catch(e) { return null; }
}

/** @private */
function _formatSenadoLocal(latest) {
  if (latest.IdentificacaoTramitacao?.LocalTramitacao) {
    var lt = latest.IdentificacaoTramitacao.LocalTramitacao;
    return (lt.SiglaLocal ? lt.SiglaLocal + ' - ' : '') + lt.NomeLocal;
  }
  return 'Senado Federal';
}

/** @private */
function _extractRelatorSenado(tramitacoes) {
  for (var t of tramitacoes) {
    if (t.NomeRelator) return t.NomeRelator;
    var m = (t.TextoTramitacao || '').match(/[Dd]esignad[oa]\s+[Rr]elator[a]?[,:\s]+(?:Sen\.?\s*)?([A-ZÀ-Úa-zà-ú\s]+)/);
    if (m) return m[1].trim();
  }
  return '';
}

/**
 * Pauta/Agenda do Senado em Lote
 */
function getSenadoAgendaBatch() {
  var cache = new Map();
  var d = new Date();
  var start = Utilities.formatDate(d, 'GMT-3', 'yyyyMMdd');
  d.setDate(d.getDate() + 3);
  var end = Utilities.formatDate(d, 'GMT-3', 'yyyyMMdd');
  
  var url = `${Config.SENADO_BASE_URL}/comissao/agenda/${start}/${end}`;
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var json = JSON.parse(res.getContentText());
    var reunioesArr = json.AgendaReuniao?.Reunioes?.Reuniao || json.AgendaReuniao?.Reuniao || [];
    if (!Array.isArray(reunioesArr)) reunioesArr = [reunioesArr];

    reunioesArr.forEach(r => {
      var info = `Sim - ${formatDate(new Date(r.Data || r.DataReuniao))} (${r.Colegiado?.SiglaComissao || 'Senado'})`;
      var mats = r.Materias?.Materia || r.PautaReuniao?.Materia || [];
      if (!Array.isArray(mats)) mats = [mats];
      mats.forEach(m => {
        var cod = m.Codigo || m.CodigoMateria || m.IdentificacaoMateria?.CodigoMateria;
        if (cod) cache.set(String(cod), info);
      });
    });
  } catch(e) {}
  return cache;
}

/**
 * Scraping básico para complementar dados
 */
function scrapeSenadoFicha(codigo) {
  var url = 'https://www25.senado.leg.br/web/atividade/materias/-/materia/' + codigo;
  try {
    var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    var html = res.getContentText();
    var $ = Cheerio.load(html);
    
    return {
      ultimoEstado: $('label:contains("Último estado")').next('span').text().trim(),
      regime: $('label:contains("Natureza")').next('span').text().trim(),
      situacao: $('label:contains("Situação atual")').next('span').text().trim()
    };
  } catch(e) { return null; }
}




/**
 * @fileoverview API/Scraper para o Congresso Nacional (VET, MPV, CN).
 */

function fetchCongressoUpdates(rawId, link) {
  var p = parseProposicao(rawId);
  if (!p || !['VET', 'MPV', 'CN'].includes(p.sigla)) return null;

  var id = (link && link.match(/\/detalhe\/(\d+)/)) ? link.match(/\/detalhe\/(\d+)/)[1] : null;
  return id ? cachedFetch('cn_id_' + id, () => _fetchMateriaSenadoById(id)) : 
              cachedFetch('cn_prop_' + p.sigla + p.numero, () => _fetchCongressoBySearch(p));
}

/** @private */
function _fetchCongressoBySearch(p) {
  var sigla = (p.sigla === 'VET') ? 'VETO' : p.sigla;
  var url = `${Config.SENADO_BASE_URL}/materia/pesquisa/lista?sigla=${sigla}&numero=${p.numero}&ano=${p.ano}`;
  try {
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    var json = JSON.parse(res.getContentText());
    var m = json.PesquisaBasicaMateria?.Materias?.Materia;
    if (Array.isArray(m)) m = m[0];
    var cod = m?.IdentificacaoMateria?.CodigoMateria || m?.CodigoMateria;
    return cod ? _fetchMateriaSenadoById(cod) : null;
  } catch(e) { return null; }
}

/** @private */
function _fetchMateriaSenadoById(codigo) {
  try {
    var url = Config.SENADO_BASE_URL + '/materia/' + codigo;
    var res = fetchWithRetry(url, { headers: { 'Accept': 'application/json' } });
    if (res.getResponseCode() !== 200) return null;
    var m = JSON.parse(res.getContentText()).DetalheMateria.Materia;

    var status = m.SituacaoAtual?.Autuacoes?.Autuacao;
    if (Array.isArray(status)) status = status[0];

    var history = (m.Tramitacoes?.Tramitacao || []).slice(0, 5).map(t => 
      `${formatDate(new Date(t.DataTramitacao))}: ${t.Despacho || t.DescricaoTramitacao}`
    ).join('\n');

    return {
      apiId: String(codigo),
      status: status?.Situacao?.DescricaoSituacao || 'Tramitando',
      location: status?.Local?.SiglaLocal || 'Congresso Nacional',
      lastMovement: (Array.isArray(m.Tramitacoes?.Tramitacao) ? m.Tramitacoes.Tramitacao[0] : m.Tramitacoes?.Tramitacao)?.Despacho || '',
      history: history,
      ementa: m.DadosBasicosMateria?.EmentaMateria || '',
      link: 'https://www.congressonacional.leg.br/materias/pesquisa/-/materia/' + codigo,
      relator: _extractRelatorCongresso(m),
      autor: m.Autoria?.Autor?.NomeAutor || m.Autoria?.Autor?.[0]?.NomeAutor || ''
    };
  } catch(e) { return null; }
}

/** @private */
function _extractRelatorCongresso(m) {
  var rel = m.Relatoria?.Relator;
  if (!rel) return '';
  var r = Array.isArray(rel) ? rel[0] : rel;
  var nome = r.IdentificacaoParlamentar?.NomeParlamentar || r.NomeParlamentar || '';
  var partido = r.IdentificacaoParlamentar?.SiglaPartidoParlamentar || '';
  var uf = r.IdentificacaoParlamentar?.UfParlamentar || '';
  return nome + (partido ? ` (${partido}-${uf})` : '');
}


/**
 * @fileoverview Módulo de busca de notícias legislativas.
 */

function fetchNoticiasParaProposicao(proposicao, apiId, casa) {
  var p = parseProposicao(proposicao);
  var query = p ? `${p.sigla} ${p.numero}/${p.ano}` : proposicao.substring(0, 50);
  if (p && p.numero.length < 3) query += ' (congresso OR câmara OR senado)';
  
  return fetchGoogleNewsRSS(query, 8);
}

function fetchGoogleNewsRSS(query, maxResults = 5, trustedOnly = true) {
  var url = `${Config.GOOGLE_NEWS_RSS}${encodeURIComponent(query)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
  try {
    var res = fetchWithRetry(url);
    if (res.getResponseCode() !== 200) return [];

    var xml = res.getContentText();
    var root = XmlService.parse(xml).getRootElement();
    var channel = root.getChild('channel');
    if (!channel) return [];
    
    var items = channel.getChildren('item') || [];
    var results = [];

    for (var i = 0; i < items.length; i++) {
      if (results.length >= maxResults) break;
      var item = items[i];
      var titleEl = item.getChild('title');
      var linkEl = item.getChild('link');
      var sourceEl = item.getChild('source');
      var dateEl = item.getChild('pubDate');

      var title = titleEl ? titleEl.getText() : '';
      var link = linkEl ? linkEl.getText() : '';
      var source = sourceEl ? sourceEl.getText() : '';
      
      var isTrusted = !trustedOnly || Config.TRUSTED_DOMAINS.some(d => link.includes(d) || source.toLowerCase().includes(d.split('.')[0]));
      var isExcluded = trustedOnly && Config.EXCLUDED_NEWS_TERMS.some(t => title.toLowerCase().includes(t));

      if (isTrusted && !isExcluded) {
        var d = dateEl ? new Date(dateEl.getText()) : new Date();
        results.push({
          title: title,
          link: link,
          pubDate: isNaN(d.getTime()) ? '' : formatDate(d),
          source: source || 'Google News',
          coletaDate: formatDate(new Date())
        });
      }
    }
    return results;
  } catch(e) { log('[GoogleNews] Erro: ' + e.message, 'ERROR'); return []; }
}

/**
 * Busca Google News SEM filtro de domínio (para conselhos e buscas amplas).
 * @param {string} query
 * @param {number} maxResults
 * @return {Array<Object>}
 */
function fetchGoogleNewsRSSNoFilter(query, maxResults) {
  maxResults = maxResults || 5;

  var url = Config.GOOGLE_NEWS_RSS +
    encodeURIComponent(query) +
    '&hl=pt-BR&gl=BR&ceid=BR:pt-419';

  try {
    var response = fetchWithRetry(url, {
      headers: { 'Accept': 'application/rss+xml, application/xml, text/xml' }
    });

    if (response.getResponseCode() !== 200) return [];

    var xml = response.getContentText();
    var doc = XmlService.parse(xml);
    var root = doc.getRootElement();
    var channel = root.getChild('channel');
    if (!channel) return [];

    var items = channel.getChildren('item');
    var results = [];

    for (var i = 0; i < items.length && results.length < maxResults; i++) {
      var item = items[i];

      var titleEl  = item.getChild('title');
      var linkEl   = item.getChild('link');
      var dateEl   = item.getChild('pubDate');
      var sourceEl = item.getChild('source');

      var title   = titleEl  ? titleEl.getText()  : '';
      var link    = linkEl   ? linkEl.getText()    : '';
      var pubDate = dateEl   ? dateEl.getText()    : '';
      var source  = sourceEl ? sourceEl.getText()  : '';

      // Formata data
      var formattedDate = pubDate;
      if (pubDate) {
        var parsedDate = new Date(pubDate);
        if (!isNaN(parsedDate.getTime())) {
          formattedDate = formatDate(parsedDate);
        }
      }

      results.push({
        title: title,
        link: link,
        pubDate: formattedDate,
        source: source || extractDomain(link)
      });
    }

    return results;
  } catch (e) {
    log('[GoogleNews] Erro na busca sem filtro por "' + query + '": ' + e.message, 'ERROR');
    return [];
  }
}


/**
 * @fileoverview Módulo de monitoramento de conselhos.
 */

function fetchConselhoNews(entity, maxResults = 10) {
  // Query focada: nome do conselho + contexto municipalista/legislativo
  var query = `"${entity}" (municípios OR estados OR tributária OR legislativo)`;
  return fetchGoogleNewsRSS(query, maxResults, false); // trustedOnly = false
}

function identificarProposicaoNoTitulo(titulo, props) {
  if (!titulo || !props) return '';
  var t = titulo.toUpperCase();
  for (var p of props) {
    if (!p) continue;
    if (t.includes(String(p).toUpperCase())) return p;
    var m = String(p).match(/(\d+\/\d{4})/);
    if (m && t.includes(m[0])) return p;
  }
  return '';
}


/**
 * @fileoverview Integração com Google Gemini Pro.
 * Inclui o Circuit Breaker (Disjuntor) para evitar erros 429 persistentes.
 */

/**
 * Analisa uma proposição usando o Gemini.
 * @param {Object} item Objeto contendo os dados da linha.
 * @return {Object|null}
 */
function geminiAnalisarImpactoClima(item) {
  var apiKey = Config.GEMINI_API_KEY;
  try {
    var pKey = Config.getProperty(Config.GEMINI_API_KEY_PROP);
    if (pKey) apiKey = pKey;
  } catch(e) {}

  if (!apiKey) return null;

  var noticiasTexto = (item._noticias || []).map(n => `- ${n.titulo} (${n.fonte})`).join('\n');
  var conselhosTexto = (item._conselhos || []).map(c => `- ${c.entidade}: ${c.titulo}`).join('\n');

  var prompt = 
    "Você é um consultor legislativo da Frente Nacional de Prefeitos (FNP).\n" +
    "Analise a proposição abaixo e retorne APENAS um JSON válido.\n\n" +
    "=== DADOS ===\n" +
    "Proposição: " + (item['Proposição'] || '') + "\n" +
    "Ementa: " + (item['Ementa Resumida'] || '') + "\n" +
    "Status: " + (item['Status da Tramitação'] || '') + "\n\n" +
    "=== NOTÍCIAS ===\n" + (noticiasTexto || 'Nenhuma') + "\n\n" +
    "=== CONSELHOS ===\n" + (conselhosTexto || 'Nenhum') + "\n\n" +
    "--- SCHEMA JSON ---\n" +
    "{\n" +
    "  \"tema\": \"(Saúde/Educação/Tributário/Segurança/Meio Ambiente/Administração/Finanças/Social/Tecnologia/Trabalho)\",\n" +
    "  \"impacto_central\": \"(Resumo executivo de 1 frase)\",\n" +
    "  \"clima_politico\": \"(Favorável/Neutro/Em Disputa)\",\n" +
    "  \"riscos_oportunidades\": \"(Identifique 1 ponto crítico)\",\n" +
    "  \"proximos_passos\": \"(O que esperar concretamente nos próximos dias? Ignore burocracias vazias.)\"\n" +
    "}\n\n" +
    "FOCO: Impacto fiscal e autonomia dos municípios.";

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + Config.GEMINI_MODEL + ':generateContent?key=' + apiKey;
  
  var payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
  };

  // Retry com backoff (15s, 30s, 60s)
  var maxRetries = 3;
  for (var attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      var response = UrlFetchApp.fetch(url, {
        method: 'post', contentType: 'application/json',
        payload: JSON.stringify(payload), muteHttpExceptions: true
      });

      var code = response.getResponseCode();
      if (code === 429) {
        var waitMs = 15000 * Math.pow(2, attempt - 1);
        log(`[Gemini] Rate limit (429). Tentativa ${attempt}. Aguardando ${waitMs/1000}s...`, 'WARN');
        Utilities.sleep(waitMs);
        continue;
      }

      if (code !== 200) return null;

      var result = JSON.parse(response.getContentText());
      if (result.candidates && result.candidates[0]?.content?.parts[0]?.text) {
        return JSON.parse(result.candidates[0].content.parts[0].text);
      }
      return null;
    } catch(e) {
      if (attempt === maxRetries) {
        _incrementGeminiError();
        log(`[Gemini] Falha crítica após ${maxRetries} tentativas.`, 'ERROR');
      }
      Utilities.sleep(1000 * attempt);
    }
  }
  return null;
}

/** 
 * Funções do Circuit Breaker (Disjuntor)
 */
function geminiIsCircuitBreakerActive() {
  var count = parseInt(PropertiesService.getScriptProperties().getProperty('GEMINI_ERROR_COUNT') || '0');
  return count >= 3;
}

function _incrementGeminiError() {
  var service = PropertiesService.getScriptProperties();
  var count = parseInt(service.getProperty('GEMINI_ERROR_COUNT') || '0') + 1;
  service.setProperty('GEMINI_ERROR_COUNT', count.toString());
}

function geminiResetCircuitBreaker() {
  PropertiesService.getScriptProperties().setProperty('GEMINI_ERROR_COUNT', '0');
}

function geminiResetCircuitBreakerUI() {
  geminiResetCircuitBreaker();
  SpreadsheetApp.getUi().alert('✅ Disjuntor de IA resetado.');
  log('[IA] Disjuntor resetado pelo usuário.', 'INFO');
}

/**
 * Processamento em lote (via menu/sidebar)
 */
function processarIAEmLote() {
  if (geminiIsCircuitBreakerActive()) {
    SpreadsheetApp.getUi().alert('IA Bloqueada (Rate Limit).\nUse o menu para resetar se a cota foi renovada.');
    return;
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);
  if (!sheet) return;

  var range = sheet.getDataRange();
  var data = range.getDisplayValues();
  var headers = data[0];
  
  var colImpacto  = getColIdx(headers, Config.COL_IMPACTO) + 1;
  var colClima    = getColIdx(headers, 'Clima Político (IA)') + 1;
  var colRiscos   = getColIdx(headers, Config.COL_RISCOS_OPORTUNIDADES) + 1;
  var colTema     = getColIdx(headers, Config.COL_TEMA) + 1;
  var colProximos = getColIdx(headers, Config.COL_PROXIMOS_EVENTOS) + 1;

  var count = 0;
  var max = 5; // Proteção de cota

  for (var i = 1; i < data.length && count < max; i++) {
    var row = data[i];
    if (row[colImpacto-1] && row[colImpacto-1] !== '🤖') continue;

    var item = {};
    headers.forEach((h, idx) => item[h] = row[idx]);

    log(`[IA] Lote: Analisando ${item['Proposição'] || i}`, 'INFO');
    var res = geminiAnalisarImpactoClima(item);
    if (res) {
      if (colImpacto > 0) sheet.getRange(i+1, colImpacto).setValue('🤖 ' + (res.impacto_central || ''));
      if (colTema > 0)    sheet.getRange(i+1, colTema).setValue(res.tema || '');
      if (colClima > 0)   sheet.getRange(i+1, colClima).setValue('🤖 ' + (res.clima_politico || ''));
      if (colRiscos > 0)  sheet.getRange(i+1, colRiscos).setValue('🤖 ' + (res.riscos_oportunidades || ''));
      if (colProximos > 0) sheet.getRange(i+1, colProximos).setValue('📌 ' + (res.proximos_passos || ''));
      
      count++;
      Utilities.sleep(15000); // Delay RPM
    } else if (geminiIsCircuitBreakerActive()) break;
  }
  log(`[IA] Lote concluído: ${count} itens.`, 'INFO');
}


/**
 * @fileoverview Busca de notícias no site da FNP via Google News RSS.
 */

function fetchFnpSiteNews(keyword) {
  if (!keyword) return [];
  var query = `${keyword} site:fnp.org.br`;
  
  // Busca específica no domínio da FNP, permitindo apenas links de notícias
  var raw = fetchGoogleNewsRSS(query, 20, false);
  return raw.filter(n => n.link.includes('noticias/item/') && !n.link.endsWith('.pdf'));
}


/**
 * @fileoverview Controlador principal do Painel FNP.
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('FNP Monitoramento')
    .addItem('🔄 Atualizar Tudo', 'updateAll')
    .addSeparator()
    .addItem('📋 Atualizar Prioridades', 'updateMonitoramento')
    .addItem('📰 Atualizar Notícias', 'updateNoticias')
    .addItem('🏛️ Atualizar Conselhos', 'updateConselhos')
    .addItem('🤖 Análise de Impacto (IA)', 'processarIAEmLote')
    .addSeparator()
    .addItem('🛠️ Resetar Disjuntor da IA', 'geminiResetCircuitBreakerUI')
    .addSeparator()
    .addItem('⚙️ Configurar Colunas', 'setupColumns')
    .addToUi();
}

/**
 * Atualiza todas as abas do painel.
 */
function updateAll() {
  updateMonitoramento();
  updateNoticias();
  updateConselhos();
  SpreadsheetApp.getUi().alert('✅ Painel 100% Atualizado!');
}

/**
 * Fluxo principal de monitoramento das proposições prioritárias.
 */
function updateMonitoramento() {
  const START = Date.now();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);
  if (!sheet) return;

  log('Iniciando monitoramento prioritário...');

  // 1. Carrega dados e agendas
  const camaraAgenda = getCamaraAgendaBatch();
  const senadoAgenda = getSenadoAgendaBatch();
  const range = sheet.getDataRange();
  const values = range.getValues();
  const headers = values[0];
  const numRows = values.length - 1;

  // Índices de colunas
  const idx = {
    prop: getColIdx(headers, Config.COL_PROPOSICAO),
    ementa: getColIdx(headers, Config.COL_EMENTA_RESUMIDA),
    tema: getColIdx(headers, Config.COL_TEMA),
    status: getColIdx(headers, Config.COL_STATUS),
    impacto: getColIdx(headers, Config.COL_IMPACTO),
    pauta: getColIdx(headers, Config.COL_PAUTA),
    local: getColIdx(headers, Config.COL_LOCAL),
    proximos: getColIdx(headers, Config.COL_PROXIMOS_EVENTOS),
    interlocutores: getColIdx(headers, Config.COL_INTERLOCUTORES)
  };
  if (idx.prop === -1) {
    SpreadsheetApp.getUi().alert("Erro Crítico: Coluna 'Proposição' obrigatória ausente.");
    log("Aba sem coluna 'Proposição'. Interrompendo.", "ERROR");
    return;
  }

  // 2. Arrays para gravação em lote (Batch)
  const batches = {
    ementa: new Array(numRows).fill(''),
    tema: new Array(numRows).fill(''),
    status: new Array(numRows).fill(''),
    impacto: new Array(numRows).fill(''),
    pauta: new Array(numRows).fill(''),
    local: new Array(numRows).fill(''),
    proximos: new Array(numRows).fill(''),
    inter: new Array(numRows).fill('')
  };

  // Removendo variáveis da IA aqui
  // 3. Loop de Processamento

  for (let i = 0; i < numRows; i++) {
    const row = values[i+1];
    const pid = String(row[idx.prop]).trim();
    if (!pid) continue;

    // Proteção de tempo Apps Script
    if (Date.now() - START > Config.MAX_EXECUTION_MS) {
      log('Tempo esgotado. Gravando progresso parcial...', 'WARN');
      break;
    }

    // Busca dados nas APIs
    let updates = null;
    if (pid.includes('ANC') || pid.includes('VET')) {
       updates = fetchCongressoUpdates(pid);
    } else if (pid.toUpperCase().includes('SF') || pid.includes('/SF')) {
       updates = fetchSenadoUpdates(pid);
    } else {
       updates = fetchCamaraUpdates(pid) || fetchSenadoUpdates(pid);
    }

    if (updates) {
      // Preenchimento Base
      batches.status[i] = updates.status || row[idx.status];
      batches.local[i] = updates.location || row[idx.local];
      
      // Ementa (com encurtador se não for usar IA agora)
      if (!row[idx.ementa]) {
        let em = updates.ementa || '';
        batches.ementa[i] = (em.length > 400) ? em.substring(0, 397) + '...' : em;
      } else {
        batches.ementa[i] = row[idx.ementa];
      }

      // Pauta
      const pautaInfo = camaraAgenda.get(updates.apiId) || senadoAgenda.get(updates.apiId) || 'Não';
      batches.pauta[i] = pautaInfo;

      // Inferência de Próximos Passos
      if (pautaInfo !== 'Não') {
        batches.proximos[i] = `📅 Pautado: ${pautaInfo}`;
      } else {
        const lw = (updates.status || '').toLowerCase();
        if (lw.includes('parecer')) batches.proximos[i] = '⏳ Aguardando Parecer';
        else if (lw.includes('designa')) batches.proximos[i] = '⏳ Aguardando Relator';
        else batches.proximos[i] = 'Acompanhar tramitação';
      }

      // Interlocutores (Autor + Relator + Urgência)
      let inter = '';
      if (updates.autor) {
        let autorCut = updates.autor.split(',')[0].trim();
        if (updates.autor.includes(',')) autorCut += ' e outros';
        inter = `Autor: ${autorCut}`;
      }
      if (updates.relator) inter += (inter ? ' | ' : '') + `Relator: ${updates.relator}`;
      if (updates.autorUrgencia) inter += (inter ? ' | ' : '') + `Urgência por: ${updates.autorUrgencia}`;
      batches.inter[i] = inter || row[idx.interlocutores];

      // ── Módulo de IA Removido – Agora em Fase 2 (Isolado) ──
      batches.tema[i] = row[idx.tema];
      batches.impacto[i] = row[idx.impacto];
    }
  }

  // 4. Gravação Batch
  _writeRangeBatch(sheet, idx, numRows, batches);
  log(`Monitoramento (Fase 1 - ETL) concluído para ${numRows} itens.`);
}

/** @private Gravação eficiente por colunas */
function _writeRangeBatch(sheet, idx, numRows, batches) {
  const map = [
    [idx.ementa, batches.ementa], [idx.tema, batches.tema], 
    [idx.status, batches.status], [idx.impacto, batches.impacto],
    [idx.pauta, batches.pauta], [idx.local, batches.local],
    [idx.proximos, batches.proximos], [idx.interlocutores, batches.inter]
  ];

  map.forEach(([col, data]) => {
    if (col > -1) {
      const values = data.map(v => [v || '']);
      sheet.getRange(2, col + 1, numRows, 1).setValues(values);
    }
  });
}

// ======================== ATUALIZAR NOTÍCIAS ========================

function updateNoticias() {
  var ss         = SpreadsheetApp.getActiveSpreadsheet();
  var priorSheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);
  var notSheet   = ss.getSheetByName(Config.SHEET_NOTICIAS);

  if (!priorSheet || !notSheet) {
    SpreadsheetApp.getUi().alert('Abas "Prioridades" e/ou "Noticias" não encontradas.');
    return;
  }

  // Garante cabeçalhos
  if (notSheet.getLastRow() === 0) {
    notSheet.appendRow(Config.NOTICIAS_HEADERS);
    notSheet.getRange(1, 1, 1, Config.NOTICIAS_HEADERS.length)
      .setFontWeight('bold').setBackground('#1A4B8F').setFontColor('white');
  }

  // Coleta proposições
  var priorData = priorSheet.getDataRange().getValues();
  var hPrior    = priorData[0];
  var colProp   = getColIdx(hPrior, Config.COL_PROPOSICAO);
  var colCasa   = getColIdx(hPrior, Config.COL_CASA);

  if (colProp === -1) return;

  var proposicoes = [];
  for (var i = 1; i < priorData.length; i++) {
    var prop = priorData[i][colProp];
    if (prop) {
      proposicoes.push({
        texto: String(prop).trim(),
        casa: colCasa > -1 ? String(priorData[i][colCasa]) : ''
      });
    }
  }
  if (proposicoes.length === 0) return;

  // Links existentes
  var notData    = notSheet.getDataRange().getValues();
  var hNot       = notData[0];
  var colLinkNot = getColIdx(hNot, 'Link');
  var existLinks = {};
  if (colLinkNot > -1) {
    for (var j = 1; j < notData.length; j++) {
      var lk = notData[j][colLinkNot];
      if (lk) existLinks[lk] = true;
    }
  }

  var addedCount = 0;
  var newRows    = [];

  for (var p = 0; p < proposicoes.length; p++) {
    var pr = proposicoes[p];
    var casa = '';
    if (pr.casa.toLowerCase().indexOf('senado') > -1) casa = 'senado';
    else if (pr.casa.toLowerCase().indexOf('mara') > -1) casa = 'camara';

    // Busca no Google News (via NewsAPI.gs)
    // Nota: FNP scraper NÃO é usado aqui pois busca por ID de PL nunca encontra nada
    //       no site da FNP. O scraper é usado apenas na busca manual por keyword.
    var noticias = fetchNoticiasParaProposicao(pr.texto, null, casa);

    for (var n = 0; n < noticias.length; n++) {
      var item = noticias[n];
      if (existLinks[item.link]) continue;

      newRows.push([pr.texto, item.coletaDate, item.pubDate, item.title || item.titulo, item.link, item.source || item.fonte]);
      existLinks[item.link] = true;
      addedCount++;
    }

    Utilities.sleep(Config.FETCH_SLEEP_MS);
  }

  // Gravação em lote
  if (newRows.length > 0) {
    var startRow = notSheet.getLastRow() + 1;
    notSheet.getRange(startRow, 1, newRows.length, newRows[0].length).setValues(newRows);
  }

  log('updateNoticias adicionou ' + addedCount + ' itens.');
  SpreadsheetApp.getUi().alert('📰 Notícias atualizadas. ' + addedCount + ' novas.');
}

// ======================== ATUALIZAR CONSELHOS ========================

function updateConselhos() {
  var ss     = SpreadsheetApp.getActiveSpreadsheet();
  var cSheet = ss.getSheetByName(Config.SHEET_CONSELHOS);

  if (!cSheet) {
    SpreadsheetApp.getUi().alert('Aba "' + Config.SHEET_CONSELHOS + '" não encontrada.');
    return;
  }

  // Garante cabeçalhos
  if (cSheet.getLastRow() === 0) {
    cSheet.appendRow(Config.CONSELHOS_HEADERS);
    cSheet.getRange(1, 1, 1, Config.CONSELHOS_HEADERS.length)
      .setFontWeight('bold').setBackground('#1A4B8F').setFontColor('white');
  }

  // Links existentes
  var existData  = cSheet.getDataRange().getValues();
  var hCons      = existData[0];
  var colLink    = getColIdx(hCons, 'Link');
  var existLinks = {};
  if (colLink > -1) {
    for (var i = 1; i < existData.length; i++) {
      var lk = existData[i][colLink];
      if (lk) existLinks[lk] = true;
    }
  }

  // Proposições para matching
  var priorSheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);
  var props      = [];
  if (priorSheet) {
    var pd      = priorSheet.getDataRange().getValues();
    var colProp = getColIdx(pd[0], Config.COL_PROPOSICAO);
    if (colProp > -1) {
      for (var j = 1; j < pd.length; j++) {
        if (pd[j][colProp]) props.push(String(pd[j][colProp]).trim());
      }
    }
  }

  var entities   = Config.CONSELHO_ENTITIES;
  var addedCount = 0;
  var newRows    = [];

  for (var e = 0; e < entities.length; e++) {
    var entity = entities[e];
    // Usa busca SEM filtro de domínio (conselhos tem domínios variados)
    var news = fetchConselhoNews(entity, 10);

    for (var n = 0; n < news.length; n++) {
      var item = news[n];
      if (existLinks[item.link]) continue;

      var propCitada = identificarProposicaoNoTitulo(item.title, props);

      newRows.push([
        item.pubDate,
        entity,
        propCitada,
        item.link,
        item.title,
        ''
      ]);
      existLinks[item.link] = true;
      addedCount++;
    }

    Utilities.sleep(500);
  }

  if (newRows.length > 0) {
    var startRow = cSheet.getLastRow() + 1;
    cSheet.getRange(startRow, 1, newRows.length, newRows[0].length).setValues(newRows);
  }

  log('updateConselhos adicionou ' + addedCount + ' itens.');
  SpreadsheetApp.getUi().alert('🏛️ Conselhos atualizados. ' + addedCount + ' novos.');
}

// ======================== BUSCA FNP ========================

/**
 * Busca notícias no site da FNP por palavra-chave.
 * Chamado pelo frontend via google.script.run.searchFnpNews(keyword)
 * @param {string} keyword
 * @return {Array<Object>}
 */
function searchFnpNews(keyword) {
  // Agora usa o scraper direto em vez do Google News site:fnp.org.br
  return fetchFnpSiteNews(keyword);
}


function getSheetData() {
  try {
    var ss    = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);
    if (!sheet) {
      log('[UI] Aba "' + Config.SHEET_PRIORIDADES + '" não encontrada.', 'ERROR');
      return [];
    }

    var range   = sheet.getDataRange();
    var raw     = range.getValues();
    var display = range.getDisplayValues();
    var headers = raw[0];
    var result  = [];

    // Carrega notícias e conselhos indexados
    var noticiasMap = {};
    var conselhosMap = {};
    try { noticiasMap = _loadNoticiasMap(ss); } catch(e) { log('[UI] Erro carregando notícias: ' + e.message, 'WARN'); }
    try { conselhosMap = _loadConselhosMap(ss); } catch(e) { log('[UI] Erro carregando conselhos: ' + e.message, 'WARN'); }

    for (var i = 1; i < raw.length; i++) {
      var obj = {};
      for (var k = 0; k < headers.length; k++) {
        var h = headers[k];
        if (!h) continue;
        
        // Para Link, usa valor bruto; para o resto, usa displayValue (string)
        if (h === Config.COL_LINK) {
          obj[h] = String(raw[i][k] || '');
        } else {
          obj[h] = String(display[i][k] || '');
        }
      }

      var propId = String(obj[Config.COL_PROPOSICAO] || '').trim();
      
      // Limita notícias e conselhos para manter payload leve
      var nots = noticiasMap[propId] || [];
      obj._noticias = nots.slice(0, 5);
      
      var cons = conselhosMap[propId] || [];
      obj._conselhos = cons.slice(0, 3);

      result.push(obj);
    }
    
    log('[UI] getSheetData enviando ' + result.length + ' linhas para o dashboard', 'INFO');
    return result;
  } catch(e) {
    log('[UI] ERRO CRÍTICO em getSheetData: ' + e.message, 'ERROR');
    return [];
  }
}

/** @private Carrega notícias agrupadas por proposição */
function _loadNoticiasMap(ss) {
  var map = {};
  var sheet = ss.getSheetByName(Config.SHEET_NOTICIAS);
  if (!sheet || sheet.getLastRow() < 2) return map;

  var data = sheet.getDataRange().getValues();
  var h = data[0];
  
  // Tolera 'Proposição' OU 'Prioridade' (bug de header antigo)
  var colProp = h.indexOf('Proposição');
  if (colProp === -1) colProp = h.indexOf('Prioridade');
  if (colProp === -1) colProp = 0; // Fallback: primeira coluna
  
  // Auto-corrige o header se estiver errado
  if (String(h[0]).trim() === 'Prioridade') {
    try {
      sheet.getRange(1, 1).setValue('Proposição');
      log('[Noticias] Header corrigido: Prioridade → Proposição', 'INFO');
    } catch(e) { /* ignora se não tiver permissão */ }
  }
  
  var colData = h.indexOf('Data');
  var colTit  = h.indexOf('Matéria');
  var colLink = h.indexOf('Link');
  var colFont = h.indexOf('Fonte');

  for (var i = 1; i < data.length; i++) {
    var prop = String(data[i][colProp] || '').trim();
    if (!prop) continue;
    if (!map[prop]) map[prop] = [];
    if (map[prop].length < 5) {
      var rawDate = colData > -1 ? data[i][colData] : '';
      var dateStr = '';
      if (rawDate instanceof Date) {
        try { dateStr = Utilities.formatDate(rawDate, Session.getScriptTimeZone(), 'dd/MM/yyyy'); } catch(e) { dateStr = String(rawDate); }
      } else {
        dateStr = String(rawDate || '');
      }
      map[prop].push({
        data: dateStr,
        titulo: colTit > -1 ? String(data[i][colTit] || '') : '',
        link: colLink > -1 ? String(data[i][colLink] || '') : '',
        fonte: colFont > -1 ? String(data[i][colFont] || '') : ''
      });
    }
  }
  log('[Noticias] Mapa carregado: ' + Object.keys(map).length + ' proposições com notícias', 'INFO');
  return map;
}

/** @private Carrega conselhos agrupados por proposição citada */
function _loadConselhosMap(ss) {
  var map = {};
  var sheet = ss.getSheetByName(Config.SHEET_CONSELHOS);
  if (!sheet || sheet.getLastRow() < 2) return map;

  var data = sheet.getDataRange().getValues();
  var h = data[0];
  var colProp = h.indexOf('Proposição Citada');
  var colData = h.indexOf('Data');
  var colEnt  = h.indexOf('Entidade');
  var colLink = h.indexOf('Link');
  var colTit  = h.indexOf('Contexto/Resumo');

  for (var i = 1; i < data.length; i++) {
    var prop = String(data[i][colProp > -1 ? colProp : 2] || '').trim();
    if (!prop) continue;
    if (!map[prop]) map[prop] = [];
    if (map[prop].length < 3) {
      var rawDate2 = colData > -1 ? data[i][colData] : '';
      var dateStr2 = '';
      if (rawDate2 instanceof Date) {
        try { dateStr2 = Utilities.formatDate(rawDate2, Session.getScriptTimeZone(), 'dd/MM/yyyy'); } catch(e) { dateStr2 = String(rawDate2); }
      } else {
        dateStr2 = String(rawDate2 || '');
      }
      map[prop].push({
        data: dateStr2,
        entidade: colEnt > -1 ? String(data[i][colEnt] || '') : '',
        link: colLink > -1 ? String(data[i][colLink] || '') : '',
        titulo: colTit > -1 ? String(data[i][colTit] || '') : '',
        propCitada: colProp > -1 ? String(data[i][colProp] || '') : ''
      });
    }
  }
  return map;
}

// ======================== TRIGGERS – ATUALIZAÇÃO AUTOMÁTICA ========================

/**
 * Configura trigger para atualizar tudo a cada 1 hora.
 * Execute manualmente 1 vez para ativar.
 */
function setupAutoRefresh() {
  // Remove triggers existentes para evitar duplicatas
  removeAutoRefresh();

  ScriptApp.newTrigger('updateAllSilent')
    .timeBased()
    .everyHours(1)
    .create();

  log('Trigger de atualização automática configurado (a cada 1h).', 'INFO');
  SpreadsheetApp.getUi().alert('✅ Atualização automática configurada! O painel será atualizado a cada 1 hora.');
}

/**
 * Remove triggers de atualização automática.
 */
function removeAutoRefresh() {
  var triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(function(t) {
    if (t.getHandlerFunction() === 'updateAllSilent') {
      ScriptApp.deleteTrigger(t);
    }
  });
}

/**
 * Versão silenciosa do updateAll (sem UI alerts) para trigger automático.
 */
function updateAllSilent() {
  try {
    log('=== Atualização automática iniciada ===', 'INFO');

    // updateMonitoramento sem alert
    _updateMonitoramentoSilent();

    // updateNoticias
    _updateNoticiasSilent();

    // updateConselhos
    _updateConselhosSilent();

    log('=== Atualização automática concluída ===', 'INFO');
  } catch (e) {
    log('Erro na atualização automática: ' + e.message, 'ERROR');
  }
}

/** @private updateMonitoramento sem alerts (para trigger) */
function _updateMonitoramentoSilent() {
  // Reutiliza a lógica principal mas sem SpreadsheetApp.getUi()
  try { updateMonitoramento(); } catch (e) {
    // Se falhar por falta de UI (trigger context), ignora o alert
    if (e.message.indexOf('getUi') === -1) throw e;
  }
}

/** @private */
function _updateNoticiasSilent() {
  try { updateNoticias(); } catch (e) {
    if (e.message.indexOf('getUi') === -1) throw e;
  }
}

/** @private */
function _updateConselhosSilent() {
  try { updateConselhos(); } catch (e) {
    if (e.message.indexOf('getUi') === -1) throw e;
  }
}

// ======================== APP E SIDEBAR ========================

function doGet(e) {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('FNP Monitoramento')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function showSidebar() {
  try {
    const html = HtmlService.createHtmlOutputFromFile('Sidebar')
      .setTitle('FNP Monitoramento')
      .setWidth(320);
    SpreadsheetApp.getUi().showSidebar(html);
  } catch(e) {}
}

// ======================== SETUP DE COLUNAS ========================

function setupColumns() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(Config.SHEET_PRIORIDADES);

  if (!sheet) {
    sheet = ss.insertSheet(Config.SHEET_PRIORIDADES);
  }

  const allHeaders = Config.PRIORIDADES_HEADERS;
  const lastCol = sheet.getLastColumn();
  const currentHeaders = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];
  const existingSet = new Set(currentHeaders.map(String));
  const missing = allHeaders.filter(h => !existingSet.has(h));

  if (missing.length > 0) {
    const startCol = lastCol + 1;
    sheet.getRange(1, startCol, 1, missing.length).setValues([missing]);
    sheet.getRange(1, startCol, 1, missing.length)
         .setFontWeight('bold').setBackground('#1A4B8F').setFontColor('white');
    SpreadsheetApp.getUi().alert(`Colunas adicionadas com sucesso: ${missing.join(', ')}`);
  } else {
    SpreadsheetApp.getUi().alert('Todas as colunas matrizes já estão configuradas.');
  }
  sheet.setFrozenRows(1);
}


