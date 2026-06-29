export type HttpStatus =
  | "200"
  | "400"
  | "401"
  | "403"
  | "404"
  | "408"
  | "409"
  | "422"
  | "429"
  | "500"
  | "502"
  | "503"
  | "outro";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type AuthType =
  | "Nenhuma"
  | "API Key"
  | "Bearer Token"
  | "OAuth 2.0"
  | "Basic Auth"
  | "Desconhecido";

export type OccurrenceContext =
  | "Requisição direta"
  | "Webhook"
  | "Sincronização agendada"
  | "Criação de registro"
  | "Atualização de registro"
  | "Consulta de dados";

export type TriState = "Sim" | "Não" | "Não sei";

export type ErrorFrequency = "Sempre" | "Intermitente" | "Não sei";

export type DiagnosticCategory =
  | "Autenticação"
  | "Autorização/permissão"
  | "Payload inválido"
  | "Endpoint incorreto"
  | "Rate limit"
  | "Erro interno da API"
  | "Falha de webhook"
  | "Instabilidade externa"
  | "Conflito de dados"
  | "Timeout"
  | "Requisição inválida"
  | "Indefinido";

export type Severity = "Baixa" | "Média" | "Alta" | "Crítica";

export type Recommendation = string;

export type Facts = {
  statusCode: HttpStatus;
  method: HttpMethod;
  authType: AuthType;
  errorMessage: string;
  occursIn: OccurrenceContext;
  payloadSent: TriState;
  missingRequiredFields: TriState;
  credentialRecentlyUpdated: TriState;
  frequency: ErrorFrequency;
  externalServiceDown: TriState;
};

export type Rule = {
  id: string;
  name: string;
  description: string;
  condition: (facts: Facts) => boolean;
  conclusion: string;
  category: DiagnosticCategory;
  severity: Severity;
  confidenceWeight: number;
  recommendations: Recommendation[];
  explanation: string;
};

export type TriggeredRule = Omit<Rule, "condition">;

export type BackwardChainingTrace = {
  hypothesis: string;
  evidences: string[];
  conclusion: string;
};

export type DiagnosticResult = {
  diagnosis: string;
  category: DiagnosticCategory;
  severity: Severity;
  confidence: number;
  explanation: string;
  recommendations: Recommendation[];
  triggeredRules: TriggeredRule[];
  technicalResponse: string;
  backwardChaining: BackwardChainingTrace;
};
