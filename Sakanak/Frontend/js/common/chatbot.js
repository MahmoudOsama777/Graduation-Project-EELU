// Floating AI Chatbot

document.addEventListener("DOMContentLoaded", () => {

  // Create Chat Button
  const chatButton = document.createElement("button");
  chatButton.className = "floating-chat-btn";
  chatButton.innerHTML = `
  <svg viewBox="0 0 24 24" width="32" height="32"
       fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round"
       stroke-linejoin="round">

    <rect x="4" y="7" width="16" height="13" rx="4"/>
    <path d="M12 3V7"/>
    <circle cx="12" cy="2.5" r="1"/>
    <circle cx="9" cy="12" r="1"/>
    <circle cx="15" cy="12" r="1"/>
    <path d="M9 16H15"/>
    <path d="M2 11V16"/>
    <path d="M22 11V16"/>

  </svg>
`;
  chatButton.setAttribute("aria-label", "Open AI Chat");

  // Create Chat Window
  const chatWindow = document.createElement("div");
  chatWindow.className = "floating-chat-window";

  chatWindow.innerHTML = `
    <div class="floating-chat-header">
      <span>✦ AI Housing Assistant</span>
      <button class="floating-chat-close">&times;</button>
    </div>

    <div class="floating-chat-messages">
      <div class="chat-message bot-message">
        Hello! Welcome to the Student Housing Marketplace.
        How can I help you today?
      </div>
    </div>

    <form class="floating-chat-form">
      <input
        type="text"
        placeholder="Ask about housing..."
        autocomplete="off"
        required
      />

      <button type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(chatButton);
  document.body.appendChild(chatWindow);

  // Elements
  const closeButton = chatWindow.querySelector(".floating-chat-close");
  const chatForm = chatWindow.querySelector(".floating-chat-form");
  const chatInput = chatForm.querySelector("input");
  const messagesContainer = chatWindow.querySelector(
    ".floating-chat-messages"
  );
  const sendButton = chatForm.querySelector("button");

  // Toggle Chat
  chatButton.addEventListener("click", () => {
    chatWindow.classList.toggle("active");

    if (chatWindow.classList.contains("active")) {
      chatInput.focus();
    }
  });

  // Close Chat
  closeButton.addEventListener("click", () => {
    chatWindow.classList.remove("active");
  });

  // Conversation Storage
  const historyKey = "floatingChatHistory";
  const conversationKey = "floatingChatConversationId";

  let conversationId = sessionStorage.getItem(conversationKey);

  // Save History
  function saveHistory() {
    const messages = [
      ...messagesContainer.querySelectorAll(".chat-message")
    ];

    const history = messages.map(message => ({
      text: message.textContent,
      type: message.classList.contains("user-message")
        ? "user"
        : "bot"
    }));

    sessionStorage.setItem(historyKey, JSON.stringify(history));
  }

  // Restore History
  function restoreHistory() {
    const savedHistory = sessionStorage.getItem(historyKey);

    if (!savedHistory) {
      saveHistory();
      return;
    }

    try {
      const history = JSON.parse(savedHistory);

      messagesContainer.innerHTML = "";

      history.forEach(message => {
        const element = document.createElement("div");

        element.className = message.type === "user"
          ? "chat-message user-message"
          : "chat-message bot-message";

        element.textContent = message.text;

        messagesContainer.appendChild(element);
      });

    } catch (error) {
      console.error("Chat history error:", error);
    }

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  restoreHistory();

  // Send Message
  chatForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    // Display User Message
    const userMessage = document.createElement("div");
    userMessage.className = "chat-message user-message";
    userMessage.textContent = message;

    messagesContainer.appendChild(userMessage);

    saveHistory();

    chatInput.value = "";
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    try {

      const response = await fetch(
        "http://localhost:5113/api/Chat/send",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            message: message,
            conversationId: conversationId
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Chatbot request failed.");
      }

      // Save Conversation ID
      conversationId = data.conversationId;

      sessionStorage.setItem(
        conversationKey,
        conversationId
      );

      // Display Bot Response
      const botMessage = document.createElement("div");
      botMessage.className = "chat-message bot-message";
      botMessage.textContent = data.answer;

      messagesContainer.appendChild(botMessage);

      saveHistory();

    } catch (error) {

      console.error("Chatbot Error:", error);

      const errorMessage = document.createElement("div");
      errorMessage.className = "chat-message bot-message";
      errorMessage.textContent =
        "Sorry, something went wrong. Please try again.";

      messagesContainer.appendChild(errorMessage);

      saveHistory();

    } finally {

      sendButton.disabled = false;
      sendButton.textContent = "Send";

      messagesContainer.scrollTop =
        messagesContainer.scrollHeight;

      chatInput.focus();
    }

  });

});