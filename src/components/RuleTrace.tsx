import type { BackwardChainingTrace, TriggeredRule } from "../domain/types";

type RuleTraceProps = {
  triggeredRules: TriggeredRule[];
  backwardChaining?: BackwardChainingTrace;
};

export function RuleTrace({ triggeredRules, backwardChaining }: RuleTraceProps) {
  return (
    <section className="card trace-card" aria-labelledby="trace-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Inferência</p>
          <h2 id="trace-title">Rastreamento das regras</h2>
        </div>
        <span className="count-pill">{triggeredRules.length} regra(s)</span>
      </div>

      {triggeredRules.length === 0 ? (
        <p className="muted-text">Nenhuma regra foi ativada pelos fatos informados.</p>
      ) : (
        <div className="triggered-list">
          {triggeredRules.map((rule) => (
            <article className="triggered-item" key={rule.id}>
              <div className="rule-code">{rule.id}</div>
              <div>
                <div className="triggered-title">
                  <strong>{rule.name}</strong>
                  <span>{rule.confidenceWeight} pts</span>
                </div>
                <p>{rule.description}</p>
                <div className="mini-meta">
                  <span>{rule.category}</span>
                  <span>{rule.conclusion}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {backwardChaining ? (
        <div className="backward-panel">
          <h3>Demonstração conceitual de backward chaining</h3>
          <p>
            <strong>Hipótese testada:</strong> {backwardChaining.hypothesis}
          </p>
          <div>
            <strong>Evidências encontradas:</strong>
            <ul>
              {backwardChaining.evidences.map((evidence) => (
                <li key={evidence}>{evidence}</li>
              ))}
            </ul>
          </div>
          <p>
            <strong>Conclusão:</strong> {backwardChaining.conclusion}
          </p>
        </div>
      ) : null}
    </section>
  );
}
