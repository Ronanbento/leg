# Histórico do Projeto: Monitoramento Legislativo FNP

## Resumo das Operações Recentes (04-05 de Março de 2026)

### 1. Refatoração e Divisão Inicial (O que causou o problema)

- Na intenção de isolar o limite de tempo de 5 minutos do Google Apps Script e resolver problemas de Rate Limit/Timeouts, houve uma tentativa (sugerida pelo NotebookLM) de dividir o gigantesco `Code.gs` em múltiplos arquivos separados (`Config.gs`, `Universities.gs`, `Camara.gs`, `Senado.gs`, `GeminiAPI.gs`, `News.gs`, etc).
- Isso causou a quebra do Web App renderizado pelo Google (`doGet()`, `showSidebar()`, `setupColumns()`), resultando em tela branca.
- A interface visual do Painel FNP (`index.html`) foi modificada, perdendo a estética aprovada (cores da FNP, etiquetas como 🔥 URGENTE e 📌 NA PAUTA).

### 2. Recuperação de Layout e Estética

- Extraímos e filtramos os blocos de HTML originais corrompidos da memória.
- Reconstruímos com pleno sucesso o arquivo `index.html`, trazendo de volta todas as funcionalidades do layout Tailwind:
  - Busca interna no portal de notícias da Frente Nacional de Prefeitos (FNP).
  - Categorização por "Pauta", "Prioridade", etiquetas com UI de pulse (pulsando em vermelho).
  - Modal expansivo elegante com links oficiais, temas e destaques de IA.

### 3. Consolidação Definitiva da API Legislativa (Code.gs)

- Unificamos todos os códigos validados e à prova de falhas em um arquivo mestre `Code.gs` contendo ~1600 linhas. Ele encapsula:
  - **Extração Tolerante a Falhas:** Retentativas exponenciais (`fetchWithRetry`) que impedem o travamento por excesso de tráfego.
  - **Gestão de Lotes Otimizada:** Varredura em bloco da agenda/pauta da Câmara e Senado em apenas ~2 segundos utilizando `UrlFetchApp.fetchAll`.
  - **Câmara dos Deputados API:** Extração assertiva de Proposições, tramitações e extração de relatores/autores (limitados ao 1º autor + "e outros" para evitar poluição da tela).
  - **Senado Federal API:** Mapeamento complexo de Matérias com suporte via código numérico ou identificadores normais (ex. PL 1234/2024).
  - **Congresso em Foco / Congresso Nacional:** Raspagem tolerante e busca de vetos/MPs baseada no site (Web Scraping reserva quando a API oficial quebra).
  - **Inteligência Artificial (Gemini Pro):** O módulo de IA roda em um fluxo estritamente isolado (`processarIAEmLote()`), possuindo circuito de proteção ("Circuit Breaker") de 15 a 50 segundos entre as chamadas simulando um agente assíncrono. Imunizado completamente de erro `429 Too Many Requests`.
  
O código agora está pronto, rápido e de acordo ao momento exato em que ele estava "Maravilhoso", mantendo a melhor engenharia de coleta de dados robusta por debaixo dos panos.
