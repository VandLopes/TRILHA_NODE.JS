const socket = io();
const form = document.getElementById("chat-form");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const messagesList = document.getElementById("messages");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !message) return;

  socket.emit("chat message", { name, message });
  messageInput.value = "";
});

socket.on("chat message", (message) => {
  const item = document.createElement("li");
  item.textContent = `${message.hour} - ${message.name}: ${message.message}`;
  messagesList.appendChild(item);
});
