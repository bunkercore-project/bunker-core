#!/usr/bin/env python3
"""
BUNKER_CORE™ — Materializador de Manuais Técnicos (Camadas 0–8) & Manifesto SHA-256
Conformidade: BUNKER-005 (Knowledge System) | BUNKER-009 (Preservation) | ADR-009 | ADR-012
"""

from datetime import datetime, timezone
import hashlib
import json
import pathlib

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
MANUALS_DIR = REPO_ROOT / "docs" / "manuals"
MANIFESTS_DIR = REPO_ROOT / "manifests"

MANUALS = [
    {
        "filename": "MAN-L0-BOOT-01_SOBREVIVENCIA_AGUA_SANEAMENTO.md",
        "title": "Guia Técnico de Potabilização, Saneamento e Conservação Pré-Industrial (Nível 0)",
        "layer_id": 0,
        "domain_code": "100 Survival",
        "tech_era": "Level-0 / Pre-Industrial",
        "taxonomy_category": "Survival",
        "criticality_tier": "TIER 1 — Vida / TIER 2 — Sobrevivência",
        "preservation_class": "Classe A — Crítica",
        "responsible_agent": "OPERATIONS_AGENT",
        "content": """# MAN-L0-BOOT-01 — Potabilização, Saneamento e Conservação Pré-Industrial
**Camada:** 0 (Existência) | **Domínio:** 100 Survival | **Criticidade:** TIER 1–2 | **Agente:** OPERATIONS_AGENT

## 1. Potabilização de Água sem Rede Elétrica
- **Decantação e Pré-Filtração:** Repouso de 12–24 h para sedimentação de sólidos suspensos, seguido de filtração em tecido de trama fechada.
- **Filtro Lento de Areia e Carvão (Bio-Sand):** Camadas ascendentes de brita limpa (base), areia grossa, carvão vegetal triturado e lavado (adsorção química) e camada superior de areia fina onde se forma a película biológica (*schmutzdecke*).
- **Desinfecção Térmica e Solar (SODIS):** Fervura vigorosa por pelo menos 1 a 3 minutos (inativação de patógenos) ou exposição solar em recipientes transparentes limpos por ~6 horas sob sol pleno.

## 2. Conservação de Alimentos sem Refrigeração
- **Salga e Salmoura:** Desidratação osmótica de carnes e vegetais com sal marinho/gema puro, inibindo a proliferação bacteriana.
- **Defumação a Frio e a Quente:** Exposição controlada ao fumo de madeiras duras não resinosas para deposição de compostos fenólicos antimicrobianos e redução de humidade.
- **Fermentação Lática:** Conservação de hortaliças em salmoura anaeróbia (2% a 3% de sal), acidificando o meio (pH < 4,2).
- **Adegas Subterrâneas (Root Cellars):** Aproveitamento da inércia térmica do solo abaixo de 1,5 m de profundidade com ventilação cruzada noturna.

## 3. Saneamento Isolado e Saponificação Básica
- **Fossa Seca Compostável:** Separação de líquidos e cobertura de dejetos com serradura, cinzas ou palha seca (carbono) para compostagem termofílica afastada de lençóis freáticos (>30 m de poços).
- **Produção de Sabão (Saponificação):** Lixiviação de cinzas de madeira dura com água da chuva para obter hidróxido de potássio (potassa), reagido a quente com gorduras animais ou óleos vegetais.
""",
    },
    {
        "filename": "MAN-L1-BOOT-01_AGRONOMIA_MEDIEVAL_ROTACAO_SOLO.md",
        "title": "Tratado de Rotação Trienal, Tração Animal, Biochar e Sementes Crioulas",
        "layer_id": 1,
        "domain_code": "200 Production",
        "tech_era": "Middle-Ages / Regenerative",
        "taxonomy_category": "Agriculture",
        "criticality_tier": "TIER 2 — Sobrevivência",
        "preservation_class": "Classe A — Crítica",
        "responsible_agent": "AGRO_AGENT",
        "content": """# MAN-L1-BOOT-01 — Rotação Trienal, Tração Animal e Fertilidade Regenerativa
**Camada:** 1 (Recursos Naturais) | **Domínio:** 200 Production | **Criticidade:** TIER 2 | **Agente:** AGRO_AGENT

## 1. Sistema Agrário Medieval de Rotação Trienal
- **Divisão em 3 Glebas Rotativas:**
  1. *Gleba 1 (Outono/Inverno):* Cereais de ciclo longo (trigo, centeio ou cevada de inverno).
  2. *Gleba 2 (Primavera/Verão):* Leguminosas fixadoras de azoto atmosférico (feijão, ervilha, fava, lentilha) e aveia.
  3. *Gleba 3 (Pousio / Adubação Verde):* Descanso do solo com cobertura vegetal e pastoreio controlado para deposição direta de estrume.
- **Benefício Agronómico:** Reduz a exaustão de azoto, interrompe ciclos de pragas e distribui o risco climático ao longo do ano.

## 2. Mecanização Agrária Pré-Industrial
- **Arado Pesado de Aiveca (*Carruca*):** Relha de ferro assimétrica combinada com aiveca curva para cortar e inverter leivas pesadas e argilosas, aumentando a arejamento e a drenagem.
- **Coleira Peitoral Rígida e Ferraduras:** Transferência da força de tração dos equinos para os ombros (sem comprimir a traqueia), multiplicando a capacidade de trabalho diário em solos compactados.

## 3. Correção de Solo e Soberania de Sementes
- **Calagem e Cinzas:** Utilização de calcário moído ou cal hidratada para elevar o pH de solos ácidos e disponibilizar fósforo; cinzas de madeira como fonte de potássio e cálcio.
- **Biochar (Terra Preta):** Pirólise de biomassa lenhosa inoculada com composto orgânico para retenção prolongada de água e nutrientes (CTC).
- **Sementes Crioulas:** Seleção massal das plantas mais vigorosas no campo, secagem abaixo de 12% de humidade e armazenamento hermético com cinza fina ou terra de diatomáceas.
""",
    },
    {
        "filename": "MAN-L2-BOOT-01_RODAS_AGUA_MOINHOS_EOLICOS.md",
        "title": "Manual de Engenharia Hidráulica e Eólica: Rodas d'Água, Moinhos e Transmissões",
        "layer_id": 2,
        "domain_code": "300 Energy",
        "tech_era": "Middle-Ages -> Electromechanical",
        "taxonomy_category": "Energy",
        "criticality_tier": "TIER 4 — Energia",
        "preservation_class": "Classe A — Crítica",
        "responsible_agent": "ENERGY_AGENT",
        "content": """# MAN-L2-BOOT-01 — Rodas d'Água, Moinhos Eólicos e Transmissão Mecânica
**Camada:** 2 (Energia) | **Domínio:** 300 Energy | **Criticidade:** TIER 4 | **Agente:** ENERGY_AGENT

## 1. Rodas d'Água (*Waterwheels*)
- **Roda Inferior (*Undershot*):** Instalada diretamente sobre o fluxo de correnteza rápida; construtivamente simples, com rendimento típico de ~20% a 30%.
- **Roda de Peito (*Breastshot*):** A água incide aproximadamente à altura do eixo horizontal, combinando impulso cinético e peso gravitacional (~50% a 65% de rendimento).
- **Roda Superior de Cubos (*Overshot*):** Um açude e uma calha (*millrace*) conduzem a água até ao topo da roda, preenchendo cubos inclinados. Aproveita a energia potencial gravitacional com ~70% a 85% de rendimento mesmo em caudais moderados.

## 2. Moinhos Eólicos (*Windmills*)
- **Moinho de Poste (*Post Mill*):** Toda a estrutura de madeira apoia-se e roda sobre um poste central maciço de carvalho (*trestle*), permitindo alinhar o rotor ao vento por meio de uma viga de cauda.
- **Moinho de Torre (*Tower Mill*):** Torre fixa de alvenaria de pedra ou tijolo na qual apenas a cúpula superior (*cap*) roda sobre trilho de roletes, suportando velas maiores e operação mais estável.
- **Controlo de Velocidade:** Velas de lona ajustáveis sobre grade de madeira e travão mecânico de cinta atuando na roda dentada principal (*brake wheel*).

## 3. Transmissão Mecânica e Conversão Eletromecânica
- **Engrenagens de Coroa e Carreto (*Lantern Pinion*):** Conversão de rotação entre eixos horizontais e verticais com dentes de madeira dura substituíveis.
- **Cames (*Cams*) e Martelos Pilões (*Trip Hammers*):** Ressaltos no eixo principal erguem e soltam martelos pesados para forja de ferro, britagem de minério, serração e acionamento de foles.
- **Geração Elétrica de Transição:** Multiplicação de rotação por polias/correias para acionar alternadores trifásicos de ímanes permanentes ou dínamos acoplados a bancos **LiFePO4**.
""",
    },
    {
        "filename": "MAN-L3-BOOT-01_ARQUITETURA_MEDIEVAL_ENXAIMEL_PEDRA_CAL.md",
        "title": "Guia de Arquitetura Vernacular, Enxaimel, Alvenaria de Pedra e Fornos de Cal",
        "layer_id": 3,
        "domain_code": "400 Infrastructure",
        "tech_era": "Middle-Ages / Vernacular",
        "taxonomy_category": "Infrastructure",
        "criticality_tier": "TIER 3 — Infraestrutura",
        "preservation_class": "Classe B — Estratégica",
        "responsible_agent": "NETWORK_AGENT / OPERATIONS_AGENT",
        "content": """# MAN-L3-BOOT-01 — Arquitetura Medieval e Construção Vernacular
**Camada:** 3 (Infraestrutura) | **Domínio:** 400 Infrastructure | **Criticidade:** TIER 3 | **Agente:** OPERATIONS_AGENT

## 1. Estrutura em Enxaimel (*Timber Framing*)
- **Princípio Estrutural:** Esqueleto autoportante de vigas e pilares de madeira falquejada ou serrada, apoiado sobre embasamento elevado de pedra para evitar apodrecimento por humidade ascendente.
- **Uniões sem Pregos Metálicos:** Encaixes de espiga e mecha (*mortise and tenon*) travados por cavilhas de madeira dura (*pegs*) e contraventados por mãos-francesas diagonais.

## 2. Fechamentos: Pau-a-Pique (*Wattle and Daub*), Taipa e Adobe
- **Wattle and Daub:** Trama de varas flexíveis entrelaçadas nos vãos do enxaimel, revestida em ambas as faces com argamassa de barro argiloso, palha picada (fibra de tração) e cal/estrume.
- **Adobe e Taipa de Pilão:** Blocos de terra crua secos à sombra ou compactação de terra húmida em cofragens deslizantes, proporcionando elevada inércia térmica.

## 3. Alvenaria de Pedra, Cal Aérea e Coberturas
- **Ciclo da Cal Aérea:** Calcinação de pedra calcária ($CaCO_3$) a ~900 °C em forno de cal para obter cal viva ($CaO$), seguida de extinção controlada com água para cal hidratada ($Ca(OH)_2$), que endurece lentamente absorvendo $CO_2$ do ar.
- **Arcos e Abóbadas:** Distribuição de cargas em compressão pura usando pedras em cunha (*aduelas*) e pedra-chave central.
- **Coberturas e Captação Hídrica:** Telhados de colmo (*thatch*) com inclinação superior a 45°, ardósia ou telha cerâmica; caleiras conduzindo água pluvial para cisternas subterrâneas rebocadas com cal e pó cerâmico (pozolana).
""",
    },
    {
        "filename": "MAN-L4-BOOT-01_METALURGIA_BLOOMERY_FORJA_FERRAMENTAS.md",
        "title": "Manual de Reconstrução Industrial: Carvoaria, Forno Bloomery, Forja de Aço e Ferramentas",
        "layer_id": 4,
        "domain_code": "600 Computing / 500 Manufacturing",
        "tech_era": "Level-0 -> Middle-Ages -> Industrial",
        "taxonomy_category": "Manufacturing",
        "criticality_tier": "TIER 5 — Engenharia",
        "preservation_class": "Classe A — Crítica",
        "responsible_agent": "CODEX_AGENT",
        "content": """# MAN-L4-BOOT-01 — Escada de Fabricação de Ferramentas e Metalurgia do Zero
**Camada:** 4 (Computação & Ferramentas) | **Domínio:** 500 Manufacturing / 600 Computing | **Criticidade:** TIER 5

## 1. Etapa 0 — Ferramentas Líticas, Madeira e Torno a Pedal
- Lascamento por percussão e pressão de sílex, quartzo ou obsidiana para lâminas iniciais de corte e raspagem.
- Cordoaria de fibras vegetais (sisal, embira, cânhamo) e torno mecânico a pedal (*pole lathe*) acionado por vara elástica para maquinar cabos, eixos e polias de madeira.

## 2. Etapa 1 — Carvoaria e Cerâmica Refratária
- **Carvão Vegetal:** Empilhamento denso de lenha coberto por terra e turfa (meda de carvoeiro) com respiros controlados para pirólise pobre em oxigénio, elevando o poder calorífico para atingir >1.100 °C em forjas.
- **Refratários:** Mistura de argila plástica com chamote (cerâmica moída) e areia quartzosa para resistir a choques térmicos.

## 3. Etapa 2 — Metalurgia Primária: Forno de Lupa (*Bloomery*)
- **Redução Direta:** Forno cilíndrico de barro refratário alimentado com camadas alternadas de carvão vegetal e minério de ferro (hematite/magnetite) previamente ustulado e britado, soprado por fole de câmara dupla.
- **Consolidação da Lupa (*Bloom*):** Abaixo do ponto de fusão completo (~1.200 °C), o óxido reduz-se a ferro metálico esponjoso misturado com escória líquida (faialite), que é retirada e martelada a quente na bigorna para expulsar impurezas e soldar o ferro doce.

## 4. Etapa 3 — Forja de Ferreiro, Têmpera e Revenimento
- **Cementação:** Aquecimento prolongado de barras de ferro em caixa selada rica em carbono (carvão moído) para difundir carbono na superfície e obter aço temperável.
- **Tratamento Térmico:** Aquecimento até à temperatura austenítica (vermelho-cereja, perda de magnetismo), arrefecimento rápido em água ou óleo (**têmpera**, dureza elevada) e reaquecimento controlado entre 200 °C e 300 °C (**revenimento**, tenacidade sem fragilidade) para fabricar machados, serras, formões, brocas, limas e tornos mecânicos.
""",
    },
    {
        "filename": "MAN-L7-BOOT-01_AUTOMACAO_MECANICA_CARNEIRO_HIDRAULICO.md",
        "title": "Manual de Automação Mecânica Zero-Eletricidade: Carneiro Hidráulico e Reguladores",
        "layer_id": 7,
        "domain_code": "900 Automation",
        "tech_era": "Pre-Industrial -> Modern IoT",
        "taxonomy_category": "Automation",
        "criticality_tier": "TIER 5 — Engenharia",
        "preservation_class": "Classe B — Estratégica",
        "responsible_agent": "AUTOMATION_AGENT",
        "content": """# MAN-L7-BOOT-01 — Automação Mecânica sem Eletricidade
**Camada:** 7 (Automação) | **Domínio:** 900 Automation | **Criticidade:** TIER 5 | **Agente:** AUTOMATION_AGENT

## 1. Carneiro Hidráulico (*Hydraulic Ram Pump*)
- **Princípio Físico:** Utiliza a energia cinética de uma queda de água de pequeno desnível (1 a 3 m) para bombear continuamente uma fração da água (~10% a 20% do caudal) a alturas de 10 a 50 m sem eletricidade nem combustível.
- **Ciclo de Operação:** A água acelera pelo tubo de adução até fechar bruscamente a válvula de descarga; o golpe de aríete resultante abre a válvula de retenção e comprime o ar na câmara de pressão, impulsionando a água pelo tubo de recalque.

## 2. Reguladores Autónomos Pré-Eletrónicos
- **Válvulas de Boia:** Controlo mecânico proporcional de nível em cisternas, bebedouros e caleiras de irrigação.
- **Regulador Centrífugo de Bolas (Watt):** Massas articuladas em eixo giratório que se afastam pela força centrífuga ao aumentar a rotação, fechando mecanicamente a admissão de água, vapor ou ar.
- **Comportas de Contrapeso:** Abertura ou fecho automático de canais de drenagem conforme o nível hidráulico acumulado.
""",
    },
    {
        "filename": "MAN-L8-BOOT-01_FEUDALISMO_GUILDAS_GOVERNANCA_AUTONOMA.md",
        "title": "Análise Histórica de Sistemas Descentralizados: Feudalismo, Guildas e Governança Autónoma",
        "layer_id": 8,
        "domain_code": "1200 Governance",
        "tech_era": "Middle-Ages -> Constitutional Governance",
        "taxonomy_category": "History",
        "criticality_tier": "TIER 6 — Expansão",
        "preservation_class": "Classe B — Estratégica",
        "responsible_agent": "OPERATIONS_AGENT",
        "content": """# MAN-L8-BOOT-01 — Feudalismo, Guildas e Governança Constitucional
**Camada:** 8 (Expansão & Governança) | **Domínio:** 1200 Governance | **Criticidade:** TIER 6 | **Agente:** OPERATIONS_AGENT

## 1. Estrutura Histórica do Feudalismo
- **Contexto:** Organização política, económica e social descentralizada consolidada na Europa medieval após a fragmentação do poder central imperial e a retração das rotas comerciais de longa distância.
- **Relações de Suserania e Vassalagem:** Contratos pessoais entre nobres baseados na concessão de um benefício territorial ou produtivo (feudo) em troca de fidelidade e auxílio militar/administrativo.
- **Divisão Territorial do Feudo:**
  - *Manso Senhorial:* Terras de exploração direta do senhor feudal.
  - *Manso Servil:* Parcelas cedidas aos camponeses para subsistência familiar mediante obrigações de trabalho (*corveia*), entrega de parte da colheita (*talha*) e taxas pelo uso de infraestruturas (*banalidades*, como moinhos e fornos).
  - *Terras Comunais:* Pastagens, bosques e cursos de água utilizados coletivamente pela comunidade local.

## 2. Corporações de Ofício (Guildas Medievais)
- **Organização Técnica:** Associações urbanas de artesãos (ferreiros, carpinteiros, pedreiros, tecelões, fundidores) que regulavam qualidade de materiais, ferramentas e preços.
- **Formação Progressiva:** Hierarquia prática de **Aprendiz → Oficial → Mestre**, assegurando que conhecimentos complexos fossem transmitidos mesmo sem ensino formal massivo.

## 3. Síntese Institucional no BUNKER_CORE™
- **O que se preserva:** A capacidade de autossuficiência territorial descentralizada, a resiliência local perante ruturas externas e o rigor técnico de transmissão de ofícios das guildas.
- **O que se rejeita:** Qualquer forma de servidão, monopólio coercivo ou dependência feudal — substituindo-os por propriedade autónoma, liberdade individual do operador humano (`ADR-002`) e governança constitucional auditável (`BUNKER-000` e `BUNKER-003`).
""",
    },
]


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main() -> None:
    MANUALS_DIR.mkdir(parents=True, exist_ok=True)
    MANIFESTS_DIR.mkdir(parents=True, exist_ok=True)

    chunks_out = []

    for m in MANUALS:
        target = MANUALS_DIR / m["filename"]
        text = m["content"].strip() + "\n"
        target.write_text(text, encoding="utf-8")
        digest = sha256_bytes(text.encode("utf-8"))

        chunks_out.append({
            "id": m["filename"].split("_")[0],
            "title": m["title"],
            "path": f"docs/manuals/{m['filename']}",
            "layer_id": m["layer_id"],
            "domain_code": m["domain_code"],
            "tech_era": m["tech_era"],
            "taxonomy_category": m["taxonomy_category"],
            "criticality_tier": m["criticality_tier"],
            "preservation_class": m["preservation_class"],
            "responsible_agent": m["responsible_agent"],
            "validation_status": "CURATED_FOR_RAG",
            "sha256": digest,
            "content": text,
        })

    jsonl_path = MANIFESTS_DIR / "knowledge_chunks.jsonl"
    jsonl_lines = [json.dumps(item, ensure_ascii=False) for item in chunks_out]
    jsonl_path.write_text("\n".join(jsonl_lines) + "\n", encoding="utf-8")

    tracked_files = []
    for root_rel in ["index.html", "README.md", "LICENSE", "_headers"]:
        p = REPO_ROOT / root_rel
        if p.is_file():
            tracked_files.append(p)

    for folder in ["docs", "manifests", "scripts", "src"]:
        base = REPO_ROOT / folder
        if base.is_dir():
            for p in sorted(base.rglob("*")):
                if p.is_file() and p.name not in {"SHA256SUMS.txt", "BUNKER_PUBLIC_MANIFEST.json"}:
                    tracked_files.append(p)

    manifest_entries = []
    sha_lines = []

    for fpath in tracked_files:
        rel = fpath.relative_to(REPO_ROOT).as_posix()
        raw = fpath.read_bytes()
        h = sha256_bytes(raw)
        manifest_entries.append({
            "path": rel,
            "bytes": len(raw),
            "sha256": h,
        })
        sha_lines.append(f"{h}  {rel}")

    public_manifest = {
        "project": "BUNKER_CORE",
        "release_type": "L0_PUBLIC_FOUNDATION_AND_KNOWLEDGE_FEED",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "governance": {
            "offline_first": "ADR-001",
            "human_gate": "ADR-008",
            "sanitization": "ADR-012",
            "preservation": "BUNKER-009",
        },
        "total_files": len(manifest_entries),
        "files": manifest_entries,
    }

    (MANIFESTS_DIR / "BUNKER_PUBLIC_MANIFEST.json").write_text(
        json.dumps(public_manifest, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (MANIFESTS_DIR / "SHA256SUMS.txt").write_text(
        "\n".join(sha_lines) + "\n",
        encoding="utf-8",
    )

    print(f"OK: {len(MANUALS)} manuais gravados em docs/manuals/")
    print(f"OK: {len(chunks_out)} registos exportados em manifests/knowledge_chunks.jsonl")
    print(f"OK: {len(manifest_entries)} hashes atualizados em manifests/SHA256SUMS.txt")


if __name__ == "__main__":
    main()
