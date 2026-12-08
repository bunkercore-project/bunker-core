# BUNKER_CORE™ — Pacote Público Constitucional & Arquitetural (Nível L0)

> **Infraestrutura Cognitiva, Energética e Tecnológica Permanente**  
> Pacote público **100% offline-first**, sanitizado conforme **ADR-012** e verificado por **SHA-256 (12/12)**.

## Estrutura do Pacote

```text
bunker-core-public/
├── index.html                           # Portal autônomo L0 (HTML/CSS/JS/JSON embutidos, 0 CDNs)
├── _headers                             # Cabeçalhos declarativos de segurança e cache (Cloudflare Pages / ADR-012)
├── README.md                            # Documentação pública do pacote
├── LICENSE                              # Licença Apache-2.0
├── docs/
│   └── foundation/                      # 12 documentos fundacionais (BUNKER-000 a BUNKER-011)
└── manifests/
    ├── BUNKER_PUBLIC_MANIFEST.json      # Manifesto estruturado da release pública
    └── SHA256SUMS.txt                   # Somas SHA-256 dos 12 documentos fundacionais
```

## Uso Offline-First

1. Abra `index.html` diretamente em qualquer navegador moderno, sem necessidade de servidor web ou conexão com a internet (ou utilize o botão **Baixar Portal Autônomo L0 (.html)** na seção `#integridade` para gerar uma cópia autocontida com cálculo imediato de `SHA-256` sob a Regra `3-2-1+`).
2. Explore por módulos integrados ou na visão contínua:
   - **Objetivos Estratégicos & Hierarquia de Dependências (`#hierarquia`)**: 4 objetivos institucionais (`OBJ-01` a `OBJ-04`), 5 princípios filosóficos (`BUNKER-001`), Visão de 10 Anos (`BUNKER-011`), Camadas `0` a `8` (`BUNKER-002`) e domínios permanentes (`000` a `1200`);
   - **6 Núcleos de Capacidade & Modos Operacionais (`#capacidades`)**: `MOD-STORAGE` (`BUNKER-BLACKSTART-001`), `MOD-AI` (`ISAak™` + `PELE`), `MOD-KNOWLEDGE` (`TIER 1–6` + `3-2-1+`), `MOD-ENERGY` (`LiFePO4` + Cargas `A/B/C`), `MOD-AGTECH` (`ACA v2.1 / GOES-19`) e `MOD-RUNTIME` (`CODEX_OFFLINE` / `PROMETHEUS` + `SQLite WAL`), além do simulador interativo de modos (`Normal`, `Conservação`, `Crise`, `Emergência`, `Reinício`);
   - **Auditoria Mestra & Governança (`#auditoria`)**: Matriz integral de 18 componentes (`BUNKER-AUDIT-ARCH-001`), Fases `P0–P5`, Achados `A-001–A-012`, Riscos `R-001–R-012`, decisões públicas (`ADR-001` a `ADR-015`), regras `RECON-001–007` e **Repositórios Modulares do Ecossistema (`bunkercore-project`)**;
   - **Explorador Constitucional L0 (`#explorador`)**: Pesquisa instantânea e leitura integral dos 12 documentos fundacionais v2 (`24` artigos + `BUNKER-002` recuperado);
   - **Simulador Interativo PROMETHEUS (`#simulador` / `Gate-004`)**, operando exclusivamente em JavaScript estático no navegador (a execução real ocorre apenas offline no NODE local sob aprovação humana);
   - **Exportação e Verificação Criptográfica (`#integridade`)**, com conferência `SHA-256 (12/12)` e download local verificável sob a Regra `3-2-1+`.

## Repositórios Modulares do Ecossistema (`bunkercore-project`)

| Repositório | Camadas (`BUNKER-002`) | Domínio Permanente | Documento Fundacional | Escopo Integrado |
| :--- | :--- | :--- | :--- | :--- |
| `bunkercore-project/bunker-core` | Camadas 0–8 | `000 Constitution` | `BUNKER-000` a `011` (v2) | Pacote Público Constitucional L0, Portal Modular, `_headers` e Manifestos `SHA-256` |
| `bunkercore-project/BUNKER_CORE` | Camadas 3–8 | `400 Infrastructure` | `BUNKER-002` / `011` | Núcleo de Infraestrutura & Visão Geral do Ecossistema |
| `bunkercore-project/BUNKER_AI` | Camada 6 | `800 Intelligence` | `BUNKER-004` | `ISAak™` (24 Artigos) e pipeline `bunker_pele_pipeline.py` (`FTS5` + `BGE-M3`) |
| `bunkercore-project/BUNKER_KNOWLEDGE` | Camada 5 | `700 Knowledge` / `1000 Preservation` | `BUNKER-005` / `009` | Storage Fabric (`BLACKSTART-001`), Regra `3-2-1+`, `TIER 1–6` e `build_public_release.py` |
| `bunkercore-project/BUNKER_RUNTIME` | Camadas 4 e 7 | `600 Computing` / `900 Automation` | `BUNKER-008` | `PROMETHEUS` `Gate-004` (`prometheus_core.py`), `SQLite WAL` (`prometheus_store.py`) e `CODEX_OFFLINE` |
| `bunkercore-project/BUNKER_AGTECH` | Camadas 1–2 e 7 | `200 Production` / `300 Energy` | `BUNKER-006` / `007` | Agro Framework, Energy Framework (`LiFePO4`) e Anel Climático `ACA v2.1` (`GOES-19`) |
| `bunkercore-project/BUNKER_DOCS` | Camadas 0 e 5 | `1200 Governance` | `BUNKER-003` | Auditoria Mestra (`BUNKER-AUDIT-ARCH-001`), Cronologia, Matriz `ADRs/RECON` e `ADR-012` |

## Verificação Criptográfica (SHA-256 · 12/12)

A partir da raiz deste pacote, execute:

```bash
sha256sum -c manifests/SHA256SUMS.txt
```

Todos os 12 documentos devem retornar `OK`:

| Código | Arquivo Canônico | Bytes | SHA-256 (Prefixo) |
| :--- | :--- | ---: | :--- |
| `BUNKER-000` | `docs/foundation/BUNKER-000_CONSTITUICAO.md` | 3057 | `b7297a2188ae7f48...` |
| `BUNKER-001` | `docs/foundation/BUNKER-001_MANIFESTO.md` | 2358 | `8332c3c2025bb120...` |
| `BUNKER-002` | `docs/foundation/BUNKER-002_ARQUITETURA_PERMANENTE.md` | 2331 | `eaa8b7dc235864c5...` |
| `BUNKER-003` | `docs/foundation/BUNKER-003_GOVERNANCA.md` | 2567 | `3b571a74f62c40b6...` |
| `BUNKER-004` | `docs/foundation/BUNKER-004_ISAAK.md` | 2421 | `7f524e598ea07bcc...` |
| `BUNKER-005` | `docs/foundation/BUNKER-005_KNOWLEDGE_SYSTEM.md` | 2756 | `3643ca0cece9e7cb...` |
| `BUNKER-006` | `docs/foundation/BUNKER-006_ENERGY_FRAMEWORK.md` | 2863 | `1ef2d3072489f0f9...` |
| `BUNKER-007` | `docs/foundation/BUNKER-007_AGRO_FRAMEWORK.md` | 2895 | `46b3d6d81c184142...` |
| `BUNKER-008` | `docs/foundation/BUNKER-008_CODEX_OFFLINE.md` | 3103 | `8235649c45d0e76f...` |
| `BUNKER-009` | `docs/foundation/BUNKER-009_PRESERVATION_PROTOCOL.md` | 2975 | `88268ae93b3ce54e...` |
| `BUNKER-010` | `docs/foundation/BUNKER-010_EVOLUTION_LAW.md` | 3269 | `b7a12ee65bcbf69d...` |
| `BUNKER-011` | `docs/foundation/BUNKER-011_EXECUTIVE_OVERVIEW.md` | 2324 | `7355269d71286e15...` |

## Conformidade ADR-012 (Zona Pública)

Este pacote passou por auditoria automatizada garantindo:
- **Zero CDNs externos** ou dependências de rede em `index.html`;
- **Zero caminhos absolutos locais** de máquinas, volumes privados ou ambientes de build;
- **Zero endereços IP privados** (RFC 1918);
- **Zero credenciais, tokens, chaves de API, dados biométricos ou gravações de voz**.

## Licença

Distribuído sob a licença **Apache-2.0** (consulte o arquivo `LICENSE`).  
Data de geração da release (UTC): `2026-12-01T18:42:48Z`.
