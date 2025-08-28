import axios from "axios";
import readlineSync from "readline-sync";
import fs from "fs";

const API_URL = "http://127.0.0.1:11434/api/chat";
const MODEL = "llama3.1";

async function prioritizeBacklog(backlog, criteria, retryCount = 0) {
  const maxRetries = 2;
  
  try {
    console.log(`🔄 Enviando backlog para a IA... ${retryCount > 0 ? `(Tentativa ${retryCount + 1})` : ''}`);
    console.log("⏰ Isso pode levar alguns minutos, por favor aguarde...");

    const response = await axios.post(
      API_URL,
      {
        model: MODEL,
        messages: [
          {
            role: "system",
            content: `Você é um especialista em Product Owner e facilitação ágil.
Organize o backlog recebido aplicando técnicas de priorização como MoSCoW ou WSJF.
Explique brevemente a lógica usada. 
Sempre retorne em formato de lista ordenada.`,
          },
          {
            role: "user",
            content: `Backlog:\n${backlog.join("\n")}\n\nCritérios de priorização: ${criteria}`,
          },
        ],
        stream: false,
      },
      { timeout: 180000, headers: { "Content-Type": "application/json" } }
    );

    return response.data.message.content.trim();
  } catch (error) {
    if (error.code === 'ECONNABORTED' && retryCount < maxRetries) {
      console.log(`⏱️ Timeout ocorreu. Tentando novamente... (${retryCount + 1}/${maxRetries})`);
      return await prioritizeBacklog(backlog, criteria, retryCount + 1);
    }
    
    console.error("❌ Erro ao priorizar backlog:", error.message);
    if (error.code === 'ECONNABORTED') {
      console.log("💡 Dica: O modelo pode estar sobrecarregado. Tente novamente em alguns minutos ou considere usar um modelo mais leve.");
    }
    return "Erro ao processar backlog.";
  }
}

async function checkAPIConnection() {
  try {
    console.log("🔍 Verificando conexão com a API...");
    await axios.get("http://127.0.0.1:11434/api/tags", { timeout: 5000 });
    console.log("✅ Conexão com Ollama estabelecida!");
    return true;
  } catch (error) {
    console.error("❌ Falha ao conectar com o Ollama.");
    return false;
  }
}

async function main() {
  console.log("📊 Backlog Prioritizer iniciado!");

  const isConnected = await checkAPIConnection();
  if (!isConnected) process.exit(1);

  let backlog = [];

  // tenta ler do arquivo backlog.txt
  if (fs.existsSync("backlog.txt")) {
    console.log("\n📂 Lendo backlog.txt...");
    backlog = fs.readFileSync("backlog.txt", "utf-8")
      .split("\n")
      .filter(l => l.trim() !== "");
  }

  // se não houver backlog.txt, pedir manualmente
  if (backlog.length === 0) {
    console.log("\n💬 Digite funcionalidades (ou 'sair' para encerrar):");
    while (true) {
      const item = readlineSync.question("Funcionalidade: ");
      if (item.toLowerCase() === "sair") break;
      backlog.push(item);
    }
  }

  if (backlog.length === 0) {
    console.log("⚠️ Nenhuma funcionalidade fornecida. Encerrando...");
    return;
  }

  // critérios de priorização
  const criteria = readlineSync.question("\n⚖️ Informe os critérios de priorização (ex: valor de negócio, esforço, risco): ");

  // enviar para IA
  const prioritized = await prioritizeBacklog(backlog, criteria);
  console.log("\n📌 Backlog Priorizado pela IA:\n");
  console.log(prioritized);
}

main();
