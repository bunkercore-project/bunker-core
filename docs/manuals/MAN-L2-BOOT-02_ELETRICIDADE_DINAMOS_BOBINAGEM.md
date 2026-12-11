# MAN-L2-BOOT-02 — Eletricidade Primária, Dínamos e Alternadores
**Camada:** 2 (Energia) | **Domínio:** 300 Energy | **Criticidade:** TIER 4 — Energia | **Agente:** ENERGY_AGENT

## 1. Indução Eletromagnética e Geração Mecânica
- **Lei de Faraday:** A tensão induzida em uma bobina é proporcional ao número de espiras ($N$) e à taxa de variação do fluxo magnético ($d\Phi/dt$). Aumentar a rotação do rotor ou o campo magnético eleva diretamente a tensão gerada.
- **Alternador de Ímãs Permanentes (PMG) vs. Dínamo CC:** Alternadores trifásicos com ímãs permanentes (neodímio ou ferrite) dispensam escovas e comutador mecânico, reduzindo desgaste quando acoplados a rodas d'água ou turbinas eólicas.

## 2. Bobinagem, Núcleos e Retificação
- **Enrolamento do Estator:** Utilizar fio de cobre esmaltado dimensionado para a densidade de corrente segura (~3 a 5 A/mm² em operação contínua), isolando ranhuras e espiras com verniz ou resina isolante contra umidade.
- **Retificação Trifásica (CA → CC):** Ponte de 6 diodos de silício (ou Schottky em baixa tensão) converte corrente alternada trifásica em corrente contínua pulsante com baixo *ripple*, adequada para alimentar controladores MPPT/PWM.
- **Acoplamento a Bancos LiFePO4:** Nunca conectar geradores diretamente às células sem regulador de tensão/corrente e BMS; incluir carga resistiva de desvio (*dump load*) em sistemas eólicos e hidráulicos para impedir disparo de rotação (*over-speed*) quando a bateria atinge 100%.

## 3. Segurança Elétrica e Aterramento
- **Proteção Física:** Instalar disjuntores CC específicos (com câmara de extinção de arco) próximos ao banco de baterias, fusíveis de proteção por circuito e malha de aterramento com haste de cobre.
- **Manutenção Segura:** Desconectar fontes, descarregar capacitores do inversor e confirmar tensão zero com multímetro antes de intervir em barramentos.
