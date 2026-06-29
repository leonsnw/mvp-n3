import type { DiagnosticResult as DiagnosticResultType, Severity } from "../domain/types";

type DiagnosticResultProps = {
  result: DiagnosticResultType | null;
};

export function DiagnosticResult({ result }: DiagnosticResultProps) {
  if (!result) {
    return (
      <section className="card result-card result-empty" aria-labelledby="result-title">
        <div className="empty-illustration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="eyebrow">Resultado</p>
        <h2 id="result-title">Nenhum diagnóstico gerado</h2>
        <p>Informe os dados da falha ou selecione um caso pronto para visualizar a análise.</p>
      </section>
    );
  }

  return (
    <section className="card result-card" aria-labelledby="result-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Resultado</p>
          <h2 id="result-title">Diagnóstico principal</h2>
        </div>
        <div className="confidence-box">
          <span>Confiança</span>
          <strong>{result.confidence}%</strong>
        </div>
      </div>

      <div className="diagnosis-block">
        <span className="diagnosis-label">Causa provável</span>
        <p className="diagnosis-text">{result.diagnosis}</p>
        <div className="badge-row">
          <span className="badge category-badge">{result.category}</span>
          <span className={`badge severity-badge ${severityClass(result.severity)}`}>
            Gravidade {result.severity}
          </span>
        </div>
      </div>

      <div className="confidence-meter">
        <div className="meter-copy">
          <span>Nível de confiança</span>
          <strong>{result.confidence}%</strong>
        </div>
        <div className="progress-track" aria-label={`Confiança ${result.confidence}%`}>
          <div className="progress-fill" style={{ width: `${result.confidence}%` }} />
        </div>
      </div>

      <div className="result-section">
        <h3>Explicação</h3>
        <p>{result.explanation}</p>
      </div>

      <div className="result-section">
        <h3>Ações recomendadas</h3>
        <ul className="recommendation-list">
          {result.recommendations.map((recommendation) => (
            <li key={recommendation}>{recommendation}</li>
          ))}
        </ul>
      </div>

      <div className="result-section">
        <h3>Sugestão de resposta técnica</h3>
        <p className="technical-response">{result.technicalResponse}</p>
      </div>

      <div className="result-section">
        <h3>Como o sistema raciocinou</h3>
        <div className="reasoning-flow" aria-label="Fluxo do raciocínio">
          <span><b>1</b> Fatos</span>
          <span><b>2</b> Regras</span>
          <span><b>3</b> Evidências</span>
          <span><b>4</b> Diagnóstico</span>
          <span><b>5</b> Ações</span>
        </div>
      </div>
    </section>
  );
}

function severityClass(severity: Severity) {
  return {
    Baixa: "severity-low",
    Média: "severity-medium",
    Alta: "severity-high",
    Crítica: "severity-critical"
  }[severity];
}
