import type {
  AuthType,
  ErrorFrequency,
  Facts,
  HttpMethod,
  HttpStatus,
  OccurrenceContext,
  TriState
} from "./types";

export const defaultFacts: Facts = {
  statusCode: "401",
  method: "GET",
  authType: "Bearer Token",
  errorMessage: "invalid token",
  occursIn: "Requisição direta",
  payloadSent: "Não sei",
  missingRequiredFields: "Não sei",
  credentialRecentlyUpdated: "Não sei",
  frequency: "Sempre",
  externalServiceDown: "Não"
};

export const httpStatusOptions: HttpStatus[] = [
  "200",
  "400",
  "401",
  "403",
  "404",
  "408",
  "409",
  "422",
  "429",
  "500",
  "502",
  "503",
  "outro"
];

export const httpMethodOptions: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE"];

export const authTypeOptions: AuthType[] = [
  "Nenhuma",
  "API Key",
  "Bearer Token",
  "OAuth 2.0",
  "Basic Auth",
  "Desconhecido"
];

export const occurrenceOptions: OccurrenceContext[] = [
  "Requisição direta",
  "Webhook",
  "Sincronização agendada",
  "Criação de registro",
  "Atualização de registro",
  "Consulta de dados"
];

export const triStateOptions: TriState[] = ["Sim", "Não", "Não sei"];

export const frequencyOptions: ErrorFrequency[] = ["Sempre", "Intermitente", "Não sei"];

export const writeMethods = new Set<HttpMethod>(["POST", "PUT", "PATCH"]);
