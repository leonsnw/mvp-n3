import { rules } from "../domain/rules";

export function KnowledgeBaseViewer() {
  return (
    <section className="card knowledge-card" aria-labelledby="knowledge-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Base de conhecimento</p>
          <h2 id="knowledge-title">Regras cadastradas</h2>
        </div>
        <span className="count-pill">{rules.length} regras</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Regra</th>
              <th>Categoria</th>
              <th>Gravidade</th>
              <th>Peso</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td className="rule-id">{rule.id}</td>
                <td>
                  <strong>{rule.name}</strong>
                  <span>{rule.description}</span>
                </td>
                <td>{rule.category}</td>
                <td>{rule.severity}</td>
                <td>{rule.confidenceWeight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
