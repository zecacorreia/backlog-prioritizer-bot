# 📖 Gerador de User Stories com IA

🤖 **Gerador de User Stories** é um chatbot que transforma **descrições em linguagem natural** em **User Stories no formato ágil** usando **Ollama + Llama 3**.  

Ele pode:  
- Converter **funcionalidades descritas em linguagem natural** em User Stories  
- Formatar no padrão: Como [persona], quero [funcionalidade], para [benefício].
- Sugerir **critérios de aceitação** automaticamente para cada história  

---

## 📦 Requisitos

- **Node.js** v18 ou superior  
- **Ollama** instalado no seu computador (Windows/Mac/Linux)  
- Modelo **Llama 3.1** baixado no Ollama (~5GB)  

---

## ⚡ Instalação

1. Clone este repositório:

```bash
git clone https://github.com/zecacorreia/user-story-generator.git
cd user-story-generator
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

### 🚀 Uso

No terminal, rode:
```bash
node storyBot.js
```

Você verá:
```bash
🤖 Gerador de User Stories iniciado! (digite 'sair' para encerrar)
```

#### Exemplos de interação

```
Você: Quero uma funcionalidade para acompanhar entregas em tempo real.
Bot: 
User Story: Como cliente, quero acompanhar minhas entregas em tempo real, para saber exatamente onde meu pedido está.

Critérios de Aceitação:
- O sistema deve mostrar a localização atualizada a cada 5 minutos
- Deve exibir o status: "Saiu para entrega", "Em trânsito", "Entregue"
- Notificar o cliente em caso de atraso
```

```
Você: O usuário deve poder recuperar senha por e-mail.
Bot:
User Story: Como usuário, quero redefinir minha senha por e-mail, para recuperar acesso à minha conta.

Critérios de Aceitação:
- O sistema deve enviar um link de redefinição para o e-mail cadastrado
- O link deve expirar em 1 hora
- A nova senha deve ter no mínimo 8 caracteres

```

---

### ⚙️ Estrutura do Projeto
```bash
user-story-generator/
│
├─ storyBot.js        # Código principal do bot
├─ package.json       # Dependências e scripts
├─ package-lock.json  # Lockfile do npm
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

### 📚 Referências

- Ollama
 – Modelo local e API

- Llama 3
 – Modelo de linguagem
