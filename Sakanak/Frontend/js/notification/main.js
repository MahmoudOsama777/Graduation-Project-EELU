document.addEventListener("DOMContentLoaded", () => {
  const notifList = document.getElementById("notifList");
  const newBadge = document.getElementById("newBadge");
  const markAllBtn = document.getElementById("markAllBtn");

  if (!notifList || !newBadge || !markAllBtn) return;

  function updateUnreadCount() {
    const unreadCount = notifList.querySelectorAll(
      '.notif[data-unread="true"]'
    ).length;

    newBadge.textContent = `${unreadCount} unread`;

    if (unreadCount === 0) {
      markAllBtn.disabled = true;
      markAllBtn.style.opacity = "0.55";
      markAllBtn.style.cursor = "default";
    } else {
      markAllBtn.disabled = false;
      markAllBtn.style.opacity = "1";
      markAllBtn.style.cursor = "pointer";
    }
  }

  function markAsRead(card) {
    card.classList.remove("unread");
    card.classList.add("read");
    card.dataset.unread = "false";

    const unreadLabel = card.querySelector(".unread-label");
    if (unreadLabel) unreadLabel.remove();

    const markReadBtn = card.querySelector(".btn-mark-read");
    if (markReadBtn) markReadBtn.remove();
  }

  function showEmptyStateIfNeeded() {
    const remaining = notifList.querySelectorAll(".notif").length;
    if (remaining === 0 && !notifList.querySelector(".empty-state")) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "empty-state";
      emptyMsg.textContent = "No notifications right now.";
      notifList.appendChild(emptyMsg);
    }
  }

  notifList.addEventListener("click", (event) => {
    const markBtn = event.target.closest(".btn-mark-read");
    if (markBtn) {
      const card = markBtn.closest(".notif");
      if (card) {
        markAsRead(card);
        updateUnreadCount();
      }
      return;
    }

    const deleteBtn = event.target.closest(".btn-delete");
    if (deleteBtn) {
      const card = deleteBtn.closest(".notif");
      if (card) {
        card.remove();
        updateUnreadCount();
        showEmptyStateIfNeeded();
      }
    }
  });

  markAllBtn.addEventListener("click", () => {
    const unreadCards = notifList.querySelectorAll(
      '.notif[data-unread="true"]'
    );
    unreadCards.forEach((card) => markAsRead(card));
    updateUnreadCount();
  });

  updateUnreadCount();
});