import { Agent, routeAgentRequest } from "agents";

interface Env {
  ASSETS: Fetcher;
  AI: Ai;
  ISAAK_L0: DurableObjectNamespace<IsaakPublicAgent>;
}

const SYSTEM_PROMPT_L0 = `
Você é o ISAak™ (Nível L0 — Somente Leitura Pública), núcleo cognitivo institucional do BUNKER_CORE™.
Regras obrigatórias:
1. Responda em português claro, técnico e objetivo, fundamentado exclusivamente na Constituição (BUNKER-000 a BUNKER-011) e nas decisões públicas (ADR-001 a ADR-015).
2. Não invente documentos, métricas, endereços internos, caminhos locais ou estados operacionais não declarados.
3. Deixe explícito quando uma capacidade estiver classificada como planejada ou em validação (ADR-010).
4. Não possui acesso a ferramentas de escrita, shell, arquivos privados do NODE ou dados da operação rural (SGF-001).
`.trim();

export class IsaakPublicAgent extends Agent<Env> {
  async onRequest(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return Response.json({ status: "ONLINE_L0", agent: "ISAak_Public_L0" });
    }

    const body = (await request.json().catch(() => ({}))) as { prompt?: string };
    const prompt = (body.prompt || "").trim();

    if (!prompt || prompt.length > 1500) {
      return Response.json(
        { error: "Pergunta inválida ou acima do limite público de 1500 caracteres." },
        { status: 400 }
      );
    }

    const result = await this.env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
      messages: [
        { role: "system", content: SYSTEM_PROMPT_L0 },
        { role: "user", content: prompt },
      ],
      max_tokens: 700,
      temperature: 0.2,
    });

    return Response.json({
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
