
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const userMessage = document.createElement("p");
  userMessage.textContent = "אתה: " + text;
  messages.appendChild(userMessage);

  input.value = "";

  const loading = document.createElement("p");
  loading.textContent = "Niv AI חושב...";
  messages.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();
    loading.textContent = "Niv AI: " + data.reply;

  } catch (error) {
    loading.textContent =
      "Niv AI: עדיין לא התחברתי למנוע הבינה המלאכותית.";
  }
});
