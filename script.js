function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();

  if (message === "") return;

  // Show user message
  addMessage(message, "user");
  input.value = "";

  // Simulate bot reply
  setTimeout(() => {
    let reply = getBotReply(message);
    addMessage(reply, "bot");
  }, 800);
}

function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Balu's replies
function getBotReply(userMessage) {
  userMessage = userMessage.toLowerCase();

  if (userMessage.includes("hello")) return "Hi there! I'm Balu 🤖";
  if (userMessage.includes("how are you")) return "I'm Balu and I'm doing great! Thanks for asking.";
  if (userMessage.includes("your name")) return "My name is Balu, your AI buddy!";
  if (userMessage.includes("bye")) return "Goodbye, friend! 👋";

  return "Hmm... I don’t understand that yet. 🤔";
}
