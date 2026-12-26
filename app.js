const state = { step: "device", device: "", playStyle: "", settings: null };
const $ = (selector) => document.querySelector(selector);
const messages = $("#chat-messages");
const chatForm = $("#chat-form");
const chatInput = $("#chat-input");

function addMessage(text, who = "assistant") {
  const bubble = document.createElement("div");
  bubble.className = `message ${who}`;
  const label = document.createElement("span");
  label.className = "message-label";
  label.textContent = who === "assistant" ? "SENSI AI" : "VOCÊ";
  bubble.append(label, document.createTextNode(text));
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function showResults() {
  const base = { "Geral": 90, "Ponto vermelho": 88, "Mira 2x": 82, "Mira 4x": 76, "AWM": 35, "Olhadinha": 75, "Botão de tiro": "45%" };
  state.settings = { ...base };
  $("#device-summary").textContent = `Dispositivo informado: ${state.device}. Estilo desejado: ${state.playStyle}.`;
  renderSettings();
  $("#results").classList.remove("hidden");
}

function renderSettings() {
  const grid = $("#settings-grid");
  grid.replaceChildren();
  Object.entries(state.settings).forEach(([name, value]) => {
    const card = document.createElement("div");
    card.className = "setting";
    const label = document.createElement("span");
    label.textContent = name;
    const number = document.createElement("strong");
    number.textContent = value;
    card.append(label, number);
    grid.append(card);
  });
}

function handleChat(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, "user");

  if (state.step === "device") {
    state.device = clean;
    state.step = "style";
    addMessage("Legal! Agora descreva o tipo de sensibilidade que você procura. Por exemplo: rápida para puxar capa, mais controlada para evitar passar da cabeça ou equilibrada para várias armas.");
    return;
  }
  if (state.step === "style") {
    state.playStyle = clean;
    state.step = "feedback";
    showResults();
    addMessage("Montei um ponto de partida ilustrativo para você. Ainda não consultei fontes externas nem detectei seu aparelho automaticamente. Teste no modo treinamento e me conte o que aconteceu. Não altere DPI sem confirmar primeiro as opções e recomendações oficiais do fabricante.");
    return;
  }
  handleFeedback(clean);
}

function handleFeedback(text) {
  const lower = text.toLocaleLowerCase("pt-BR");
  const changes = [];
  const adjust = (key, amount, reason) => {
    const oldValue = Number.parseInt(state.settings[key], 10);
    const next = Math.max(1, Math.min(200, oldValue + amount));
    state.settings[key] = key === "Botão de tiro" ? `${Math.max(1, Math.min(100, next))}%` : next;
    changes.push(`${key}: ${oldValue} → ${state.settings[key]} (${reason})`);
  };

  if (/passa|passando|sobe demais|muito alta|acima|pina demais|pinando|ultrapassa/.test(lower)) {
    adjust("Geral", -4, "redução pequena para testar mais controle");
    adjust("Ponto vermelho", -3, "redução pequena para testar mais controle");
  } else if (/pesada|lenta|não sobe|difícil|travada|baixo demais/.test(lower)) {
    adjust("Geral", 3, "aumento pequeno para testar resposta");
    adjust("Ponto vermelho", 2, "aumento pequeno para testar resposta");
  } else if (/botão|tiro/.test(lower)) {
    changes.push("Experimente mudar o botão de tiro em passos de 2% a 3%, mantendo a posição confortável.");
  } else {
    changes.push("Ainda não identifiquei um padrão claro. Diga se a mira está passando do alvo, ficando abaixo dele ou se está difícil acompanhar o movimento.");
  }

  renderSettings();
  const response = changes.join("\n") + "\n\nTeste novamente antes de fazer outro ajuste. Mude poucas configurações por vez para descobrir o que realmente ajudou.";
  $("#adjustment-result").textContent = response;
  addMessage(response);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleChat(chatInput.value);
  chatInput.value = "";
  chatInput.focus();
});

$("#feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#feedback-input");
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  handleFeedback(text);
  input.value = "";
});

$("#copy-settings").addEventListener("click", async () => {
  const text = Object.entries(state.settings || {}).map(([key, value]) => `${key}: ${value}`).join("\n");
  try {
    await navigator.clipboard.writeText(text);
    $("#copy-settings").textContent = "COPIADO!";
  } catch {
    $("#copy-settings").textContent = "NÃO FOI POSSÍVEL COPIAR";
  }
});

$("#reset-chat").addEventListener("click", () => {
  state.step = "device";
  state.device = "";
  state.playStyle = "";
  state.settings = null;
  messages.replaceChildren();
  $("#results").classList.add("hidden");
  $("#adjustment-result").textContent = "";
  addMessage("Conversa reiniciada! Qual é a marca e o modelo exato do seu celular?");
  chatInput.focus();
});