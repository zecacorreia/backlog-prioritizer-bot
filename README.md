# 📊 Backlog Prioritizer com IA

Este projeto usa **IA local com Ollama** para **priorizar automaticamente um backlog de funcionalidades**, aplicando técnicas como **MoSCoW** ou **WSJF**.  

Você fornece uma lista de funcionalidades (manual ou via arquivo `backlog.txt`) e define os critérios de priorização (ex.: valor de negócio, esforço, risco).  
A IA organiza o backlog e sugere uma ordem de implementação.

---

## ⚡ Requisitos

- [Node.js](https://nodejs.org/) instalado (v18+ recomendado)  
- [Ollama](https://ollama.ai/) instalado e rodando localmente  
- Modelo **llama3.1** baixado:
```bash
  ollama pull llama3.1
```

---

## ⚡ Instalação

1. Clone este repositório:

```bash
git clone https://github.com/zecacorreia/backlog-prioritizer-bot.git
cd backlog-prioritizer-bot
```

2. Instale as dependências:
```bash
npm install
```

3. Baixe e rode o modelo no Ollama (uma vez é suficiente):
```bash
ollama run llama3.1
```
> Deixe o Ollama rodando em background enquanto o bot estiver ativo.

---

### 🔧 Configuração

O bot se conecta à API local do Ollama (127.0.0.1:11434).
Não é necessário criar .env ou inserir chave de API.

Se estiver usando outra porta, ajuste no arquivo storyBot.js:
```js
const API_URL = "http://127.0.0.1:11434/api/chat";
```

---

### 📝 Como usar
1. Criar backlog.txt (opcional)

Você pode criar um arquivo backlog.txt com suas funcionalidades, uma por linha:

```
Login social com Google
Dashboard com métricas em tempo real
Recuperação de senha
Notificações push
Exportar relatórios em PDF
```
> Caso não exista backlog.txt, o programa permitirá digitar as funcionalidades manualmente.

---

2. Rodar o programa

No terminal:
```bash
node backlogPrioritizer.js
```

Se o Ollama estiver rodando, você verá:
```bash
📊 Backlog Prioritizer iniciado!
✅ Conexão com Ollama estabelecida!
📂 Lendo backlog.txt...
⚖️ Informe os critérios de priorização (ex: valor de negócio, esforço, risco):
```

---

3. Informar critérios

Digite os critérios que você deseja usar, por exemplo:
```
valor de negócio, esforço, risco
```

4. Resultado esperado

A IA retorna o backlog organizado. Exemplo:
```
📌 Backlog Priorizado pela IA:

1. Login social com Google (Must Have - alto valor, baixo esforço)
2. Recuperação de senha (Must Have - essencial para segurança)
3. Dashboard com métricas em tempo real (Should Have - alto valor, médio esforço)
4. Exportar relatórios em PDF (Could Have - valor médio, esforço médio)
5. Notificações push (Won’t Have - neste release, alto esforço e baixo valor imediato)
```

---

### 🎯 Atividade sugerida

Compare o backlog humano (sua ordem manual) com o backlog da IA.
Discuta:
- Quais diferenças surgiram?
- A IA aplicou lógica coerente?
- O que manteria ou mudaria?

---

### ⚙️ Estrutura do Projeto
```bash
user-story-generator/
│
├─ backlogPrioritizer.js   # Script principal
├─ package.json       # Dependências e scripts
├─ package-lock.json  # Lockfile do npm
├─ backlog.txt        # (opcional) Lista de funcionalidades
└─ README.md          # Este arquivo
```

---

### 💡 Dicas
- Use IPv4 (127.0.0.1) no Windows para evitar ECONNREFUSED ::1
- Deixe o Ollama rodando em background enquanto o bot estiver ativo
- Para mudar o modelo, altere:
```js
const MODEL = "nome_do_modelo";
```
- Salve backlog.txt em UTF-8 para suportar acentos e caracteres especiais

---

### 🚀 Possíveis Extensões
- Exportar backlog priorizado em JSON ou CSV
- Usar outros modelos no Ollama (ex.: mistral, phi)
- Implementar front-end web simples para interação

---

### 📚 Referências

- Ollama
 – Modelo local e API

- Llama 3
 – Modelo de linguagem