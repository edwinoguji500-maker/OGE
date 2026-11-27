const form = document.getElementById("chatForm");
const input = document.getElementById("prompt");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const send = document.getElementById("send");

function addMessage(role, text, isError=false) {
  welcome.style.display = "none";
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "Y" : "✦";
  const bubble = document.createElement("div");
  bubble.className = "bubble" + (isError ? " error" : "");
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.appendChild(row);
  window.scrollTo({top: document.body.scrollHeight, behavior: "smooth"});
  return bubble;
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || send.disabled) return;
  addMessage("user", clean);
  input.value = "";
  input.style.height = "auto";
  send.disabled = true;
  const waiting = addMessage("assistant", "Thinking…");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({message: clean})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    waiting.textContent = data.reply;
  } catch (err) {
    waiting.textContent = err.message;
    waiting.classList.add("error");
  } finally {
    send.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 180) + "px";
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});
document.getElementById("newChat").addEventListener("click", async () => {
  await fetch("/api/new-chat", {method:"POST"});
  messages.replaceChildren();
  welcome.style.display = "";
  input.focus();
});
