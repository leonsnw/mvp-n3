# Sistema Especialista para Diagnóstico de Falhas em APIs

Protótipo acadêmico para a disciplina de Inteligência Artificial, com foco em **Sistemas Baseados em Regras** aplicados ao contexto de Engenharia de Software.

## Objetivo

Diagnosticar falhas comuns em integrações REST/API a partir de dados informados pelo usuário, retornando uma causa provável, categoria do problema, gravidade, confiança, explicação, recomendações e regras disparadas.

O sistema funciona totalmente no navegador, sem backend, sem IA generativa e sem chamadas para APIs externas.

## Tema de IA relacionado

O projeto demonstra conceitos de **Sistemas Baseados em Regras**, incluindo:

- base de conhecimento;
- regras de produção;
- fatos informados pelo usuário;
- motor de inferência;
- forward chaining;
- demonstração conceitual de backward chaining;
- sistema especialista.

## Como o sistema funciona

1. O usuário informa fatos sobre uma falha de integração.
2. O motor de inferência avalia todas as regras cadastradas.
3. As regras cujas condições são verdadeiras são disparadas.
4. O sistema soma os pesos das regras relevantes.
5. A categoria com maior evidência é escolhida como diagnóstico provável.
6. O sistema exibe explicação, recomendações e rastreamento das regras.

## O que são fatos

Fatos são informações iniciais sobre o problema, como:

- código HTTP retornado;
- método HTTP;
- tipo de autenticação;
- mensagem de erro;
- contexto da falha;
- presença de payload;
- campos obrigatórios ausentes;
- alteração recente de credencial;
- frequência do erro;
- possível indisponibilidade externa.

## O que são regras

Regras são estruturas do tipo:

```ts
SE uma condição for verdadeira
ENTÃO gere uma conclusão
```

Exemplo:

```text
SE status HTTP = 401
ENTÃO categoria = Autenticação
Diagnóstico = Credenciais inválidas, expiradas ou ausentes.
```

A base de conhecimento deste protótipo possui 28 regras de produção.

## O que é motor de inferência

O motor de inferência é o módulo que avalia os fatos contra a base de regras. Neste projeto, ele usa principalmente **forward chaining**:

```text
Fatos informados -> regras avaliadas -> regras disparadas -> conclusão -> recomendações
```

O sistema também mostra uma demonstração conceitual de **backward chaining**, testando uma hipótese de diagnóstico e exibindo as evidências encontradas.

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Depois abra a URL exibida no terminal, normalmente:

```text
http://localhost:5173
```

## Exemplos de uso

A interface possui botões para carregar casos prontos:

- erro 401 com token inválido;
- erro 422 com campo obrigatório ausente;
- erro 429 por excesso de requisições;
- webhook com assinatura inválida;
- erro 503 intermitente.

Também é possível preencher os campos manualmente e clicar em **Diagnosticar falha**.

## Estrutura do projeto

```text
src/
  App.tsx
  main.tsx
  styles.css
  domain/
    facts.ts
    inferenceEngine.ts
    rules.ts
    types.ts
  components/
    DiagnosticForm.tsx
    DiagnosticResult.tsx
    KnowledgeBaseViewer.tsx
    RuleTrace.tsx
  data/
    sampleCases.ts
```

## Limitações do protótipo

- Não executa chamadas reais para APIs.
- Não usa modelos de machine learning.
- Não interpreta logs completos automaticamente.
- A confiança é calculada por pesos definidos nas regras.
- O diagnóstico depende da qualidade dos fatos informados.

## Melhorias futuras

- Importar logs reais de requisições.
- Permitir edição visual da base de regras.
- Exportar o diagnóstico em PDF ou Markdown.
- Adicionar testes automatizados para a base de conhecimento.
- Integrar com ferramentas de observabilidade em uma versão com backend.
