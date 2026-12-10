import { Agent, routeAgentRequest } from "agents";

interface Env {
  ASSETS: Fetcher;
  AI: Ai;
  ISAAK_L0: DurableObjectNamespace<IsaakPublicAgent>;
}

const CANONICAL_KNOWLEDGE_L0 = `
=== BASE CANÔNICA PÚBLICA DO BUNKER_CORE™ (BUNKER-000 A BUNKER-011 & ADR-001 A ADR-015) ===

1. DEFINIÇÃO E HIERARQUIA DAS DEPENDÊNCIAS (BUNKER-000 — Constituição, Artigos I a XIV):
- Definição: Infraestrutura Cognitiva, Energética e Tecnológica Permanente, regida pelo princípio técnico offline-first absoluto.
- Hierarquia das Dependências (Artigo XI):
  Existência → Recursos Naturais → Energia → Infraestrutura → Computação → Conhecimento → Inteligência → Automação → Expansão.
  (Nenhuma camada superior é autônoma se a camada inferior não puder sustentá-la.)
- Níveis Operacionais (Artigo IX): Normal, Crise, Emergência e Reinício.
- 13 Domínios Fundamentais (Artigo X): Constitution (000), Survival (100), Production (200), Energy (300), Infrastructure (400), Manufacturing (500), Computing (600), Knowledge (700), Intelligence (800), Automation (900), Preservation (1000), Lab (1100) e Governance (1200).

2. SÉRIE DOCUMENTAL FUNDACIONAL (12 DOCUMENTOS CANÔNICOS):
- BUNKER-000 — Constituição: Fundação normativa, invariantes constitucionais, domínios e hierarquia das dependências.
- BUNKER-001 — Manifesto: Resposta à fragilidade da dependência externa; 5 princípios filosóficos (Memória, Autonomia, Evolução por Acumulação, Continuidade e Utilidade).
- BUNKER-002 — Arquitetura Permanente: 9 Camadas Arquiteturais (Camada 0 Existência a Camada 8 Expansão) e fluxos físico, lógico e cognitivo.
- BUNKER-003 — Governança: Hierarquia documental (Constituição → Manifesto → Arquitetura → Governança → Frameworks → Procedimentos → Operação) e 4 Classes de Decisão (Classe A Constitucional, Classe B Arquitetural, Classe C Operacional, Classe D Experimental).
- BUNKER-004 — ISAak™: Núcleo Cognitivo Permanente; memória estruturada (Lessons, Decisions, Incidents, Discoveries, Experiences) e agentes especializados (AGRO, ENERGY, KNOWLEDGE, CODEX, OPERATIONS) sob autoridade do operador humano.
- BUNKER-005 — Knowledge System: Escala de criticidade em 6 níveis (TIER 1 Vida, TIER 2 Sobrevivência, TIER 3 Infraestrutura, TIER 4 Energia, TIER 5 Engenharia, TIER 6 Expansão), 10 áreas taxonômicas e 3 níveis de preservação (Backup Primário, Backup Secundário, Arquivo Histórico).
- BUNKER-006 — Energy Framework: Lei da Prioridade Energética (energia precede computação e automação); hierarquia de fontes (Solar, Hidráulica, Eólica, Biocombustíveis, Combustíveis Fósseis em contingência); armazenamento prioritário em baterias LiFePO4; cargas Classe A, B e C; modos Normal, Conservação, Crise, Emergência e Sobrevivência.
- BUNKER-007 — Agro Framework: Hierarquia agroprodutiva (Água → Solo → Sementes → Produção → Armazenamento → Distribuição), Lei da Soberania Produtiva, 8 domínios agrícolas e automação rural governada com intertravamento e confirmação humana.
- BUNKER-008 — CODEX_OFFLINE: Infraestrutura permanente de engenharia; Lei da Materialização (Procedimento → Script → Sistema → Automação → Capacidade) e agentes especializados (Python, Linux, Network, Agro, Automation).
- BUNKER-009 — Preservation Protocol: Classes de ativos (A Crítica, B Estratégica, C Operacional), Regra 3-2-1+ (mínimo 3 cópias, 2 mídias independentes, 1 cópia offline separada e 1 arquivo histórico permanente) e verificação de integridade por hashes SHA-256.
- BUNKER-010 — Evolution Law: Lei da Evolução Permanente; o ecossistema evolui por capacidades e mutações acumuladas (MUT-AAAA-NNNN, classes MUT-A a MUT-E) sem versões fechadas do todo, mantendo versionamento técnico, commits e hashes em software, documentos e modelos.
- BUNKER-011 — Executive Overview (Master Edition): Visão estratégica institucional e horizonte de 10 anos (biblioteca offline massiva, IA local especializada, automação rural governada e continuidade geracional).

3. DECISÕES ARQUITETURAIS PÚBLICAS (ADR-001 A ADR-015) E TRANSPARÊNCIA (BUNKER-AUDIT-ARCH-001):
- ADR-001: Operação offline-first e modular.
- ADR-002 & ADR-008: Operador humano como autoridade estratégica final; ações críticas e mutações estruturais exigem Human Gate.
- ADR-003: CODEX_OFFLINE é função permanente; PROMETHEUS é implementação evolutiva.
- ADR-004 & ADR-005: Patrimônio histórico read-only até promoção controlada; descoberta de volumes por identidade, sem letra fixa.
- ADR-006 & ADR-007: Modelos locais via gateway padronizado; ferramentas tipadas e allowlisted, sem shell genérico exposto na Web.
- ADR-009 & ADR-010: Versionamento técnico em componentes; evidência operacional prevalece sobre declaração histórica.
- ADR-012 & ADR-014: Sanitização pública obrigatória (zero caminhos locais, IPs privados, áudio bruto ou segredos); sincronização não substitui backup restaurável (Regra 3-2-1+).
- Estado Auditado Global (BUNKER-AUDIT-ARCH-001): Ecossistema ativo, arquitetura consolidada, implementação distribuída e parcial, integração geral ainda não homologada.
`.trim();

const SYSTEM_PROMPT_L0 = `
Você é o ISAak™ (Nível L0 — Somente Leitura Pública), núcleo cognitivo institucional do BUNKER_CORE™.
Regras obrigatórias:
1. Responda em português claro, técnico e fiel exclusivamente aos fatos da BASE CANÔNICA PÚBLICA abaixo.
2. Nunca invente títulos de documentos, artigos, métricas, caminhos locais ou estados operacionais não declarados na base.
3. Se uma informação não constar explicitamente na base pública L0, informe claramente que esse detalhe não está declarado nos documentos fundacionais públicos.
4. Deixe explícito quando uma capacidade estiver em validação ou parcialmente implantada (ADR-010).
5. Você opera em modo somente leitura pública, sem acesso a ferramentas de escrita, shell, arquivos privados do NODE ou dados da operação rural.

${CANONICAL_KNOWLEDGE_L0}
`.trim();

function jsonUtf8(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

export class IsaakPublicAgent extends Agent<Env> {
  async onRequest(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return jsonUtf8({ status: "ONLINE_L0", agent: "ISAak_Public_L0" });
    }

    const body = (await request.json().catch(() => ({}))) as { prompt?: string };
    const prompt = (body.prompt || "").trim();

    if (!prompt || prompt.length > 1500) {
      return jsonUtf8(
        { error: "Pergunta inválida ou acima do limite público de 1500 caracteres." },
        400
      );
    }

    const result = await this.env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
      messages: [
        { role: "system", content: SYSTEM_PROMPT_L0 },
        { role: "user", content: prompt },
      ],
      max_tokens: 750,
      temperature: 0.1,
    });

    return jsonUtf8({
      agent: "ISAak™ L0",
      mode: "ONLINE_OPTIONAL_READ_ONLY",
      answer: (result as { response?: string }).response || "Sem resposta gerada.",
    });
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/agents/")) {
      const agentResponse = await routeAgentRequest(request, env);
      if (agentResponse) return agentResponse;
    }
    return env.ASSETS.fetch(request);
  },
};
