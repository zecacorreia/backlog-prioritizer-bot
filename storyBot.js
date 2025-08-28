import axios from "axios";
import readlineSync from "readline-sync";

const API_URL = "http://127.0.0.1:11434/api/chat";
const MODEL = "llama3.1";

async function generateUserStory(description) {
  try {
    console.log("🔄 Enviando descrição para a IA...");

    const response = await axios.post(
      API_URL,
      {
        model: MODEL,
        messages: [
          {
            role: "system",
            content: `Você é um assistente de Scrum.
            Sua tarefa é transformar descrições informais em User Stories no formato:
            "Como [persona], quero [funcionalidade], para [benefício]".
            Além disso, sempre sugira 2 a 4 critérios de aceitação para cada história.
            Responda de forma clara e objetiva.`,
          },
          { role: "user", content: description },
        ],
        stream: false,
      },
      {
        timeout: 60000,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Resposta recebida da API");

    if (
      response.data &&
      response.data.message &&
      response.data.message.content
    ) {
      return response.data.message.content.trim().replace(/\n{2,}/g, "\n");
    } else {
      console.log(
        "⚠️ Estrutura de resposta inesperada:",
        JSON.stringify(response.data, null, 2)
      );
      return "Resposta da API em formato inesperado. Verifique os logs.";
    }
  } catch (error) {
    console.error("❌ Erro na API:");

    if (error.code === "ECONNREFUSED") {
      return "Erro: Não foi possível conectar ao Ollama. Verifique se o serviço está rodando.";
    } else if (error.code === "ETIMEDOUT" || error.code === "ENOTFOUND") {
      return "Erro: Timeout na conexão com a API.";
    } else if (error.response) {
      return `Erro HTTP ${error.response.status}: ${JSON.stringify(
        error.response.data
      )}`;
    } else {
      return "Erro desconhecido ao comunicar com a API.";
    }
  }
}

async function checkAPIConnection() {
  try {
    console.log("🔍 Verificando conexão com a API...");
    const response = await axios.get("http://127.0.0.1:11434/api/tags", {
      timeout: 5000,
    });
    console.log("✅ Conexão com Ollama estabelecida!");
    return true;
  } catch (error) {
    console.error("❌ Falha ao conectar com o Ollama:");
    return false;
  }
}

async function main() {
  console.log("📘 Gerador de User Stories iniciado!");

  const isConnected = await checkAPIConnection();
  if (!isConnected) {
    console.log("\n❌ Não foi possível conectar à API. Encerrando...");
    process.exit(1);
  }

  console.log("\n💬 Digite descrições em linguagem natural (ou 'sair' para encerrar)");

  while (true) {
    const userInput = readlineSync.question("\nDescrição: ");
    if (userInput.toLowerCase() === "sair") {
      console.log("👋 Até mais!");
      break;
    }

    const story = await generateUserStory(userInput);
    console.log(`\n📝 User Story Gerada:\n${story}`);
  }
}

main();
