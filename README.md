
# ⚽ Adivinhe o Jogador

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

[![Jogar agora](https://img.shields.io/badge/Jogar_Agora-16A34A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://adivinhe-o-jogador.ai.studio/)

## 📌 Sobre o projeto

Adivinhe o Jogador é um jogo interativo de perguntas e respostas sobre futebol, no qual o usuário precisa identificar jogadores misteriosos com base em pistas apresentadas durante cada rodada.

O projeto combina lógica de programação, gerenciamento de estados, regras de negócio e desenvolvimento de interfaces interativas.

## 🎯 Funcionalidades

- Identificação de jogadores por nome ou apelido.
- Três níveis de dificuldade: fácil, normal e difícil.
- Sistema progressivo de pistas.
- Três tentativas por jogador.
- Sistema de pontuação.
- Controle de sequência de acertos.
- Histórico de tentativas durante a rodada.
- Possibilidade de solicitar novas dicas.
- Sistema de pulos limitados.
- Recorde pessoal e ranking.
- Personalização do nickname.
- Controle de efeitos sonoros.

## 🎮 Como funciona o jogo

O usuário seleciona um nível de dificuldade e recebe pistas sobre um jogador misterioso.

As pistas podem apresentar informações como nacionalidade, idade, posição, liga e número da camisa.

Cada rodada permite três tentativas, com pontuação diferente de acordo com a tentativa em que o jogador é identificado.

| Tentativa | Pontuação |
|---|---:|
| Primeira | 1.000 pontos |
| Segunda | 800 pontos |
| Terceira | 500 pontos |

### Níveis de dificuldade

| Nível | Descrição |
|---|---|
| 🟢 Fácil | Jogadores mundialmente conhecidos |
| 🟡 Normal | Craques internacionais e jogadores do Brasileirão |
| 🔴 Difícil | Base ampliada de jogadores |

## 📸 Demonstração

| Menu inicial | Partida em andamento |
|:---:|:---:|
| ![Menu inicial](assets/screenshots/home.png) | ![Partida](assets/screenshots/game.png) |

| Resultado da rodada | Ranking |
|:---:|:---:|
| ![Resultado](assets/screenshots/result-full.png) | ![Ranking](assets/screenshots/ranking.png) |

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Construção de interfaces interativas |
| TypeScript | Tipagem e organização do código |
| Vite | Ambiente de desenvolvimento e compilação |
| Tailwind CSS | Estilização da interface |
| Motion | Animações e transições |
| Lucide React | Ícones da interface |
| Canvas Confetti | Efeitos visuais |
| Git e GitHub | Controle de versão |
| Google AI Studio | Desenvolvimento assistido por IA |

## 📂 Estrutura do projeto

```text
Adivinhe-o-Jogador/
├── assets/
├── src/
├── .env.example
├── .gitignore
├── bun.lock
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

- `assets/` — Recursos do projeto.
- `src/` — Código-fonte da aplicação.
- `.env.example` — Modelo de configuração das variáveis de ambiente.
- `package.json` — Dependências e scripts.
- `tsconfig.json` — Configurações do TypeScript.
- `vite.config.ts` — Configurações do Vite.

## ⚙️ Como executar localmente

### Pré-requisitos

- Node.js
- Git
- Bun

### Clone o repositório

```bash
git clone https://github.com/CelsoAugusto514/Adivinhe-o-Jogador.git
```

### Acesse a pasta do projeto

```bash
cd Adivinhe-o-Jogador
```

### Instale as dependências

```bash
bun install
```

### Inicie o ambiente de desenvolvimento

```bash
bun run dev
```

Acesse `http://localhost:3000` no navegador.

## 📚 Objetivos de aprendizado

- Desenvolvimento de aplicações web interativas.
- Implementação de regras de negócio.
- Gerenciamento de estados com React.
- Manipulação de dados.
- Utilização de TypeScript.
- Construção de interfaces e animações.
- Desenvolvimento assistido por inteligência artificial.
- Versionamento de código com Git e GitHub.

## 🚀 Melhorias futuras

- Implementação de testes automatizados.
- Ranking online com banco de dados.
- Modo multiplayer.
- Desafios diários.
- Expansão da base de jogadores.
- Estatísticas detalhadas de desempenho.

## 👨‍💻 Autor

**Celso Augusto**

Estudante de Análise e Desenvolvimento de Sistemas na FAETERJ.

[GitHub](https://github.com/CelsoAugusto514)
