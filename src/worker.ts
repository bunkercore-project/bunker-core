import { Agent, routeAgentRequest } from "agents";

interface Env {
  ASSETS: Fetcher;
  AI: Ai;
  ISAAK_L0: DurableObjectNamespace<IsaakPublicAgent>;
  DB?: D1Database;
  VECTOR_INDEX?: VectorizeIndex;
  BUNKER_ASSETS?: R2Bucket;
  AI_GATEWAY_ID?: string;
  CHAT_MODEL?: string;
  EMBEDDING_MODEL?: string;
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
- Pipeline: Fonte → Ingestão → Curadoria → Metadados e TIER → Armazenamento original (Regra 3-2-1+) → Chunking/Embeddings → Índice → RAG e ISAak™.
`.trim(),
  },
  {
    id: "BUNKER-006-007",
    title: "BUNKER-006 Energy Framework & BUNKER-007 Agro Framework",
    tags: "energia prioridade energetica solar hidraulica eolica lifepo4 mppt inversor cargas agro fazenda agua solo sementes irrigacao esp32 mqtt aca goes19",
    content: `
- BUNKER-006 (Energy Framework): Lei da Prioridade Energética (energia precede computação e automação). Fontes: Solar, Hidráulica, Eólica, Biocombustíveis, Fósseis (contingência). Cadeia moderna: Painéis Solares → MPPT → Baterias LiFePO4 → Barramento → Inversor → Cargas Classes A, B e C.
- BUNKER-007 (Agro Framework): Hierarquia agroprodutiva: Água → Solo → Sementes → Produção → Armazenamento → Distribuição. Integra telemetria local (ESP32, MQTT) e meteorologia (Anel Climático GOES-19) com intertravamento e confirmação humana para atuadores.
`.trim(),
  },
  {
    id: "BUNKER-008-009-010-011",
    title: "BUNKER-008 CODEX_OFFLINE, BUNKER-009 Preservação (3-2-1+), BUNKER-010 Evolução e BUNKER-011",
    tags: "codex offline prometheus materializacao preservacao regra 3-2-1 sha256 recuperacao evolucao mutacoes executive overview",
    content: `
- BUNKER-008 (CODEX_OFFLINE): Lei da Materialização (Procedimento → Script → Sistema → Automação → Capacidade). PROMETHEUS é sua implementação evolutiva de execução de missões (ADR-003).
- BUNKER-009 (Preservation Protocol): Regra 3-2-1+ (mínimo 3 cópias dos ativos críticos, em pelo menos 2 mídias independentes, 1 cópia offline separada e 1 arquivo histórico permanente, com hashes SHA-256).
- BUNKER-010 (Evolution Law): Evolução por capacidades e mutações acumuladas, sem versões fechadas do todo.
- BUNKER-011 (Executive Overview): Visão estratégica de 10 anos (biblioteca offline massiva, IA local especializada, automação rural governada e continuidade geracional).
`.trim(),
  },
  {
    id: "BOOTSTRAP-MEDIEVAL-0-3",
    title: "Reconstrução Civilizacional & Idade Média — Camadas 0 a 3 (Sobrevivência, Agro Medieval, Rodas d'Água, Moinhos Eólicos e Arquitetura)",
    tags: "idade media reconstrucao civilizacao zero roda de agua undershot breastshot overshot moinho eolico post mill tower mill arquitetura casas enxaimel timber framing wattle and daub pau a pique alvenaria pedra cal rotacao trienal arado carruca",
    content: `
Base de Reconstrução Civilizacional (Nível 0 → Idade Média → Hoje) — Camadas 0 a 3 (manifests/KNOWLEDGE_LAYERS_FEED.json v2):
- Camada 0 (Existência | TIER 1–2): Potabilização sem eletricidade (filtros lentos de areia, carvão vegetal ativado, cerâmica porosa, destilação), conservação de alimentos sem geladeira (salga, defumação, fermentação lática, adegas subterrâneas), saneamento compostável e produção de sabão com cinzas (potassa) e gorduras.
- Camada 1 (Recursos Naturais | TIER 2): Sistema agrário medieval de rotação trienal (cereal de inverno, leguminosa de primavera fixadora de nitrogênio e pousio/pastagem), arado pesado de aiveca (carruca), grade de dentes, coleira peitoral rígida de tração animal, ferraduras, calagem e biochar.
- Camada 2 (Energia Mecânica | TIER 4):
  - Rodas d'Água: roda inferior de fluxo (undershot), roda de peito (breastshot) e roda de cubos superiores (overshot, ~70-85% de eficiência aproveitando o peso da água via calhas/açudes).
  - Moinhos Eólicos: moinho de poste giratório inteiro sobre cavalete (post mill) e moinho de torre fixa de alvenaria com cúpula orientável (tower mill), velas de treliça de madeira e freio de cinta.
  - Transmissão Mecânica: eixos horizontais/verticais, engrenagens de coroa e carreto (lantern pinion), cames (cams) e martelos pilões hidráulicos (trip hammers) para forja, serraria e moagem de grãos.
- Camada 3 (Infraestrutura & Arquitetura das Casas | TIER 3):
  - Enxaimel (timber framing): estrutura portante de madeira com encaixes de espiga, mecha e cavilhas de madeira sem pregos metálicos.
  - Pau-a-pique (wattle and daub) e taipa/adobe: trama de varas entrelaçadas rebocada com barro, palha e cal.
  - Alvenaria de pedra seca e pedra argamassada: calcinação de calcário (~900 °C) para cal aérea e argamassas pozolânicas; telhados de colmo (thatch), telha cerâmica e ardósia; lareiras com chaminé de tiragem, cisternas e arcos de compressão.
`.trim(),
  },
  {
    id: "BOOTSTRAP-MEDIEVAL-4-8",
    title: "Reconstrução Civilizacional & Idade Média — Camadas 4 a 8 (Ferramentas, Metalurgia Bloomery, Automação Mecânica e Feudalismo)",
    tags: "idade media ferramentas metalurgia bloomery forno lupa carvao vegetal forja aco tempera revenimento torno pedal carneiro hidraulico feudalismo feudo suserania vassalagem manso senhorial servil guildas corporacoes oficio",
    content: `
Base de Reconstrução Civilizacional (Nível 0 → Idade Média → Hoje) — Camadas 4 a 8 (manifests/KNOWLEDGE_LAYERS_FEED.json v2):
- Camada 4 (Fabricação de Ferramentas, Metalurgia & Computação | TIER 5):
  - Etapa 0 (Lítica & Madeira): lascamento de sílex/quartzo, cordoaria vegetal e torno mecânico a pedal (pole lathe).
  - Etapa 1 (Carvoaria & Cerâmica): pirólise lenta em medas de carvão vegetal e fornos refratários para atingir >1.100 °C.
  - Etapa 2 (Metalurgia Primária — Bloomery): redução direta de minério de ferro com carvão vegetal em forno de lupa (bloomery), gerando ferro esponjoso consolidado a quente na bigorna.
  - Etapa 3 (Forja & Aço): fole de câmara dupla contínua, cementação (adição de carbono ao ferro), têmpera em água/óleo e revenimento para produzir machados, serras, formões, brocas e limas.
  - Etapa 4 (Era Industrial & Moderna): alto-forno, torno mecânico de precisão, máquina a vapor, dínamo/alternador elétrico, eletrônica e estações NODE (AM5 / GGUF / llama.cpp).
- Camada 5 (Conhecimento | TIER 1–6): Tratados clássicos (De Re Metallica, De Diversis Artibus), papel de trapos de algodão/linho, tinta ferrogálica e prensa de tipos móveis preservados sob Regra 3-2-1+.
- Camada 6 (Inteligência | TIER 5): Instrumentos analógicos (régua de cálculo, astrolábio, bússola) e mapeamento no ISAak™ de rotas de contingência pré-industriais.
- Camada 7 (Automação Zero-Eletricidade | TIER 5): Carneiro hidráulico (hydraulic ram pump — bombeamento contínuo usando apenas golpe de aríete), válvulas de boia, reguladores centrífugos e relojoaria mecânica, evoluindo para ESP32/MQTT e PROMETHEUS Gate-004.
- Camada 8 (Sistemas Sociais & Feudalismo | TIER 6):
  - Estrutura do Feudalismo: sistema descentralizado agrário surgido após o colapso do Império Romano; baseado em laços de suserania e vassalagem, economia de subsistência e divisão territorial em manso senhorial, manso servil (tenências camponesas) e terras comunais (bosques, pastos e águas coletivas).
  - Guildas e Corporações de Ofício: organização urbana medieval (aprendiz → oficial → mestre) que preservava técnicas de ferreiros, carpinteiros, pedreiros e tecelões.
  - Contraste Constitucional BUNKER_CORE: aproveita a descentralização autossuficiente e o rigor técnico das guildas sem servidão, substituindo a coerção feudal por governança constitucional (BUNKER-003) e liberdade do operador humano (ADR-002).
`.trim(),
  },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildFtsMatchQuery(prompt: string): string {
  const tokens = normalizeText(prompt)
    .split(/[^a-z0-9_]+/)
    .filter((t) => t.length >= 3)
    .slice(0, 8);
  if (tokens.length === 0) return "";
  return tokens.map((t) => `"${t}"*`).join(" OR ");
}

function scoreInMemoryChunks(prompt: string): KnowledgeChunk[] {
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
  return scored.filter((item) => item.score > 0).map((item) => item.chunk);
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
  private async generateQueryEmbedding(prompt: string): Promise<number[] | null> {
    try {
      const embedModel = (this.env.EMBEDDING_MODEL || "@cf/baai/bge-small-en-v1.5") as BaseAiTextEmbeddingsModels;
      const res = await this.env.AI.run(embedModel, { text: [prompt] });
      const data = (res as { data?: number[][] })?.data;
      if (Array.isArray(data) && Array.isArray(data[0]) && data[0].length > 0) {
        return data[0];
      }
    } catch {
      // Fallback silencioso para FTS5 e base em memória
    }
    return null;
  }

  private async retrieveHybridContext(prompt: string): Promise<{ context: string; sources: string[] }> {
    const selected = new Map<string, KnowledgeChunk>();
    // Âncora constitucional permanente (BUNKER-000)
    selected.set("BUNKER-000", KNOWLEDGE_CHUNKS[0]);

    // 1. Busca Semântica no Vectorize + Hidratação no D1
    if (this.env.VECTOR_INDEX && this.env.DB) {
      try {
        const vector = await this.generateQueryEmbedding(prompt);
        if (vector) {
          const vecResults = await this.env.VECTOR_INDEX.query(vector, {
            topK: 4,
            returnMetadata: "all",
          });
          for (const match of vecResults.matches || []) {
            if (selected.size >= 6) break;
            if ((match.score ?? 0) < 0.45 || selected.has(match.id)) continue;

            const row = await this.env.DB.prepare(
              "SELECT id, title, tags, content FROM bunker_chunks WHERE id = ? LIMIT 1"
            )
              .bind(match.id)
              .first<KnowledgeChunk>();

            if (row && row.content) {
              selected.set(row.id, row);
            }
          }
        }
      } catch {
        // Continua para FTS5 e fallback local
      }
    }

    // 2. Busca Lexical FTS5 no D1
    if (this.env.DB && selected.size < 6) {
      try {
        const ftsQuery = buildFtsMatchQuery(prompt);
        if (ftsQuery) {
          const ftsRows = await this.env.DB.prepare(
            "SELECT id, title, tags, content FROM bunker_chunks_fts WHERE bunker_chunks_fts MATCH ? ORDER BY rank LIMIT 4"
          )
            .bind(ftsQuery)
            .all<KnowledgeChunk>();

          for (const row of ftsRows.results || []) {
            if (selected.size >= 6) break;
            if (row && row.id && !selected.has(row.id)) {
              selected.set(row.id, row);
            }
          }
        }
      } catch {
        // Continua para fallback em memória
      }
    }

    // 3. Base Canônica em Memória (garante resposta mesmo com D1/Vectorize vazios)
    if (selected.size < 5) {
      const memHits = scoreInMemoryChunks(prompt);
      for (const chunk of memHits) {
        if (selected.size >= 5) break;
        if (!selected.has(chunk.id)) {
          selected.set(chunk.id, chunk);
        }
      }
      for (const chunk of KNOWLEDGE_CHUNKS) {
        if (selected.size >= 4) break;
        if (!selected.has(chunk.id)) {
          selected.set(chunk.id, chunk);
        }
      }
    }

    const items = Array.from(selected.values());
    return {
      context: items.map((c) => `### ${c.title}\n${c.content}`).join("\n\n"),
      sources: items.map((c) => c.id),
    };
  }

  async onRequest(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return jsonUtf8({
        status: "ONLINE_L0",
        agent: "ISAak_Public_L0",
        knowledge_feed: "/manifests/KNOWLEDGE_LAYERS_FEED.json",
        storage: {
          d1: Boolean(this.env.DB),
          vectorize: Boolean(this.env.VECTOR_INDEX),
          r2: Boolean(this.env.BUNKER_ASSETS),
        },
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

    const { context: retrievedContext, sources } = await this.retrieveHybridContext(prompt);

    const systemPrompt = `
Você é o ISAak™ (Nível L0 — Somente Leitura Pública), núcleo cognitivo institucional do BUNKER_CORE™.
Regras obrigatórias:
1. Responda em português claro, técnico, didático e fiel exclusivamente às evidências recuperadas da BASE CANÔNICA abaixo.
2. Quando perguntado sobre tecnologias da Idade Média ou reconstrução civilizacional (do nível 0 até hoje), explique os princípios técnicos (ex.: rodas d'água undershot/breastshot/overshot, moinhos post mill/tower mill, enxaimel e wattle-and-daub, forno bloomery e forja de aço, rotação trienal, carneiro hidráulico, feudalismo e guildas) conectando-os às Camadas 0 a 8 e aos TIERs do BUNKER_CORE.
3. Deixe explícito quando um tópico faz parte do catálogo de curadoria para ingestão de manuais (ADR-010) versus documentação normativa já consolidada.
4. Nunca invente caminhos locais privados, IPs, credenciais ou estados operacionais não declarados na base.
5. Você opera em modo somente leitura pública, sem acesso a escrita ou dados privados do NODE.

=== EVIDÊNCIAS RECUPERADAS PARA ESTA CONSULTA ===
${retrievedContext}
`.trim();

    const chatModel = (this.env.CHAT_MODEL || "@cf/meta/llama-3.3-70b-instruct-fp8-fast") as BaseAiTextGenerationModels;
    const gatewayId = (this.env.AI_GATEWAY_ID || "").trim();
    const aiPayload = {
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      max_tokens: 950,
      temperature: 0.15,
    };

    let result: unknown;
    if (gatewayId) {
      try {
        result = await this.env.AI.run(chatModel, aiPayload, {
          gateway: { id: gatewayId, skipCache: false },
        });
      } catch {
        result = await this.env.AI.run(chatModel, aiPayload);
      }
    } else {
      result = await this.env.AI.run(chatModel, aiPayload);
    }

    return jsonUtf8({
      agent: "ISAak™ L0",
      mode: "ONLINE_OPTIONAL_READ_ONLY",
      sources,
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

    if (url.pathname.startsWith("/r2/")) {
      if (!env.BUNKER_ASSETS) {
        return jsonUtf8({ error: "Bucket R2 não configurado." }, 503);
      }
      if (request.method !== "GET" && request.method !== "HEAD") {
        return jsonUtf8({ error: "Modo L0 permite apenas leitura (GET/HEAD)." }, 405);
      }
      const key = decodeURIComponent(url.pathname.slice(4)).replace(/^\/+/, "");
      if (!key || key.includes("..")) {
        return jsonUtf8({ error: "Caminho de ativo inválido." }, 400);
      }
      const object = await env.BUNKER_ASSETS.get(key);
      if (!object) {
        return jsonUtf8({ error: "Ativo não encontrado no R2.", key }, 404);
      }
      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set("etag", object.httpEtag);
      headers.set("Cache-Control", "public, max-age=3600");
      return new Response(request.method === "HEAD" ? null : object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  },
};
