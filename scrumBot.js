import axios from "axios";
import readlineSync from "readline-sync";
import fs from "fs";

const API_URL = "http://127.0.0.1:11434/api/chat";
const MODEL = "llama3.1";
const BACKLOG_FILE = "./backlog.txt";

// Função para enviar mensagem ao ScrumBot
async function askScrumBot(message) {
  try {
    console.log("🔄 Enviando mensagem para a API...");

    const response = await axios.post(API_URL, {
      model: MODEL,
      messages: [
        {
          role: "system",
          content: `Você é um Scrum Master virtual.
Funções principais:
- Conduzir dailies (o que foi feito, o que será feito, impedimentos).
- Dar feedback sobre user stories (clareza, critérios de aceite, granularidade).
- Sugerir melhorias no processo ágil do time.`,
        },
        { role: "user", content: message },
      ],
      stream: false,
    }, {
      timeout: 60000,
      headers: { "Content-Type": "application/json" }
    });

    console.log("✅ Resposta recebida da API");

    if (response.data && response.data.message && response.data.message.content) {
      return response.data.message.content.trim();
    } else {
      console.log("⚠️ Estrutura inesperada:", JSON.stringify(response.data, null, 2));
      return "Resposta em formato inesperado. Verifique os logs.";
    }
  } catch (error) {
    console.error("❌ Erro na API:", error.message);
    if (error.code === "ECONNREFUSED") {
      return "Erro: Não foi possível conectar ao Ollama. Verifique se o serviço está rodando.";
    } else if (error.response) {
      return `Erro HTTP ${error.response.status}: ${JSON.stringify(error.response.data)}`;
    } else {
      return "Erro desconhecido ao comunicar com o ScrumBot.";
    }
  }
}

// Verifica conexão com a API
async function checkAPIConnection() {
  try {
    const response = await axios.get("http://127.0.0.1:11434/api/tags", { timeout: 5000 });
    console.log("✅ Conexão com Ollama estabelecida!");
    return true;
  } catch (error) {
    console.error("❌ Falha ao conectar com Ollama:", error.message);
    return false;
  }
}

// Função de daily automático
async function startDaily() {
  console.log("\n💬 Daily Scrum inicial:");
  const dailyReply = await askScrumBot(
    "Iniciar daily: O que foi feito ontem, o que será feito hoje, impedimentos?"
  );
  console.log(`\nScrumBot: ${dailyReply}`);
}

// Função de review de backlog
async function reviewBacklog() {
  if (!fs.existsSync(BACKLOG_FILE)) {
    console.log("\n⚠️ Arquivo de backlog não encontrado:", BACKLOG_FILE);
    return;
  }

  const stories = fs.readFileSync(BACKLOG_FILE, "utf-8")
    .split("\n")
    .map(s => s.trim())
    .filter(s => s.length > 0);

  if (stories.length === 0) {
    console.log("\n⚠️ Nenhuma User Story encontrada no backlog.");
    return;
  }

  console.log("\n📋 Revisando backlog...");
  for (const story of stories) {
    console.log(`\n📝 User Story: ${story}`);
    const feedback = await askScrumBot(`Dê feedback sobre a seguinte User Story: ${story}`);
    console.log(`ScrumBot: ${feedback}`);
  }
}

// Função principal
async function main() {
  console.log("🤖 ScrumBot iniciado!");

  const connected = await checkAPIConnection();
  if (!connected) {
    console.log("\n❌ Não foi possível conectar à API. Encerrando...");
    process.exit(1);
  }

  await startDaily();

  await reviewBacklog();

  console.log("\n💬 Digite suas mensagens (digite 'sair' para encerrar)");
  while (true) {
    const userInput = readlineSync.question("\nVocê: ");
    if (userInput.toLowerCase() === "sair") {
      console.log("ScrumBot: Até mais! 👋");
      break;
    }

    const botReply = await askScrumBot(userInput);
    console.log(`\nScrumBot: ${botReply}`);
  }
}

main();
