# Central de Monitoramento de Missões Espaciais 🚀

Aplicativo mobile desenvolvido em **React Native + Expo** para a Global Solution da disciplina de *Cross-Platform Application Development*. O projeto simula o painel de controle e telemetria de uma missão espacial em tempo real[cite: 1].

---

## 👥 Integrantes do Grupo
*   **Pedro Barreto** - RM: 564437
*   **Filippo Picino** - RM: 565994
*   **Gustavo Henrique** - RM: 563695

---

## 📑 Descrição do Projeto
O aplicativo consiste em uma central de controle que monitora três parâmetros vitais de uma missão espacial: **Gerador de Energia**, **Sinal de Comunicação** e **Estabilidade Orbital**[cite: 1]. 

A interface conta com um design temático escuro (*Space Dark/Neon*)[cite: 1] e distribui suas funcionalidades em três abas principais coordenadas via roteamento nativo[cite: 1]:
1.  **Painel Central (Dashboard):** Exibe o status atualizado dos sensores em tempo real[cite: 1]. Apresenta um banner de emergência piscante caso qualquer sistema entre em estado crítico[cite: 1].
2.  **Atualizar Telemetria (Formulário):** Permite que a equipe de comando altere os dados dos sensores com validação rigorosa de limites (0 a 100%) e restrição de campos vazios[cite: 1].
3.  **Alertas Ativos:** Listagem automática e cronometrada de todas as inconformidades críticas detectadas nos sensores do app[cite: 1].

---

## 🛠️ Requisitos Técnicos Implementados
O projeto foi construído do zero cobrindo todas as exigências técnicas solicitadas[cite: 1]:
*   **Expo Router:** Navegação estruturada por abas (`Tabs`) de forma nativa e fluida[cite: 1].
*   **Context API:** Gerenciamento de estado global para compartilhamento instantâneo dos dados dos sensores e alertas entre todas as telas[cite: 1].
*   **AsyncStorage:** Persistência local que garante que os dados da missão não sejam perdidos mesmo se o aplicativo for encerrado no dispositivo[cite: 1].
*   **Validação de Formulários:** Filtros lógicos que impedem inputs vazios, caracteres inválidos ou valores fora da escala de segurança de 0% a 100%[cite: 1].
*   **Alertas Automáticos:** Lógica de negócio reativa baseada em `useEffect` para criar notificações em tempo real quando níveis críticos são atingidos[cite: 1].

---

## 🚀 Como Executar o Projeto

1. Certifique-se de ter o Node.js e o Expo CLI instalados.
2. Clone o repositório do projeto:
```bash
   git clone https://github.com/Filippohh/central-espacial.git