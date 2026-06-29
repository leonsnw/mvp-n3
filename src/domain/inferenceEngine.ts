import { rules } from "./rules";
import type { DiagnosticCategory, DiagnosticResult, Facts, Rule, Severity, TriggeredRule } from "./types";

const severityScore: Record<Severity, number> = {
  Baixa: 1,
  Média: 2,
  Alta: 3,
  Crítica: 4
};

const fallbackRecommendations = [
  "Verificar logs completos da requisição.",
  "Conferir documentação oficial da API.",
  "Testar a chamada em ambiente isolado.",
  "Validar URL, headers, autenticação e payload.",
  "Coletar o corpo completo da resposta de erro."
];

export function runInference(facts: Facts): DiagnosticResult {
  const firedRules = rules.filter((rule) => rule.condition(facts));

  if (firedRules.length === 0) {
    return buildUndefinedResult();
  }

  const category = getMostLikelyCategory(firedRules);
  const relevantRules = firedRules.filter((rule) => rule.category === category);
  const primaryRule = getPrimaryRule(relevantRules);
  const confidence = calculateConfidence(relevantRules);
  const severity = getHighestSeverity(relevantRules);
  const recommendations = unique(relevantRules.flatMap((rule) => rule.recommendations)).slice(0, 7);
  const explanation = buildExplanation(relevantRules, category, confidence);

  return {
    diagnosis: primaryRule.conclusion,
    category,
    severity,
    confidence,
    explanation,
    recommendations,
    triggeredRules: firedRules.map(toTriggeredRule),
    technicalResponse: buildTechnicalResponse(category, primaryRule.conclusion),
    backwardChaining: buildBackwardChainingTrace(category, relevantRules, confidence)
  };
}

function getMostLikelyCategory(firedRules: Rule[]): DiagnosticCategory {
  const scoreByCategory = firedRules.reduce<Record<string, number>>((scores, rule) => {
    scores[rule.category] = (scores[rule.category] ?? 0) + rule.confidenceWeight;
    return scores;
  }, {});

  const [category] = Object.entries(scoreByCategory).sort((a, b) => b[1] - a[1])[0];
  return category as DiagnosticCategory;
}

function getPrimaryRule(rulesForCategory: Rule[]): Rule {
  return [...rulesForCategory].sort((a, b) => {
    if (b.confidenceWeight !== a.confidenceWeight) {
      return b.confidenceWeight - a.confidenceWeight;
    }

    return severityScore[b.severity] - severityScore[a.severity];
  })[0];
}

function calculateConfidence(rulesForCategory: Rule[]): number {
  const rawScore = rulesForCategory.reduce((total, rule) => total + rule.confidenceWeight, 0);
  return Math.min(100, Math.round(rawScore));
}

function getHighestSeverity(rulesForCategory: Rule[]): Severity {
  return [...rulesForCategory].sort((a, b) => severityScore[b.severity] - severityScore[a.severity])[0]
    .severity;
}

function buildExplanation(rulesForCategory: Rule[], category: DiagnosticCategory, confidence: number) {
  const explanations = unique(rulesForCategory.map((rule) => rule.explanation));
  const evidenceList = rulesForCategory.map((rule) => rule.id).join(", ");

  return `A categoria "${category}" foi selecionada porque as regras ${evidenceList} foram ativadas. ${explanations.join(
    " "
  )} A confiança foi calculada pela soma dos pesos das regras relevantes, limitada a 100%, resultando em ${confidence}%.`;
}

function buildTechnicalResponse(category: DiagnosticCategory, diagnosis: string) {
  if (category === "Indefinido") {
    return "Não foi possível determinar uma causa provável com os dados informados. Recomendamos coletar logs completos, validar URL, headers, autenticação e payload antes de uma nova análise.";
  }

  return `Identificamos que a falha provavelmente está relacionada a ${category.toLowerCase()}: ${diagnosis} Recomendamos validar as evidências apontadas pelas regras disparadas e aplicar as ações corretivas sugeridas antes de reenviar a integração.`;
}

function buildBackwardChainingTrace(
  category: DiagnosticCategory,
  rulesForCategory: Rule[],
  confidence: number
) {
  const hypothesis = `Problema de ${category}`;
  const evidences = rulesForCategory.map((rule) => `${rule.id}: ${rule.description}`);
  const confidenceLabel = confidence >= 80 ? "alta" : confidence >= 55 ? "média" : "baixa";

  return {
    hypothesis,
    evidences,
    conclusion: `Hipótese confirmada com confiança ${confidenceLabel} (${confidence}%).`
  };
}

function toTriggeredRule(rule: Rule): TriggeredRule {
  const { condition: _condition, ...triggeredRule } = rule;
  return triggeredRule;
}

function unique(values: string[]) {
  return [...new Set(values)];
}

function buildUndefinedResult(): DiagnosticResult {
  return {
    diagnosis: "Não foi possível determinar uma causa provável com os dados informados.",
    category: "Indefinido",
    severity: "Baixa",
    confidence: 0,
    explanation:
      "Nenhuma regra forte da base de conhecimento foi ativada. O sistema precisa de mais evidências sobre status, mensagem de erro, autenticação, payload ou disponibilidade externa.",
    recommendations: fallbackRecommendations,
    triggeredRules: [],
    technicalResponse:
      "Não foi possível determinar uma causa provável com os dados informados. Recomendamos coletar logs completos e revisar URL, headers, autenticação e payload.",
    backwardChaining: {
      hypothesis: "Causa indefinida",
      evidences: ["Nenhuma regra da base de conhecimento foi confirmada pelos fatos informados."],
      conclusion: "Hipótese não confirmada. São necessárias mais evidências para concluir o diagnóstico."
    }
  };
}
