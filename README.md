# ScrumBot - Scrum Master Virtual com IA

🤖 **ScrumBot** é um chatbot que simula o papel de um **Scrum Master** usando IA local via **Ollama + Llama 3**.  

Ele pode:  

- Conduzir **Daily Scrum** (perguntar sobre progresso, plano do dia e impedimentos)  
- Dar **feedback sobre User Stories** (clareza, critérios de aceite, granularidade)  
- Sugerir **melhorias no processo ágil do time**  
- Revisar **backlog de User Stories** automaticamente  

---

## 📦 Requisitos

- **Node.js** v18 ou superior  
- **Ollama** instalado no seu computador (Windows/Mac/Linux)  
- Modelo **Llama 3.1** baixado no Ollama (~5GB)  

---

## ⚡ Instalação

1. Clone este repositório:

```bash
git clone https://github.com/zecacorreia/scrum-bot.git
cd scrum-bot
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

Se estiver usando outra porta, ajuste no arquivo scrumBot.js:
```js
const API_URL = "http://127.0.0.1:11434/api/chat";
```

---

### 🚀 Uso

No terminal, rode:
```bash
node scrumBot.js
```

Você verá:
```bash
🤖 ScrumBot iniciado! (digite 'sair' para encerrar)
```

#### Funcionalidades Automáticas

- Daily Scrum automático: Ao iniciar, o bot pergunta:
  *“O que você fez ontem? O que fará hoje? Algum impedimento?”*
- Review de backlog: O bot lê o arquivo backlog.txt (uma User Story por linha) e gera feedback para cada item automaticamente.

#### Interação manual

Após as etapas automáticas, você pode digitar mensagens livremente:

```markfile
Você: Quero iniciar a daily
ScrumBot: O que você fez ontem? O que vai fazer hoje? Algum impedimento?

Você: User Story: Como cliente, quero rastrear meu pedido para saber onde ele está.
ScrumBot: A história está clara. Sugestão: adicione critérios de aceite como "exibir status atualizado a cada 5 minutos".

Você: sair
ScrumBot: Até mais! 👋
```

---

### 📄 Arquivo de backlog (backlog.txt)

Cada linha do arquivo representa uma User Story.

Formato recomendado:
```
Como [tipo de usuário], quero [ação/funcionalidade], para [benefício/objetivo].
```
Exemplo de backlog.txt:
```
Como cliente, quero rastrear meu pedido para saber onde ele está.
Como usuário, quero redefinir minha senha caso eu esqueça.
Como administrador, quero gerar relatórios de vendas mensais.
```
---

### ⚙️ Estrutura do Projeto
```bash
scrum-bot/
│
├─ scrumBot.js          # Código principal do bot
├─ backlog.txt          # User Stories para review automático
├─ package.json         # Dependências e scripts
├─ package-lock.json    # Lockfile do npm
└─ README.md            # Este arquivo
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

### 📚 Referências

- Ollama
 – Modelo local e API

- Llama 3
 – Modelo de linguagem
