import { useState } from "react";
import { DiagnosticForm } from "./components/DiagnosticForm";
import { DiagnosticResult } from "./components/DiagnosticResult";
import { KnowledgeBaseViewer } from "./components/KnowledgeBaseViewer";
import { RuleTrace } from "./components/RuleTrace";
import { sampleCases, type SampleCase } from "./data/sampleCases";
import { defaultFacts } from "./domain/facts";
import { runInference } from "./domain/inferenceEngine";
import { rules } from "./domain/rules";
import type { DiagnosticResult as DiagnosticResultType, Facts } from "./domain/types";

export default function App() {
  const [facts, setFacts] = useState<Facts>(defaultFacts);
  const [result, setResult] = useState<DiagnosticResultType | null>(null);

  function handleDiagnose() {
    setResult(runInference(facts));
  }

  function handleClear() {
    setFacts(defaultFacts);
    setResult(null);
  }

  function handleLoadSample(sample: SampleCase) {
    setFacts(sample.facts);
    setResult(runInference(sample.facts));
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-block">
          <div className="brand-mark">API</div>
          <div>
            <span className="app-kicker">Sistema especialista</span>
            <h1>Diagnóstico de falhas em APIs</h1>
          </div>
        </div>

        <div className="header-stats" aria-label="Resumo do sistema">
          <div>
            <span>Regras</span>
            <strong>{rules.length}</strong>
          </div>
          <div>
            <span>Inferência</span>
            <strong>Forward</strong>
          </div>
          <div>
            <span>Execução</span>
            <strong>Local</strong>
          </div>
        </div>
      </header>

      <div className="workspace-grid">
        <DiagnosticForm
          facts={facts}
          sampleCases={sampleCases}
          onChange={setFacts}
          onDiagnose={handleDiagnose}
          onClear={handleClear}
          onLoadSample={handleLoadSample}
        />

        <div className="side-stack">
          <DiagnosticResult result={result} />
          <RuleTrace
            triggeredRules={result?.triggeredRules ?? []}
            backwardChaining={result?.backwardChaining}
          />
        </div>
      </div>

      <KnowledgeBaseViewer />
    </main>
  );
}
