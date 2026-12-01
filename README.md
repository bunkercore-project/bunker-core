# BUNKER_CORE™ — Pacote Público Constitucional & Arquitetural (Nível L0)

> **Infraestrutura Cognitiva, Energética e Tecnológica Permanente**  
> Pacote público **100% offline-first**, sanitizado conforme **ADR-012** e verificado por **SHA-256 (12/12)**.

## Estrutura do Pacote

```text
bunker-core-public/
├── index.html                           # Portal autônomo L0 (HTML/CSS/JS/JSON embutidos, 0 CDNs)
├── README.md                            # Documentação pública do pacote
├── LICENSE                              # Licença Apache-2.0
├── docs/
│   └── foundation/                      # 12 documentos fundacionais (BUNKER-000 a BUNKER-011)
└── manifests/
    ├── BUNKER_PUBLIC_MANIFEST.json      # Manifesto estruturado da release pública
    └── SHA256SUMS.txt                   # Somas SHA-256 dos 12 documentos fundacionais
```

## Uso Offline-First

1. Abra `index.html` diretamente em qualquer navegador moderno, sem necessidade de servidor web ou conexão com a internet.
2. Explore:
   - **Hierarquia de Dependências (Camadas 0 a 8)** e domínios permanentes (`000` a `1200`);
   - **Matriz de Estado Auditado (`BUNKER-AUDIT-ARCH-001`)** e decisões públicas (`ADR-001` a `ADR-015`);
   - **Explorador Constitucional L0** com pesquisa instantânea nos 12 documentos embutidos;
   - **Simulador Interativo PROMETHEUS (`Gate-004`)**, operando exclusivamente em JavaScript estático no navegador (a execução real ocorre apenas offline no NODE local sob aprovação humana).

## Verificação Criptográfica (SHA-256 · 12/12)

A partir da raiz deste pacote, execute:

```bash
sha256sum -c manifests/SHA256SUMS.txt
```

Todos os 12 documentos devem retornar `OK`:

| Código | Arquivo Canônico | Bytes | SHA-256 (Prefixo) |
| :--- | :--- | ---: | :--- |
| `BUNKER-000` | `docs/foundation/BUNKER-000_CONSTITUICAO.md` | 3061 | `b55a045d54acd68a...` |
| `BUNKER-001` | `docs/foundation/BUNKER-001_MANIFESTO.md` | 2049 | `095757845901d23f...` |
| `BUNKER-002` | `docs/foundation/BUNKER-002_ARQUITETURA_PERMANENTE.md` | 2111 | `bda81cf767959b6e...` |
| `BUNKER-003` | `docs/foundation/BUNKER-003_GOVERNANCA.md` | 1532 | `1eccead0ac8ebdf2...` |
| `BUNKER-004` | `docs/foundation/BUNKER-004_ISAAK.md` | 1020 | `7cbb7e1d1a07968e...` |
| `BUNKER-005` | `docs/foundation/BUNKER-005_KNOWLEDGE_SYSTEM.md` | 1156 | `da5743b80fe2a978...` |
| `BUNKER-006` | `docs/foundation/BUNKER-006_ENERGY_FRAMEWORK.md` | 872 | `373102d63d32d41f...` |
| `BUNKER-007` | `docs/foundation/BUNKER-007_AGRO_FRAMEWORK.md` | 767 | `7b976a5a85f35970...` |
| `BUNKER-008` | `docs/foundation/BUNKER-008_CODEX_OFFLINE.md` | 856 | `b208e90c572b0d33...` |
| `BUNKER-009` | `docs/foundation/BUNKER-009_PRESERVATION_PROTOCOL.md` | 681 | `c0f821784d4a1b26...` |
| `BUNKER-010` | `docs/foundation/BUNKER-010_EVOLUTION_LAW.md` | 698 | `1235ceb6fd33db2a...` |
| `BUNKER-011` | `docs/foundation/BUNKER-011_EXECUTIVE_OVERVIEW.md` | 649 | `d63c254439f80f86...` |

## Conformidade ADR-012 (Zona Pública)

Este pacote passou por auditoria automatizada garantindo:
- **Zero CDNs externos** ou dependências de rede em `index.html`;
- **Zero caminhos absolutos locais** de máquinas, volumes privados ou ambientes de build;
- **Zero endereços IP privados** (RFC 1918);
- **Zero credenciais, tokens, chaves de API, dados biométricos ou gravações de voz**.

## Licença

Distribuído sob a licença **Apache-2.0** (consulte o arquivo `LICENSE`).  
Data de geração da release (UTC): `2026-12-01T18:42:48Z`.
