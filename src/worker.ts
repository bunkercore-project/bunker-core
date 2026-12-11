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
  domain?: string;
  layer?: number;
  tier?: number;
  title: string;
  tags: string;
  content: string;
  sha256?: string | null;
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "BUNKER-000",
    domain: "CORE",
    layer: 0,
    tier: 1,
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
    domain: "CORE",
    layer: 0,
    tier: 2,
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
    domain: "CORE",
    layer: 5,
    tier: 3,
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
    domain: "CORE",
    layer: 2,
    tier: 3,
    title: "BUNKER-006 Energy Framework & BUNKER-007 Agro Framework",
    tags: "energia prioridade energetica solar hidraulica eolica lifepo4 mppt inversor cargas agro fazenda agua solo sementes irrigacao esp32 mqtt aca goes19",
    content: `
- BUNKER-006 (Energy Framework): Lei da Prioridade Energética (energia precede computação e automação). Fontes: Solar, Hidráulica, Eólica, Biocombustíveis, Fósseis (contingência). Cadeia moderna: Painéis Solares → MPPT → Baterias LiFePO4 → Barramento → Inversor → Cargas Classes A, B e C.
- BUNKER-007 (Agro Framework): Hierarquia agroprodutiva: Água → Solo → Sementes → Produção → Armazenamento → Distribuição. Integra telemetria local (ESP32, MQTT) e meteorologia (Anel Climático GOES-19) com intertravamento e confirmação humana para atuadores.
`.trim(),
  },
  {
    id: "BUNKER-008-009-010-011",
    domain: "CORE",
    layer: 7,
    tier: 3,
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
    domain: "BOOTSTRAP",
    layer: 2,
    tier: 3,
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
    domain: "BOOTSTRAP",
    layer: 4,
    tier: 5,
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
  - Estrutura do Feudalismo: sistema descentralizado agrário surgido após o colso do Império Romano; baseado em laços de suserania e vassalagem, economia de subsistência e divisão territorial em manso senhorial, manso servil (tenências camponesas) e terras comunais (bosques, pastos e águas coletivas).
  - Guildas e Corporações de Ofício: organização urbana medieval (aprendiz → oficial → mestre) que preservava técnicas de ferreiros, carpinteiros, pedreiros e tecelões.
  - Contraste Constitucional BUNKER_CORE: aproveita a descentralização autossuficiente e o rigor técnico das guildas sem servidão, substituindo a coerção feudal por governança constitucional (BUNKER-003) e liberdade do operador humano (ADR-002).
`.trim(),
  },
];

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Mcp-Session-Id",
};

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

function jsonUtf8(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders,
    },
  });
}

async function generateQueryEmbedding(env: Env, prompt: string): Promise<number[] | null> {
  try {
    const embedModel = (env.EMBEDDING_MODEL || "@cf/baai/bge-small-en-v1.5") as BaseAiTextEmbeddingsModels;
    const res = await env.AI.run(embedModel, { text: [prompt] });
    const data = (res as { data?: number[][] })?.data;
    if (Array.isArray(data) && Array.isArray(data[0]) && data[0].length > 0) {
      return data[0];
    }
  } catch {
    // Fallback silencioso para FTS5 e base em memória
  }
  return null;
}

async function hybridSearchChunks(
  env: Env,
  prompt: string,
  maxItems = 6,
  alwaysIncludeConstitution = true
): Promise<KnowledgeChunk[]> {
  const limit = Math.max(1, Math.min(10, maxItems));
  const selected = new Map<string, KnowledgeChunk>();

  if (alwaysIncludeConstitution) {
    selected.set("BUNKER-000", KNOWLEDGE_CHUNKS[0]);
  }

  // 1. Busca Semântica no Vectorize + Hidratação no D1
  if (env.VECTOR_INDEX && env.DB) {
    try {
      const vector = await generateQueryEmbedding(env, prompt);
      if (vector) {
        const vecResults = await env.VECTOR_INDEX.query(vector, {
          topK: Math.min(6, limit + 1),
          returnMetadata: "all",
        });
        for (const match of vecResults.matches || []) {
          if (selected.size >= limit) break;
          if ((match.score ?? 0) < 0.45 || selected.has(match.id)) continue;

          const row = await env.DB.prepare(
            "SELECT id, domain, layer, tier, title, tags, content, sha256 FROM bunker_chunks WHERE id = ? LIMIT 1"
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
  if (env.DB && selected.size < limit) {
    try {
      const ftsQuery = buildFtsMatchQuery(prompt);
      if (ftsQuery) {
        const ftsRows = await env.DB.prepare(
          "SELECT c.id, c.domain, c.layer, c.tier, c.title, c.tags, c.content, c.sha256 " +
          "FROM bunker_chunks_fts f JOIN bunker_chunks c ON c.id = f.id " +
          "WHERE bunker_chunks_fts MATCH ? ORDER BY f.rank LIMIT ?"
        )
          .bind(ftsQuery, limit)
          .all<KnowledgeChunk>();

        for (const row of ftsRows.results || []) {
          if (selected.size >= limit) break;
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
  if (selected.size < Math.min(limit, 5)) {
    const memHits = scoreInMemoryChunks(prompt);
    for (const chunk of memHits) {
      if (selected.size >= limit) break;
      if (!selected.has(chunk.id)) {
        selected.set(chunk.id, chunk);
      }
    }
    if (alwaysIncludeConstitution) {
      for (const chunk of KNOWLEDGE_CHUNKS) {
        if (selected.size >= Math.min(limit, 4)) break;
        if (!selected.has(chunk.id)) {
          selected.set(chunk.id, chunk);
        }
      }
    }
  }

  return Array.from(selected.values());
}

const MCP_TOOLS = [
  {
    name: "bunker_search_hybrid",
    description:
      "Busca híbrida somente leitura (Vectorize semântico + D1 FTS5 lexical + base canônica BUNKER-000..011 e Camadas 0–8) no catálogo público do BUNKER_CORE.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Pergunta técnica, termo agronômico/energético, camada ou identificador BUNKER-XXX.",
        },
        limit: {
          type: "integer",
          description: "Número máximo de blocos retornados (1 a 10, padrão 5).",
          minimum: 1,
          maximum: 10,
          default: 5,
        },
      },
      required: ["query"],
    },
  },
  {
    name: "bunker_get_document",
    description:
      "Recupera o conteúdo completo e metadados (domain, layer, tier, sha256) de um documento ou chunk específico pelo ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "Identificador exato do documento ou chunk (ex.: BUNKER-000, BUNKER-002_ARQUITETURA_PERMANENTE#p0).",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "bunker_list_catalog",
    description:
      "Lista os documentos disponíveis no catálogo D1 do BUNKER_CORE com filtro opcional por domínio.",
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          description: "Filtro opcional de domínio (ex.: CORE, MANIFEST, BOOTSTRAP).",
        },
        limit: {
          type: "integer",
          description: "Limite de itens listados (1 a 100, padrão 50).",
          minimum: 1,
          maximum: 100,
          default: 50,
        },
      },
    },
  },
  {
    name: "bunker_list_r2_assets",
    description:
      "Lista manifestos e pacotes offline disponíveis no bucket R2 bunker-airgap-assets com URL pública /r2/<key>.",
    inputSchema: {
      type: "object",
      properties: {
        prefix: {
          type: "string",
          description: "Prefixo opcional de pasta no bucket R2 (ex.: manifests/).",
        },
        limit: {
          type: "integer",
          description: "Limite de objetos retornados (1 a 100, padrão 50).",
          minimum: 1,
          maximum: 100,
          default: 50,
        },
      },
    },
  },
];

async function executeMcpTool(
  env: Env,
  toolName: string,
  args: Record<string, unknown>
): Promise<{ payload: unknown; isError?: boolean }> {
  if (toolName === "bunker_search_hybrid") {
    const query = String(args.query || "").trim();
    if (!query || query.length > 1500) {
      return {
        isError: true,
        payload: { error: "Parâmetro 'query' obrigatório (1 a 1500 caracteres)." },
      };
    }
    const limit = typeof args.limit === "number" ? args.limit : 5;
    const chunks = await hybridSearchChunks(env, query, limit, false);
    return {
      payload: {
        mode: "READ_ONLY_L0",
        query,
        count: chunks.length,
        results: chunks.map((c) => ({
          id: c.id,
          domain: c.domain || "CORE",
          layer: c.layer ?? 0,
          tier: c.tier ?? 3,
          title: c.title,
          tags: c.tags,
          sha256: c.sha256 || null,
          content: c.content,
        })),
      },
    };
  }

  if (toolName === "bunker_get_document") {
    const docId = String(args.id || "").trim();
    if (!docId || docId.length > 200) {
      return { isError: true, payload: { error: "Parâmetro 'id' inválido." } };
    }

    if (env.DB) {
      const row = await env.DB.prepare(
        "SELECT id, domain, layer, tier, title, tags, content, sha256 FROM bunker_chunks WHERE id = ? LIMIT 1"
      )
        .bind(docId)
        .first<KnowledgeChunk>();
      if (row) {
        return { payload: { mode: "READ_ONLY_L0", source: "D1", document: row } };
      }
    }

    const mem = KNOWLEDGE_CHUNKS.find((c) => c.id === docId);
    if (mem) {
      return { payload: { mode: "READ_ONLY_L0", source: "MEMORY", document: mem } };
    }

    return { isError: true, payload: { error: "Documento não encontrado.", id: docId } };
  }

  if (toolName === "bunker_list_catalog") {
    const domain = args.domain ? String(args.domain).trim().toUpperCase() : "";
    const limit = Math.max(1, Math.min(100, typeof args.limit === "number" ? args.limit : 50));

    if (env.DB) {
      const stmt = domain
        ? env.DB.prepare(
            "SELECT id, domain, layer, tier, title, sha256 FROM bunker_chunks WHERE UPPER(domain) = ? ORDER BY id LIMIT ?"
          ).bind(domain, limit)
        : env.DB.prepare(
            "SELECT id, domain, layer, tier, title, sha256 FROM bunker_chunks ORDER BY id LIMIT ?"
          ).bind(limit);
      const rows = await stmt.all<Omit<KnowledgeChunk, "content" | "tags">>();
      return {
        payload: {
          mode: "READ_ONLY_L0",
          source: "D1",
          count: (rows.results || []).length,
          items: rows.results || [],
        },
      };
    }

    const fallback = KNOWLEDGE_CHUNKS.filter((c) => !domain || (c.domain || "CORE") === domain).slice(0, limit);
    return {
      payload: {
        mode: "READ_ONLY_L0",
        source: "MEMORY",
        count: fallback.length,
        items: fallback.map(({ id, domain: d, layer, tier, title }) => ({ id, domain: d, layer, tier, title })),
      },
    };
  }

  if (toolName === "bunker_list_r2_assets") {
    if (!env.BUNKER_ASSETS) {
      return { isError: true, payload: { error: "Bucket R2 não configurado." } };
    }
    const prefix = args.prefix ? String(args.prefix).trim().replace(/^\/+/, "") : undefined;
    const limit = Math.max(1, Math.min(100, typeof args.limit === "number" ? args.limit : 50));
    const listed = await env.BUNKER_ASSETS.list({ prefix, limit });
    return {
      payload: {
        mode: "READ_ONLY_L0",
        bucket: "bunker-airgap-assets",
        truncated: listed.truncated,
        objects: listed.objects.map((obj) => ({
          key: obj.key,
          size: obj.size,
          etag: obj.httpEtag,
          uploaded: obj.uploaded.toISOString(),
          url: `/r2/${encodeURI(obj.key)}`,
        })),
      },
    };
  }

  return { isError: true, payload: { error: `Ferramenta MCP desconhecida: ${toolName}` } };
}

async function handleMcpRequest(request: Request, env: Env): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === "GET") {
    return jsonUtf8(
      {
        protocol: "MCP",
        transport: "streamable-http",
        server: { name: "bunker-core-mcp-l0", version: "1.0.0" },
        mode: "ONLINE_OPTIONAL_READ_ONLY",
        tools: MCP_TOOLS.map((t) => t.name),
      },
      200,
      CORS_HEADERS
    );
  }

  if (request.method !== "POST") {
    return jsonUtf8({ error: "Método não suportado em /mcp. Use POST (JSON-RPC 2.0) ou GET." }, 405, CORS_HEADERS);
  }

  const rpc = (await request.json().catch(() => null)) as JsonRpcRequest | null;
  if (!rpc || rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string") {
    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: rpc?.id ?? null,
        error: { code: -32600, message: "Requisição JSON-RPC 2.0 inválida." },
      },
      400,
      CORS_HEADERS
    );
  }

  const reqId = rpc.id ?? null;

  // Notificações sem ID (ex.: notifications/initialized)
  if (reqId === null && rpc.method.startsWith("notifications/")) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (rpc.method === "initialize") {
    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: reqId,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: {
            name: "bunker-core-mcp-l0",
            version: "1.0.0",
          },
        },
      },
      200,
      CORS_HEADERS
    );
  }

  if (rpc.method === "ping") {
    return jsonUtf8({ jsonrpc: "2.0", id: reqId, result: {} }, 200, CORS_HEADERS);
  }

  if (rpc.method === "tools/list") {
    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: reqId,
        result: { tools: MCP_TOOLS },
      },
      200,
      CORS_HEADERS
    );
  }

  if (rpc.method === "tools/call") {
    const params = (rpc.params || {}) as { name?: string; arguments?: Record<string, unknown> };
    const toolName = String(params.name || "");
    const args = (params.arguments || {}) as Record<string, unknown>;

    const { payload, isError } = await executeMcpTool(env, toolName, args);
    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: reqId,
        result: {
          content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
          isError: Boolean(isError),
        },
      },
      200,
      CORS_HEADERS
    );
  }

  if (rpc.method === "resources/list") {
    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: reqId,
        result: {
          resources: [
            {
              uri: "bunker://constitution/BUNKER-000",
              name: "BUNKER-000 — Constituição do BUNKER_CORE™",
              mimeType: "text/plain",
            },
            {
              uri: "bunker://manifest/KNOWLEDGE_LAYERS_FEED",
              name: "Manifesto das Camadas de Conhecimento (0 a 8)",
              mimeType: "application/json",
            },
          ],
        },
      },
      200,
      CORS_HEADERS
    );
  }

  if (rpc.method === "resources/read") {
    const params = (rpc.params || {}) as { uri?: string };
    const uri = String(params.uri || "");

    if (uri === "bunker://constitution/BUNKER-000") {
      return jsonUtf8(
        {
          jsonrpc: "2.0",
          id: reqId,
          result: {
            contents: [
              {
                uri,
                mimeType: "text/plain",
                text: `${KNOWLEDGE_CHUNKS[0].title}\n\n${KNOWLEDGE_CHUNKS[0].content}`,
              },
            ],
          },
        },
        200,
        CORS_HEADERS
      );
    }

    if (uri === "bunker://manifest/KNOWLEDGE_LAYERS_FEED" && env.BUNKER_ASSETS) {
      const obj = await env.BUNKER_ASSETS.get("manifests/KNOWLEDGE_LAYERS_FEED.json");
      if (obj) {
        return jsonUtf8(
          {
            jsonrpc: "2.0",
            id: reqId,
            result: {
              contents: [
                {
                  uri,
                  mimeType: "application/json",
                  text: await obj.text(),
                },
              ],
            },
          },
          200,
          CORS_HEADERS
        );
      }
    }

    return jsonUtf8(
      {
        jsonrpc: "2.0",
        id: reqId,
        error: { code: -32602, message: `Recurso MCP não encontrado: ${uri}` },
      },
      404,
      CORS_HEADERS
    );
  }

  return jsonUtf8(
    {
      jsonrpc: "2.0",
      id: reqId,
      error: { code: -32601, message: `Método MCP não suportado: ${rpc.method}` },
    },
    404,
    CORS_HEADERS
  );
}

export class IsaakPublicAgent extends Agent<Env> {
  async onRequest(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return jsonUtf8({
        status: "ONLINE_L0",
        agent: "ISAak_Public_L0",
        knowledge_feed: "/manifests/KNOWLEDGE_LAYERS_FEED.json",
        mcp_endpoint: "/mcp",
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

    const items = await hybridSearchChunks(this.env, prompt, 6, true);
    const retrievedContext = items.map((c) => `### ${c.title}\n${c.content}`).join("\n\n");
    const sources = items.map((c) => c.id);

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

    if (url.pathname === "/mcp") {
      return handleMcpRequest(request, env);
    }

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
