import { writeMethods } from "./facts";
import type { Facts, Rule } from "./types";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const messageContains = (facts: Facts, term: string) => normalize(facts.errorMessage).includes(normalize(term));

const messageContainsAny = (facts: Facts, terms: string[]) =>
  terms.some((term) => messageContains(facts, term));

const statusAtLeast = (facts: Facts, value: number) =>
  facts.statusCode !== "outro" && Number(facts.statusCode) >= value;

export const rules: Rule[] = [
  {
    id: "R001",
    name: "Status 401",
    description: "SE status HTTP = 401 ENTÃO problema provável = autenticação.",
    condition: (facts) => facts.statusCode === "401",
    conclusion: "Credenciais inválidas, expiradas ou ausentes.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 25,
    recommendations: [
      "Verificar se o header Authorization está sendo enviado.",
      "Conferir se a credencial configurada pertence ao ambiente correto.",
      "Testar a chamada em Postman ou Insomnia com a mesma credencial."
    ],
    explanation: "O código HTTP 401 indica que a API não reconheceu a autenticação enviada."
  },
  {
    id: "R002",
    name: "Status 403",
    description: "SE status HTTP = 403 ENTÃO problema provável = autorização ou permissão.",
    condition: (facts) => facts.statusCode === "403",
    conclusion: "Credencial válida, mas sem permissão suficiente.",
    category: "Autorização/permissão",
    severity: "Alta",
    confidenceWeight: 25,
    recommendations: [
      "Conferir escopos, papéis ou permissões da credencial.",
      "Validar se o usuário ou aplicação pode acessar o recurso solicitado.",
      "Solicitar liberação do endpoint ao administrador da API."
    ],
    explanation: "O status 403 costuma ocorrer quando a identidade foi reconhecida, mas não tem autorização."
  },
  {
    id: "R003",
    name: "Status 404",
    description: "SE status HTTP = 404 ENTÃO problema provável = endpoint incorreto.",
    condition: (facts) => facts.statusCode === "404",
    conclusion: "Endpoint inexistente ou recurso não encontrado.",
    category: "Endpoint incorreto",
    severity: "Média",
    confidenceWeight: 22,
    recommendations: [
      "Validar a URL completa, incluindo path, versão e identificadores.",
      "Conferir se o recurso existe no ambiente usado.",
      "Comparar a rota com a documentação oficial da API."
    ],
    explanation: "O status 404 aponta para rota inexistente ou recurso não localizado pela API."
  },
  {
    id: "R004",
    name: "Status 400",
    description: "SE status HTTP = 400 ENTÃO a requisição pode estar inválida.",
    condition: (facts) => facts.statusCode === "400",
    conclusion: "Parâmetros, headers ou corpo da requisição podem estar incorretos.",
    category: "Requisição inválida",
    severity: "Média",
    confidenceWeight: 20,
    recommendations: [
      "Revisar parâmetros de query string e headers obrigatórios.",
      "Validar o formato do corpo enviado.",
      "Coletar o corpo completo da resposta de erro."
    ],
    explanation: "O status 400 indica que a API recusou a requisição por problemas de formação."
  },
  {
    id: "R005",
    name: "Status 422",
    description: "SE status HTTP = 422 ENTÃO o payload não respeita regras de validação.",
    condition: (facts) => facts.statusCode === "422",
    conclusion: "Dados enviados não respeitam as regras de validação da API.",
    category: "Payload inválido",
    severity: "Média",
    confidenceWeight: 25,
    recommendations: [
      "Validar tipos, formatos e domínios dos campos enviados.",
      "Conferir regras de negócio exigidas pela API.",
      "Comparar o payload com exemplos válidos da documentação."
    ],
    explanation: "O status 422 normalmente aparece quando o JSON é aceito sintaticamente, mas falha em validações."
  },
  {
    id: "R006",
    name: "Status 429",
    description: "SE status HTTP = 429 ENTÃO o limite de requisições foi excedido.",
    condition: (facts) => facts.statusCode === "429",
    conclusion: "Limite de requisições excedido.",
    category: "Rate limit",
    severity: "Alta",
    confidenceWeight: 30,
    recommendations: [
      "Implementar retry com backoff exponencial.",
      "Reduzir chamadas repetidas ou paralelas.",
      "Verificar limites contratados e cabeçalhos de rate limit."
    ],
    explanation: "O código 429 é usado por APIs para indicar excesso de chamadas em uma janela de tempo."
  },
  {
    id: "R007",
    name: "Status 5xx",
    description: "SE status HTTP >= 500 ENTÃO existe falha provável no servidor externo.",
    condition: (facts) => statusAtLeast(facts, 500),
    conclusion: "Falha no servidor externo.",
    category: "Erro interno da API",
    severity: "Alta",
    confidenceWeight: 22,
    recommendations: [
      "Consultar página de status ou logs do provedor.",
      "Registrar payload, headers e horário da falha.",
      "Reprocessar a chamada quando o serviço estabilizar."
    ],
    explanation: "Erros 5xx indicam que a API externa recebeu ou intermediou a chamada, mas falhou ao processá-la."
  },
  {
    id: "R008",
    name: "Mensagem invalid token",
    description: "SE mensagem contém \"invalid token\" ENTÃO o token está inválido.",
    condition: (facts) => messageContains(facts, "invalid token"),
    conclusion: "Token inválido.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 30,
    recommendations: [
      "Gerar uma nova credencial.",
      "Conferir se o token foi copiado sem espaços extras.",
      "Validar se a aplicação está usando o token do ambiente correto."
    ],
    explanation: "A própria mensagem da API indica que o token enviado não é aceito."
  },
  {
    id: "R009",
    name: "Mensagem expired",
    description: "SE mensagem contém \"expired\" ENTÃO o token pode estar expirado.",
    condition: (facts) => messageContains(facts, "expired"),
    conclusion: "Token expirado.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 28,
    recommendations: [
      "Renovar o token antes de repetir a chamada.",
      "Verificar a rotina de refresh token.",
      "Registrar o horário de emissão e expiração da credencial."
    ],
    explanation: "Mensagens com expired costumam apontar para credenciais vencidas ou sessão expirada."
  },
  {
    id: "R010",
    name: "Campo obrigatório na mensagem",
    description: "SE mensagem contém \"missing required field\" ENTÃO há campo obrigatório ausente.",
    condition: (facts) => messageContains(facts, "missing required field"),
    conclusion: "Campo obrigatório ausente.",
    category: "Payload inválido",
    severity: "Média",
    confidenceWeight: 30,
    recommendations: [
      "Identificar o campo obrigatório citado na resposta.",
      "Adicionar o campo ao payload.",
      "Validar se o nome do campo segue exatamente a documentação."
    ],
    explanation: "A mensagem informa diretamente que um campo exigido pela API não foi enviado."
  },
  {
    id: "R011",
    name: "Campo obrigatório ausente informado",
    description: "SE campos obrigatórios ausentes = Sim ENTÃO o payload está incompleto.",
    condition: (facts) => facts.missingRequiredFields === "Sim",
    conclusion: "Payload incompleto.",
    category: "Payload inválido",
    severity: "Média",
    confidenceWeight: 25,
    recommendations: [
      "Revisar schema do endpoint.",
      "Adicionar campos obrigatórios antes de reenviar.",
      "Criar validação local antes da integração."
    ],
    explanation: "O próprio fato informado indica ausência de campos obrigatórios."
  },
  {
    id: "R012",
    name: "Escrita sem payload",
    description: "SE payload enviado = Não E método é POST, PUT ou PATCH ENTÃO falta corpo de requisição.",
    condition: (facts) => facts.payloadSent === "Não" && writeMethods.has(facts.method),
    conclusion: "Operação de escrita sem corpo de requisição.",
    category: "Payload inválido",
    severity: "Média",
    confidenceWeight: 28,
    recommendations: [
      "Enviar o body esperado pela operação.",
      "Conferir Content-Type e serialização JSON.",
      "Validar no cliente se operações de escrita possuem payload."
    ],
    explanation: "Métodos de escrita normalmente exigem corpo para criar ou atualizar dados."
  },
  {
    id: "R013",
    name: "Webhook 404",
    description: "SE erro ocorre em Webhook E status HTTP = 404 ENTÃO a URL do webhook pode estar incorreta.",
    condition: (facts) => facts.occursIn === "Webhook" && facts.statusCode === "404",
    conclusion: "URL de webhook incorreta ou rota inexistente.",
    category: "Falha de webhook",
    severity: "Alta",
    confidenceWeight: 35,
    recommendations: [
      "Revisar a URL pública configurada no provedor.",
      "Conferir se a rota do webhook está publicada.",
      "Testar o endpoint de callback com uma chamada manual."
    ],
    explanation: "A combinação entre webhook e 404 sugere que o provedor tentou chamar uma rota que não existe."
  },
  {
    id: "R014",
    name: "Assinatura de webhook",
    description: "SE erro ocorre em Webhook E mensagem contém \"signature\" ENTÃO a assinatura é inválida.",
    condition: (facts) => facts.occursIn === "Webhook" && messageContains(facts, "signature"),
    conclusion: "Assinatura do webhook inválida.",
    category: "Falha de webhook",
    severity: "Alta",
    confidenceWeight: 35,
    recommendations: [
      "Validar o segredo usado para assinar o webhook.",
      "Conferir se o corpo bruto da requisição é usado na verificação.",
      "Comparar o algoritmo de assinatura com a documentação."
    ],
    explanation: "Mensagens sobre signature em webhooks indicam falha na validação de autenticidade do evento."
  },
  {
    id: "R015",
    name: "503 intermitente",
    description: "SE erro é intermitente E status HTTP = 503 ENTÃO o serviço externo está instável.",
    condition: (facts) => facts.frequency === "Intermitente" && facts.statusCode === "503",
    conclusion: "Serviço externo temporariamente indisponível.",
    category: "Instabilidade externa",
    severity: "Crítica",
    confidenceWeight: 35,
    recommendations: [
      "Implementar reprocessamento automático.",
      "Acompanhar disponibilidade do provedor.",
      "Evitar retries agressivos enquanto houver instabilidade."
    ],
    explanation: "O status 503 intermitente aponta para indisponibilidade temporária do serviço externo."
  },
  {
    id: "R016",
    name: "Status 408",
    description: "SE status HTTP = 408 ENTÃO houve timeout.",
    condition: (facts) => facts.statusCode === "408",
    conclusion: "Tempo limite da requisição excedido.",
    category: "Timeout",
    severity: "Média",
    confidenceWeight: 30,
    recommendations: [
      "Aumentar timeout apenas se a operação justificar.",
      "Registrar tempo de resposta e carga do serviço.",
      "Separar operações longas em processamento assíncrono."
    ],
    explanation: "O status 408 indica que a requisição não foi concluída dentro do tempo limite."
  },
  {
    id: "R017",
    name: "Status 409",
    description: "SE status HTTP = 409 ENTÃO existe conflito de dados.",
    condition: (facts) => facts.statusCode === "409",
    conclusion: "Conflito entre o estado atual do recurso e a operação solicitada.",
    category: "Conflito de dados",
    severity: "Média",
    confidenceWeight: 30,
    recommendations: [
      "Verificar duplicidade ou versão do recurso.",
      "Consultar o estado atual antes de reenviar a operação.",
      "Aplicar regra de idempotência quando fizer sentido."
    ],
    explanation: "O status 409 representa conflito entre a requisição e o estado atual do recurso."
  },
  {
    id: "R018",
    name: "OAuth redirect_uri",
    description: "SE autenticação = OAuth 2.0 E mensagem contém \"redirect_uri\" ENTÃO o callback OAuth está incorreto.",
    condition: (facts) => facts.authType === "OAuth 2.0" && messageContains(facts, "redirect_uri"),
    conclusion: "URL de callback OAuth configurada incorretamente.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 35,
    recommendations: [
      "Conferir redirect_uri cadastrada no provedor OAuth.",
      "Garantir que protocolo, domínio e path sejam idênticos.",
      "Revisar configuração por ambiente."
    ],
    explanation: "Erros com redirect_uri indicam divergência entre a URL enviada e a registrada no provedor OAuth."
  },
  {
    id: "R019",
    name: "API Key com 401",
    description: "SE autenticação = API Key E status HTTP = 401 ENTÃO a API Key pode estar ausente ou inválida.",
    condition: (facts) => facts.authType === "API Key" && facts.statusCode === "401",
    conclusion: "API Key ausente, inválida ou enviada no local errado.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 25,
    recommendations: [
      "Conferir se a API Key está no header ou parâmetro esperado.",
      "Gerar uma nova chave se houver suspeita de expiração ou revogação.",
      "Validar se a chave pertence ao ambiente correto."
    ],
    explanation: "A combinação de API Key com 401 sugere chave inválida, ausente ou enviada no local incorreto."
  },
  {
    id: "R020",
    name: "Serviço externo fora do ar",
    description: "SE serviço externo parece estar fora do ar = Sim ENTÃO há indisponibilidade provável do provedor.",
    condition: (facts) => facts.externalServiceDown === "Sim",
    conclusion: "Possível indisponibilidade do provedor externo.",
    category: "Instabilidade externa",
    severity: "Crítica",
    confidenceWeight: 35,
    recommendations: [
      "Confirmar indisponibilidade em página de status.",
      "Acionar fallback ou fila de reprocessamento.",
      "Comunicar impacto aos usuários afetados."
    ],
    explanation: "A indisponibilidade percebida do serviço externo reforça a hipótese de falha no provedor."
  },
  {
    id: "R021",
    name: "Bearer Token com 401",
    description: "SE autenticação = Bearer Token E status HTTP = 401 ENTÃO verificar token expirado ou malformado.",
    condition: (facts) => facts.authType === "Bearer Token" && facts.statusCode === "401",
    conclusion: "Bearer Token inválido, expirado ou malformado.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 25,
    recommendations: [
      "Conferir se o header segue o formato Authorization: Bearer <token>.",
      "Renovar o token e repetir o teste.",
      "Validar se a aplicação não está enviando token vazio."
    ],
    explanation: "Bearer Token associado a 401 é uma evidência forte de falha na credencial enviada."
  },
  {
    id: "R022",
    name: "Credencial alterada recentemente",
    description: "SE credencial foi atualizada recentemente E status é 401 ou 403 ENTÃO pode haver configuração desatualizada.",
    condition: (facts) =>
      facts.credentialRecentlyUpdated === "Sim" && ["401", "403"].includes(facts.statusCode),
    conclusion: "Configuração da credencial pode estar desatualizada ou inconsistente.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 15,
    recommendations: [
      "Conferir variáveis de ambiente e secrets implantados.",
      "Reiniciar serviços que carregam credenciais em memória.",
      "Verificar se todas as instâncias receberam a nova credencial."
    ],
    explanation: "Mudanças recentes em credenciais podem deixar parte do ambiente usando valores antigos."
  },
  {
    id: "R023",
    name: "Gateway 502",
    description: "SE status HTTP = 502 ENTÃO pode haver falha em gateway ou serviço intermediário.",
    condition: (facts) => facts.statusCode === "502",
    conclusion: "Falha em gateway, proxy ou dependência intermediária.",
    category: "Erro interno da API",
    severity: "Alta",
    confidenceWeight: 28,
    recommendations: [
      "Verificar logs de gateway, proxy ou balanceador.",
      "Testar novamente após curto intervalo.",
      "Confirmar se dependências internas do provedor estão respondendo."
    ],
    explanation: "O status 502 aponta para erro ao receber resposta válida de um serviço intermediário ou upstream."
  },
  {
    id: "R024",
    name: "Rate limit por mensagem",
    description: "SE mensagem contém \"rate limit\" ou \"too many requests\" ENTÃO limite de requisições foi atingido.",
    condition: (facts) => messageContainsAny(facts, ["rate limit", "too many requests"]),
    conclusion: "Limite de requisições atingido pela integração.",
    category: "Rate limit",
    severity: "Alta",
    confidenceWeight: 30,
    recommendations: [
      "Ler cabeçalhos Retry-After e X-RateLimit.",
      "Agrupar requisições quando a API permitir.",
      "Criar fila para controlar a vazão de chamadas."
    ],
    explanation: "A mensagem de erro menciona explicitamente controle de limite de chamadas."
  },
  {
    id: "R025",
    name: "Mensagem unauthorized",
    description: "SE mensagem contém \"unauthorized\" ENTÃO a falha está ligada à autenticação.",
    condition: (facts) => messageContains(facts, "unauthorized"),
    conclusion: "Requisição não autorizada por problema de autenticação.",
    category: "Autenticação",
    severity: "Alta",
    confidenceWeight: 22,
    recommendations: [
      "Revisar mecanismo de autenticação configurado.",
      "Confirmar envio de credenciais em todas as chamadas.",
      "Checar se a credencial foi revogada."
    ],
    explanation: "Unauthorized é uma evidência textual de que a requisição não passou pela autenticação."
  },
  {
    id: "R026",
    name: "Consulta de dados com 404",
    description: "SE erro ocorre em Consulta de dados E status HTTP = 404 ENTÃO o identificador consultado pode não existir.",
    condition: (facts) => facts.occursIn === "Consulta de dados" && facts.statusCode === "404",
    conclusion: "Recurso consultado não existe ou identificador está incorreto.",
    category: "Endpoint incorreto",
    severity: "Média",
    confidenceWeight: 20,
    recommendations: [
      "Validar o ID usado na consulta.",
      "Confirmar se o recurso foi criado no mesmo ambiente.",
      "Tratar 404 como ausência de dados quando a regra de negócio permitir."
    ],
    explanation: "Em consultas, 404 frequentemente indica que o recurso ou identificador solicitado não foi encontrado."
  },
  {
    id: "R027",
    name: "200 com mensagem de erro",
    description: "SE status HTTP = 200 E mensagem contém erro ENTÃO pode haver falha no contrato da API.",
    condition: (facts) => facts.statusCode === "200" && messageContainsAny(facts, ["error", "erro", "failed"]),
    conclusion: "Resposta de sucesso HTTP contém indicação de erro no corpo.",
    category: "Requisição inválida",
    severity: "Baixa",
    confidenceWeight: 15,
    recommendations: [
      "Validar se a API usa campo de erro dentro de respostas 200.",
      "Ajustar o parser para considerar o contrato real da resposta.",
      "Solicitar padronização de status HTTP ao provedor."
    ],
    explanation: "Algumas APIs retornam 200 mesmo quando o corpo indica falha, exigindo validação adicional."
  },
  {
    id: "R028",
    name: "Sincronização intermitente",
    description: "SE sincronização agendada é intermitente com timeout ou 503 ENTÃO pode haver instabilidade externa.",
    condition: (facts) =>
      facts.occursIn === "Sincronização agendada" &&
      facts.frequency === "Intermitente" &&
      ["408", "503"].includes(facts.statusCode),
    conclusion: "Sincronização afetada por instabilidade ou janela de indisponibilidade.",
    category: "Instabilidade externa",
    severity: "Alta",
    confidenceWeight: 28,
    recommendations: [
      "Executar a sincronização com fila e reprocessamento.",
      "Monitorar horários de maior falha.",
      "Evitar concentração de chamadas em uma única janela."
    ],
    explanation: "Falhas intermitentes em rotinas agendadas sugerem indisponibilidade temporária ou saturação."
  }
];
