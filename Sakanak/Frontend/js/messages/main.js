document.addEventListener("DOMContentLoaded", () => {
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const chatMessages = document.getElementById("chatMessages");
  const searchInput = document.getElementById("conversationSearch");
  const conversationItems = document.querySelectorAll(".conversation-item");

  // Send message
  if (messageForm) {
    messageForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const text = messageInput.value.trim();
      if (!text) return;

      const bubble = document.createElement("div");
      bubble.className = "bubble outgoing";
      bubble.textContent = `You: ${text}`;
      chatMessages.appendChild(bubble);

      messageInput.value = "";
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  }

  // Search conversations
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();

      conversationItems.forEach((item) => {
        const name = item.querySelector(".conv-name")?.textContent.toLowerCase() || "";
        const meta = item.querySelector(".conv-meta")?.textContent.toLowerCase() || "";
        const matches = name.includes(query) || meta.includes(query);
        item.style.display = matches ? "flex" : "none";
      });
    });
  }

  // Switch active conversation (visual only)
  conversationItems.forEach((item) => {
    item.addEventListener("click", () => {
      conversationItems.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");
    });
  });
});