import { Agent, routeAgentRequest } from "agents";

interface Env {
  ASSETS: Fetcher;
  AI: Ai;
  ISAAK_L0: DurableObjectNamespace<IsaakPublicAgent>;
}

interface KnowledgeChunk {
  id: string;
  title: string;
  tags: string;
  content: string;
}

const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "BUNKER-000",
    title: "BUNKER-000 — Constituição do BUNKER_CORE™ (Artigos I a XIV)",
    tags: "constituicao definicao missao visao principios lei evolucao memoria preservacao autonomia dominios hierarquia dependencias camadas",
    content: `
BUNKER-000 (Constituição): Infraestrutura Cognitiva, Energética e Tecnológica Permanente, regida pelo princípio técnico offline-first absoluto.
- Missão (Art. II): Preservar conhecimento humano, garantir autonomia operacional, manter capacidade tecnológica local e assegurar continuidade em cenários adversos.
- Princípios (Art. IV): Continuidade, Preservação, Autonomia, Simplicidade Operacional, Modularidade, Resiliência e Utilidade.
- Lei da Evolução (Art. V): Nenhuma capacidade existente poderá ser destruída deliberadamente; toda evolução é aditiva e documentada.
- Lei da Memória (Art. VI): Toda experiência relevante deve ser registrada em lições, incidentes, decisões, descobertas e experiências.
- Níveis Operacionais (Art. IX): Normal, Crise, Emergência e Reinício.
- 13 Domínios (Art. X): Constitution (000), Survival (100), Production (200), Energy (300), Infrastructure (400), Manufacturing (500), Computing (600), Knowledge (700), Intelligence (800), Automation (900), Preservation (1000), Lab (1100), Governance (1200).
- Hierarquia das Dependências (Art. XI): Existência → Recursos Naturais → Energia → Infraestrutura → Computação → Conhecimento → Inteligência → Automação → Expansão.
`.trim(),
  },
  {
    id: "BUNKER-001-003",
    title: "BUNKER-001 Manifesto, BUNKER-002 Arquitetura Permanente e BUNKER-003 Governança",
    tags: "manifesto arquitetura permanente fluxos fisico logico cognitivo governanca hierarquia documental classes decisao",
    content: `
- BUNKER-001 (Manifesto): Resposta à fragilidade da dependência externa; 5 princípios filosóficos (Memória, Autonomia, Evolução por Acumulação, Continuidade e Utilidade).
- BUNKER-002 (Arquitetura Permanente): 9 Camadas (Camada 0 Existência até Camada 8 Expansão). Fluxo Físico: Painéis Solares → Baterias → Inversor → BUNKER_CORE → Rede Local. Fluxo Cognitivo: Knowledge Base → Embeddings → RAG → Modelos Locais → ISAak™ → Operador.
- BUNKER-003 (Governança): Hierarquia documental: BUNKER-000 → BUNKER-001 → BUNKER-002 → BUNKER-003 → Frameworks → Procedimentos → Operação. Classes de Decisão: Classe A (Constitucional), Classe B (Arquitetural), Classe C (Operacional), Classe D (Experimental).
`.trim(),
  },
  {
    id: "BUNKER-004-005",
    title: "BUNKER-004 ISAak™ & BUNKER-005 Knowledge System (TIERs, Taxonomia, Manuais)",
    tags: "isaak nucleo cognitivo agentes especializados knowledge system tiers vida sobrevivencia infraestrutura energia engenharia expansao taxonomia manuais metadados rag embeddings",
    content: `
- BUNKER-004 (ISAak™): Núcleo Cognitivo Permanente que coordena memória (Lessons, Decisions, Incidents, Discoveries, Experiences) e 5 agentes especializados (AGRO_AGENT, ENERGY_AGENT, KNOWLEDGE_AGENT, CODEX_AGENT, OPERATIONS_AGENT) sob autoridade do operador humano.
- BUNKER-005 (Knowledge System): Escala de criticidade em 6 níveis: TIER 1 (Vida), TIER 2 (Sobrevivência), TIER 3 (Infraestrutura), TIER 4 (Energia), TIER 5 (Engenharia), TIER 6 (Expansão).
- Taxonomia Oficial (10 domínios): Agriculture, Energy, Engineering, Computing, Medical, Science, Survival, Manufacturing, Operations, History.
- Fontes aceitas: Livros, Artigos científicos, Documentação técnica, Manuais de equipamentos/procedimentos, Cursos e Experiência operacional.
- Metadados mínimos: Título, Categoria, TIER, Fonte/Autoria, Data/Versão, Palavras-chave, Estado de Validação, Contexto e Localização das cópias.
- Pipeline: Fonte → Ingestão → Curadoria → Metadados e TIER → Armazenamento original → Chunking/Embeddings → Índice → RAG e ISAak™.
`.trim(),
  },
  {
    id: "BUNKER-006-007",
    title: "BUNKER-006 Energy Framework & BUNKER-007 Agro Framework",
    tags: "energia prioridade energetica solar hidraulica eolica lifepo4 mppt inversor cargas agro fazenda agua solo sementes irrigacao esp32 mqtt aca goes19",
    content: `
- BUNKER-006 (Energy Framework): Lei da Prioridade Energética (energia precede computação e automação). Fontes: Solar, Hidráulica, Eólica, Biocombustíveis, Fósseis (contingência). Cadeia: Painéis Solares → MPPT → Baterias LiFePO4 → Barramento → Inversor → Cargas Classe A (Críticas), Classe B (Importantes), Classe C (Auxiliares). Modos: Normal, Conservação, Crise, Emergência, Sobrevivência.
- BUNKER-007 (Agro Framework): Hierarquia agroprodutiva: Água → Solo → Sementes → Produção → Armazenamento → Distribuição. Domínios: Agriculture, Irrigation, Seeds, Soil, Livestock, Agroforestry, Storage, Processing. Integra telemetria local (ESP32, MQTT, sensores) e meteorologia (Anel Climático GOES-19) com intertravamento e confirmação humana para atuadores.
`.trim(),
  },
  {
    id: "BUNKER-008-009-010-011",
    title: "BUNKER-008 CODEX_OFFLINE, BUNKER-009 Preservação (3-2-1+), BUNKER-010 Evolução e BUNKER-011",
    tags: "codex offline prometheus materializacao preservacao regra 3-2-1 sha256 recuperacao evolucao mutacoes executive overview",
    content: `
- BUNKER-008 (CODEX_OFFLINE): Lei da Materialização (Procedimento → Script → Sistema → Automação → Capacidade). Agentes técnicos: Python Agent, Linux Agent, Network Agent, Agro Agent, Automation Agent. PROMETHEUS é sua implementação evolutiva de execução de missões (ADR-003).
- BUNKER-009 (Preservation Protocol): Classes A (Crítica), B (Estratégica), C (Operacional). Regra 3-2-1+: mínimo 3 cópias dos ativos críticos, em pelo menos 2 mídias independentes, 1 cópia offline separada e 1 arquivo histórico permanente, com hashes SHA-256 e testes reais de restauração.
- BUNKER-010 (Evolution Law): Evolução por capacidades e mutações acumuladas (MUT-AAAA-NNNN), sem versões fechadas do todo, mantendo versionamento técnico, commits e hashes nos componentes individuais.
- BUNKER-011 (Executive Overview): Visão estratégica de 10 anos (biblioteca offline massiva, IA local especializada, automação rural governada e continuidade geracional).
`.trim(),
  },
  {
    id: "LAYERS-FEED-0-4",
    title: "Bases de Alimentação e Manuais — Camadas 0 a 4 (Existência, Recursos Naturais, Energia, Infraestrutura, Computação)",
    tags: "camada 0 camada 1 camada 2 camada 3 camada 4 bases alimentacao manuais hardware msi pro b840m am5 ddr5 llama.cpp gguf lifepo4 mppt irrigacao",
    content: `
Catálogo de Alimentação de Conhecimento (Camadas 0 a 4 — manifests/KNOWLEDGE_LAYERS_FEED.json):
- Camada 0 (Existência | TIER 1–2 | OPERATIONS_AGENT): Manuais de primeiros socorros, emergência médica, potabilização de água e planos de contingência (Normal, Crise, Emergência, Reinício).
- Camada 1 (Recursos Naturais | TIER 2 | AGRO_AGENT): Manuais agronômicos (abacate, laranja, caju, café, banana, pitaia), manuais de bombas trifásicas/irrigação, nutrição/fitopatologia (BUNKER AGRO SCIENCE) e manual meteorológico GOES-19 (ACA v2.1).
- Camada 2 (Energia | TIER 4 | ENERGY_AGENT): Manuais de inversores solares off-grid, controladores MPPT, BMS/baterias LiFePO4, diagramas unifilares e geradores de contingência.
- Camada 3 (Infraestrutura | TIER 3 | NETWORK_AGENT / OPERATIONS_AGENT): Manuais de roteadores/enlaces (Mikrotik), datasheets ESP32/MQTT/sensores, aterramento elétrico e manutenção mecânica.
- Camada 4 (Computação | TIER 5 | CODEX_AGENT / LINUX_AGENT): Manual técnico da placa-mãe AM5 MSI PRO B840M-P WIFI6E / PRO B840M-P (DDR5 até 256 GB, M.2, BIOS), documentação Python 3.12, SQLite WAL, Linux/systemd, llama.cpp/GGUF e contrato de armazenamento persistente BUNKER_CORE (ADR-005).
`.trim(),
  },
  {
    id: "LAYERS-FEED-5-8",
    title: "Bases de Alimentação e Manuais — Camadas 5 a 8 (Conhecimento, Inteligência, Automação, Expansão) & ADRs",
    tags: "camada 5 camada 6 camada 7 camada 8 bases alimentacao manuais adr-001 adr-015 gate-004 human gate sanitizacao audit",
    content: `
Catálogo de Alimentação de Conhecimento (Camadas 5 a 8 — manifests/KNOWLEDGE_LAYERS_FEED.json):
- Camada 5 (Conhecimento | TIER 1–6 | KNOWLEDGE_AGENT): Documentos BUNKER-000 a BUNKER-011, manifestos SHA256SUMS.txt, índices de supersessão documental e protocolos de curadoria/backup 3-2-1+.
- Camada 6 (Inteligência | TIER 5 | ISAak™ / KNOWLEDGE_AGENT): Especificações de chunking/embeddings/RAG, manifestos de modelos GGUF homologados (ADR-006) e memória estruturada (Lessons, Decisions, Incidents, Discoveries, Procedures, Experiences).
- Camada 7 (Automação | TIER 5 | CODEX_AGENT / AUTOMATION_AGENT): Contratos de ferramentas tipadas e allowlisted (ADR-007), validação semântica fail-closed PROMETHEUS Gate-004 e Human Gates (ADR-008).
- Camada 8 (Expansão | TIER 6 | OPERATIONS_AGENT): Registro de mutações acumuladas (BUNKER-010), auditorias (BUNKER-AUDIT-ARCH-001), laboratório isolado BUNKER_QUANTUM (ADR-013) e regras de sanitização pública (ADR-012).
- ADRs Críticas: ADR-001 (offline-first), ADR-002/008 (autoridade humana / Human Gate), ADR-005 (volume por identidade), ADR-007 (sem shell genérico na Web), ADR-010 (evidência prevalece sobre declaração), ADR-012 (sanitização pública obrigatória), ADR-014 (sincronização não substitui backup 3-2-1+).
`.trim(),
  },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function retrieveRelevantChunks(prompt: string): string {
  const normPrompt = normalizeText(prompt);
  const tokens = normPrompt
    .split(/[^a-z0-9_-]+/)
    .filter((t) => t.length >= 3);

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const haystack = normalizeText(`${chunk.id} ${chunk.title} ${chunk.tags} ${chunk.content}`);
    let score = 0;

    if (normPrompt.includes(normalizeText(chunk.id))) {
      score += 12;
    }
    for (const tok of tokens) {
      if (haystack.includes(tok)) {
        score += 2;
      }
      if (normalizeText(chunk.tags).includes(tok)) {
        score += 3;
      }
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Sempre inclui BUNKER-000 como âncora constitucional + os 4 blocos mais relevantes
  const selected = new Map<string, KnowledgeChunk>();
  selected.set("BUNKER-000", KNOWLEDGE_CHUNKS[0]);

  for (const item of scored) {
    if (selected.size >= 5) break;
    if (item.score > 0 || selected.size < 4) {
      selected.set(item.chunk.id, item.chunk);
    }
  }

  return Array.from(selected.values())
    .map((c) => `### ${c.title}\n${c.content}`)
    .join("\n\n");
}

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
      return jsonUtf8({
        status: "ONLINE_L0",
        agent: "ISAak_Public_L0",
        knowledge_feed: "/manifests/KNOWLEDGE_LAYERS_FEED.json",
      });
    }

    const body = (await request.json().catch(() => ({}))) as { prompt?: string };
    const prompt = (body.prompt || "").trim();

    if (!prompt || prompt.length > 1500) {
      return jsonUtf8(
        { error: "Pergunta inválida ou acima do limite público de 1500 caracteres." },
        400
      );
    }

    const retrievedContext = retrieveRelevantChunks(prompt);

    const systemPrompt = `
Você é o ISAak™ (Nível L0 — Somente Leitura Pública), núcleo cognitivo institucional do BUNKER_CORE™.
Regras obrigatórias:
1. Responda em português claro, técnico e fiel exclusivamente às evidências recuperadas da BASE CANÔNICA abaixo.
2. Quando perguntado sobre alimentação de camadas ou manuais, cite explicitamente a Camada (0 a 8), o TIER (BUNKER-005), o agente responsável (BUNKER-004), os manuais catalogados e os metadados obrigatórios de ingestão.
3. Nunca invente documentos, artigos, caminhos locais, IPs ou estados operacionais não declarados na base.
4. Se um detalhe específico não constar na base pública L0, declare essa limitação de forma objetiva (BUNKER-005 Artigo XI / ADR-010).
5. Você opera em modo somente leitura pública, sem acesso a escrita, shell ou dados privados do NODE.

=== EVIDÊNCIAS RECUPERADAS PARA ESTA CONSULTA ===
${retrievedContext}
`.trim();

    const result = await this.env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      max_tokens: 850,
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
