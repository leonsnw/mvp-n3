import {
  authTypeOptions,
  defaultFacts,
  frequencyOptions,
  httpMethodOptions,
  httpStatusOptions,
  occurrenceOptions,
  triStateOptions
} from "../domain/facts";
import type { Facts } from "../domain/types";
import type { SampleCase } from "../data/sampleCases";

type DiagnosticFormProps = {
  facts: Facts;
  sampleCases: SampleCase[];
  onChange: (facts: Facts) => void;
  onDiagnose: () => void;
  onClear: () => void;
  onLoadSample: (sample: SampleCase) => void;
};

export function DiagnosticForm({
  facts,
  sampleCases,
  onChange,
  onDiagnose,
  onClear,
  onLoadSample
}: DiagnosticFormProps) {
  function updateField<K extends keyof Facts>(field: K, value: Facts[K]) {
    onChange({ ...facts, [field]: value });
  }

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Entrada</p>
          <h2 id="form-title">Dados da falha</h2>
        </div>
        <div className="form-actions">
          <button type="button" className="button secondary" onClick={onClear}>
            Limpar formulário
          </button>
          <button type="button" className="button primary" onClick={onDiagnose}>
            Diagnosticar falha
          </button>
        </div>
      </div>

      <div className="form-group-title">
        <span>Casos prontos</span>
      </div>
      <div className="sample-grid" aria-label="Casos de exemplo">
        {sampleCases.map((sample) => (
          <button
            type="button"
            className="sample-button"
            key={sample.id}
            onClick={() => onLoadSample(sample)}
          >
            <strong>{sample.name}</strong>
            <span>{sample.description}</span>
          </button>
        ))}
      </div>

      <div className="form-group-title">
        <span>Fatos observados</span>
      </div>
      <div className="fields-grid">
        <label className="field">
          <span>Código HTTP retornado</span>
          <select
            value={facts.statusCode}
            onChange={(event) => updateField("statusCode", event.target.value as Facts["statusCode"])}
          >
            {httpStatusOptions.map((option) => (
              <option key={option} value={option}>
                {option === "outro" ? "outro" : option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Método HTTP</span>
          <select
            value={facts.method}
            onChange={(event) => updateField("method", event.target.value as Facts["method"])}
          >
            {httpMethodOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Tipo de autenticação</span>
          <select
            value={facts.authType}
            onChange={(event) => updateField("authType", event.target.value as Facts["authType"])}
          >
            {authTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>O erro ocorre em</span>
          <select
            value={facts.occursIn}
            onChange={(event) => updateField("occursIn", event.target.value as Facts["occursIn"])}
          >
            {occurrenceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>O payload foi enviado?</span>
          <select
            value={facts.payloadSent}
            onChange={(event) => updateField("payloadSent", event.target.value as Facts["payloadSent"])}
          >
            {triStateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Existem campos obrigatórios ausentes?</span>
          <select
            value={facts.missingRequiredFields}
            onChange={(event) =>
              updateField("missingRequiredFields", event.target.value as Facts["missingRequiredFields"])
            }
          >
            {triStateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Token ou credencial atualizado recentemente?</span>
          <select
            value={facts.credentialRecentlyUpdated}
            onChange={(event) =>
              updateField(
                "credentialRecentlyUpdated",
                event.target.value as Facts["credentialRecentlyUpdated"]
              )
            }
          >
            {triStateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>O erro acontece sempre ou apenas às vezes?</span>
          <select
            value={facts.frequency}
            onChange={(event) => updateField("frequency", event.target.value as Facts["frequency"])}
          >
            {frequencyOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>O serviço externo parece estar fora do ar?</span>
          <select
            value={facts.externalServiceDown}
            onChange={(event) =>
              updateField("externalServiceDown", event.target.value as Facts["externalServiceDown"])
            }
          >
            {triStateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="field field-wide">
          <span>Mensagem de erro retornada pela API</span>
          <textarea
            value={facts.errorMessage}
            rows={5}
            onChange={(event) => updateField("errorMessage", event.target.value)}
            placeholder="Ex.: invalid token, missing required field, rate limit exceeded..."
          />
        </label>
      </div>

      <div className="reset-note">
        <button type="button" className="text-button" onClick={() => onChange(defaultFacts)}>
          Restaurar valores iniciais
        </button>
      </div>
    </section>
  );
}
