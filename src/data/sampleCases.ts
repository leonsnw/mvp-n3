import type { Facts } from "../domain/types";

export type SampleCase = {
  id: string;
  name: string;
  description: string;
  facts: Facts;
};

export const sampleCases: SampleCase[] = [
  {
    id: "invalid-token",
    name: "401 token inválido",
    description: "Bearer Token rejeitado pela API.",
    facts: {
      statusCode: "401",
      method: "GET",
      authType: "Bearer Token",
      errorMessage: "invalid token",
      occursIn: "Requisição direta",
      payloadSent: "Não sei",
      missingRequiredFields: "Não sei",
      credentialRecentlyUpdated: "Não",
      frequency: "Sempre",
      externalServiceDown: "Não"
    }
  },
  {
    id: "missing-field",
    name: "422 campo ausente",
    description: "Payload de criação sem campo obrigatório.",
    facts: {
      statusCode: "422",
      method: "POST",
      authType: "API Key",
      errorMessage: "missing required field: customer.email",
      occursIn: "Criação de registro",
      payloadSent: "Sim",
      missingRequiredFields: "Sim",
      credentialRecentlyUpdated: "Não",
      frequency: "Sempre",
      externalServiceDown: "Não"
    }
  },
  {
    id: "rate-limit",
    name: "429 excesso de requisições",
    description: "Integração excedeu limite de chamadas.",
    facts: {
      statusCode: "429",
      method: "GET",
      authType: "OAuth 2.0",
      errorMessage: "too many requests - rate limit exceeded",
      occursIn: "Sincronização agendada",
      payloadSent: "Não",
      missingRequiredFields: "Não",
      credentialRecentlyUpdated: "Não",
      frequency: "Intermitente",
      externalServiceDown: "Não"
    }
  },
  {
    id: "webhook-signature",
    name: "Webhook assinatura inválida",
    description: "Evento recusado por falha de assinatura.",
    facts: {
      statusCode: "403",
      method: "POST",
      authType: "Desconhecido",
      errorMessage: "invalid signature for webhook payload",
      occursIn: "Webhook",
      payloadSent: "Sim",
      missingRequiredFields: "Não",
      credentialRecentlyUpdated: "Sim",
      frequency: "Sempre",
      externalServiceDown: "Não"
    }
  },
  {
    id: "service-unavailable",
    name: "503 intermitente",
    description: "Serviço externo instável durante sincronização.",
    facts: {
      statusCode: "503",
      method: "GET",
      authType: "Bearer Token",
      errorMessage: "service temporarily unavailable",
      occursIn: "Sincronização agendada",
      payloadSent: "Não",
      missingRequiredFields: "Não",
      credentialRecentlyUpdated: "Não",
      frequency: "Intermitente",
      externalServiceDown: "Sim"
    }
  }
];
