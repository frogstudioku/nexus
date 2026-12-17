
    // Custom 3D Memoji "Nice~" SVG Illustration matching the screenshot character
    const MEMOJI_NICE_SVG = `
      <svg viewBox="0 0 140 140" class="w-full h-full drop-shadow-md">
        <defs>
          <linearGradient id="sweaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fcd5b5"/>
            <stop offset="100%" stop-color="#e2a77f"/>
          </linearGradient>
        </defs>
        <!-- Shoulders / White Sweater -->
        <path d="M28 128 C28 102, 112 102, 112 128 Z" fill="url(#sweaterGrad)"/>
        <path d="M54 96 L86 96 L82 110 L58 110 Z" fill="#e2e8f0"/>
        <!-- Neck -->
        <rect x="61" y="82" width="18" height="18" rx="8" fill="url(#skinGrad)"/>
        <!-- Face -->
        <rect x="44" y="34" width="52" height="56" rx="26" fill="url(#skinGrad)"/>
        <!-- Ears -->
        <circle cx="43" cy="64" r="6" fill="#eab38c"/>
        <circle cx="97" cy="64" r="6" fill="#eab38c"/>
        <!-- Stylish Spiky Hair -->
        <path d="M42 52 C40 28, 56 18, 70 18 C84 18, 100 28, 98 52 C94 38, 84 34, 70 34 C56 34, 46 38, 42 52 Z" fill="#1e293b"/>
        <path d="M50 24 L56 14 L64 21 L72 12 L80 21 L88 15 L90 25 Z" fill="#0f172a"/>
        <!-- Glasses -->
        <rect x="48" y="53" width="19" height="14" rx="4" fill="rgba(255,255,255,0.25)" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="73" y="53" width="19" height="14" rx="4" fill="rgba(255,255,255,0.25)" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="67" y1="59" x2="73" y2="59" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Eyes -->
        <circle cx="57.5" cy="60" r="2.2" fill="#0f172a"/>
        <circle cx="82.5" cy="60" r="2.2" fill="#0f172a"/>
        <!-- Smile -->
        <path d="M61 73 Q70 81 79 73" fill="none" stroke="#7c2d12" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Shaka / Call-me Hand Gesture -->
        <g transform="translate(22, 68)">
          <rect x="10" y="10" width="18" height="22" rx="8" fill="url(#skinGrad)"/>
          <path d="M12 14 L3 6" stroke="#f5be98" stroke-width="5" stroke-linecap="round"/>
          <path d="M26 26 L36 32" stroke="#f5be98" stroke-width="5" stroke-linecap="round"/>
        </g>
      </svg>
    `;

    // User Profile State (Editable)
    let userProfile = {
      name: "Alex Pratama",
      username: "@alexpratama",
      avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27150%27%20height%3D%27150%27%3E%3Crect%20width%3D%27150%27%20height%3D%27150%27%20fill%3D%27%236366f1%27%2F%3E%3Ctext%20x%3D%2775%27%20y%3D%2775%27%20dy%3D%27.35em%27%20text-anchor%3D%27middle%27%20font-family%3D%27sans-serif%27%20font-size%3D%2756%27%20font-weight%3D%27600%27%20fill%3D%27%23fff%27%3EAP%3C%2Ftext%3E%3C%2Fsvg%3E",
      tempAvatar: ""
    };

    // Nexus Settings State
    let nexusSettings = {
      activeCategory: "akun",
      securityNotif: true,
      twoStepPin: "849201",
      passkeyActive: true,
      phoneNumber: "+62 812-8890-4421",
      lastSeen: "Kontak saya",
      profilePhotoVis: "Semua orang",
      aboutVis: "Kontak saya",
      profileLinkVis: "Semua orang",
      statusVis: "Kontak saya",
      readReceipts: true,
      disappearingTimer: "Mati",
      groupPermission: "Semua orang",
      strictAccountSettings: false,
      bubbleTheme: "emerald",
      e2eBackup: true,
      lastBackupTime: "Hari ini, 09:42",
      messageTone: "Spatial Chime",
      ringtone: "Nexus Horizon",
      vibrate: true,
      notifMessages: true,
      notifGroups: true,
      notifCalls: true,
      autoDownloadCellular: "Foto saja",
      autoDownloadWifi: "Semua media",
      uploadQuality: "Kualitas HD",
      protectIpInCalls: true,
      linkedDevices: [
        { id: "dev-1", name: "Nexus Desktop — macOS Sonoma", status: "Aktif sekarang", icon: "💻" },
        { id: "dev-2", name: "Apple Vision Pro — Spatial OS", status: "Terakhir aktif 14m lalu", icon: "🥽" },
        { id: "dev-3", name: "Google Chrome — Windows 11", status: "Terakhir aktif Kemarin", icon: "🌐" }
      ]
    };

    // Initial Conversations Data
    let conversations = [];

    let activeChatId = "";
    let searchQuery = "";
    let callInterval = null;
    let isCallMuted = false;
    let isCallSpeaker = false;

    // Initialize App
    window.addEventListener("DOMContentLoaded", () => {
      document.getElementById("preview-sticker-nice").innerHTML = MEMOJI_NICE_SVG;
      syncUserProfileUI();
      renderChatList();
      renderActiveChat();
      renderSettingsMenu();
      renderSettingsDetail();
      initWaEmojiPicker();
    });

    // Core Utility Helpers
    function escapeHtml(str) {
      if (typeof str !== "string") return "";
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function getCurrentTimeStr() {
      const now = new Date();
      return now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    }

    let toastTimeout = null;
    function showToast(message) {
      const toast = document.getElementById("toast-box");
      if (!toast) return;
      toast.textContent = message;
      toast.classList.remove("hidden");
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add("hidden");
      }, 2800);
    }

    function initSpatialParallax() {
      // Disabled continuous transform shift so pointer clicks remain 100% accurate
    }

    function switchEnvironment(env) {
      ["living-room", "studio", "evening"].forEach((id) => {
        const el = document.getElementById(`env-${id}`);
        const btn = document.getElementById(`btn-env-${id}`);
        if (el) el.classList.toggle("hidden", id !== env);
        if (btn) {
          if (id === env) {
            btn.classList.add("bg-white/25", "text-white");
            btn.classList.remove("text-white/70");
          } else {
            btn.classList.remove("bg-white/25", "text-white");
            btn.classList.add("text-white/70");
          }
        }
      });
    }

    function minimizeWindowEffect() {
      document.getElementById("main-window").classList.add("hidden");
      document.getElementById("restore-window-btn").classList.remove("hidden");
    }

    function restoreWindowEffect() {
      document.getElementById("main-window").classList.remove("hidden");
      document.getElementById("restore-window-btn").classList.add("hidden");
    }

    function toggleInfoDrawer(forceState) {
      const drawer = document.getElementById("chat-info-drawer");
      if (!drawer) return;
      const show = typeof forceState === "boolean" ? forceState : drawer.classList.contains("hidden");
      drawer.classList.toggle("hidden", !show);
    }

    function clearCurrentChatHistory() {
      const chat = conversations.find((c) => c.id === activeChatId);
      if (!chat) return;
      chat.messages = [];
      renderActiveChat();
      renderChatList();
      toggleInfoDrawer(false);
      showToast("Riwayat obrolan dibersihkan");
    }

    function toggleNewChatModal(show) {
      const modal = document.getElementById("new-chat-modal");
      if (modal) modal.classList.toggle("hidden", !show);
    }

    function createNewConversation() {
      const nameInput = document.getElementById("new-chat-name");
      const msgInput = document.getElementById("new-chat-msg");
      const name = nameInput.value.trim();
      const firstMsg = msgInput.value.trim() || "Halo! Senang terhubung di Nexus.";
      if (!name) {
        showToast("Masukkan nama kontak atau grup");
        return;
      }

      const newId = "chat-" + Date.now();
      const timeStr = getCurrentTimeStr();
      conversations.unshift({
        id: newId,
        name,
        subtitle: "Kontak Baru Nexus",
        avatar: `data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27150%27%20height%3D%27150%27%3E%3Crect%20width%3D%27150%27%20height%3D%27150%27%20fill%3D%27%2352525b%27%2F%3E%3Ctext%20x%3D%2775%27%20y%3D%2775%27%20dy%3D%27.35em%27%20text-anchor%3D%27middle%27%20font-family%3D%27sans-serif%27%20font-size%3D%2756%27%20font-weight%3D%27600%27%20fill%3D%27%23fff%27%3E${encodeURIComponent(name[0].toUpperCase())}%3C%2Ftext%3E%3C%2Fsvg%3E`,
        time: timeStr,
        unread: 0,
        isGroup: name.toLowerCase().includes("tim") || name.toLowerCase().includes("grup"),
        status: "Online • Spatial Audio Siap",
        messages: [{ id: Date.now(), sender: "me", type: "text", text: firstMsg, time: timeStr }],
        autoReplies: ["Halo! Terima kasih sudah menghubungi saya di Nexus."]
      });

      nameInput.value = "";
      msgInput.value = "";
      toggleNewChatModal(false);
      selectChat(newId);
      showToast(`Obrolan dengan ${name} dibuat`);
    }

    // Voice Call Overlay Handlers
    function openVoiceCallOverlay() {
      const modal = document.getElementById("voice-call-modal");
      const timerEl = document.getElementById("call-timer");
      modal.classList.remove("hidden");
      timerEl.textContent = "Memanggil...";
      isCallMuted = false;
      isCallSpeaker = false;

      let seconds = 0;
      clearInterval(callInterval);
      setTimeout(() => {
        if (modal.classList.contains("hidden")) return;
        callInterval = setInterval(() => {
          seconds++;
          const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
          const secs = String(seconds % 60).padStart(2, "0");
          timerEl.textContent = `${mins}:${secs} • Spatial Audio HD`;
        }, 1000);
      }, 1400);
    }

    function closeVoiceCallOverlay() {
      clearInterval(callInterval);
      document.getElementById("voice-call-modal").classList.add("hidden");
      showToast("Panggilan suara diakhiri");
    }

    function toggleCallMute() {
      isCallMuted = !isCallMuted;
      const btn = document.getElementById("call-mute-btn");
      btn.classList.toggle("bg-red-500/40", isCallMuted);
      showToast(isCallMuted ? "Mikrofon dibisukan" : "Mikrofon aktif");
    }

    function toggleCallSpeaker() {
      isCallSpeaker = !isCallSpeaker;
      const btn = document.getElementById("call-speaker-btn");
      btn.classList.toggle("bg-emerald-500/40", isCallSpeaker);
      showToast(isCallSpeaker ? "Speaker Spasial aktif" : "Audio standar");
    }

    // Additional Settings Interactive Actions
    function promptChangePin() {
      const newPin = String(Math.floor(100000 + Math.random() * 900000));
      nexusSettings.twoStepPin = newPin;
      renderSettingsDetail();
      showToast(`PIN Verifikasi Dua Langkah diperbarui: ${newPin}`);
    }

    function runManualBackup() {
      nexusSettings.lastBackupTime = `Hari ini, ${getCurrentTimeStr()}`;
      renderSettingsDetail();
      showToast("Pencadangan terenkripsi selesai!");
    }

    function addSimulatedLinkedDevice() {
      nexusSettings.linkedDevices.push({
        id: "dev-" + Date.now(),
        name: "iPad Pro M4 — Nexus Companion",
        status: "Baru saja ditautkan",
        icon: "📱"
      });
      renderSettingsDetail();
      showToast("Perangkat pendamping baru berhasil ditautkan");
    }

    function removeLinkedDevice(devId) {
      nexusSettings.linkedDevices = nexusSettings.linkedDevices.filter((d) => d.id !== devId);
      renderSettingsDetail();
      showToast("Sesi perangkat dikeluarkan");
    }

    function sendSupportTicket() {
      const input = document.getElementById("support-msg-input");
      if (!input || !input.value.trim()) {
        showToast("Tulis pesan dukungan terlebih dahulu");
        return;
      }
      input.value = "";
      showToast("Pesan terkirim ke tim dukungan Nexus!");
    }

    // Sync User Profile across Dock, Settings, and Chat Bubbles
    function syncUserProfileUI() {
      document.getElementById("dock-user-avatar").src = userProfile.avatar;
      const settingsAvatar = document.getElementById("settings-user-avatar");
      if (settingsAvatar) settingsAvatar.src = userProfile.avatar;
      const settingsName = document.getElementById("settings-user-name");
      if (settingsName) settingsName.textContent = userProfile.name;
      const settingsUsername = document.getElementById("settings-user-username");
      if (settingsUsername) settingsUsername.textContent = userProfile.username;
    }

    // Edit Profile Modal Handlers
    function openEditProfileModal() {
      userProfile.tempAvatar = userProfile.avatar;
      document.getElementById("edit-avatar-preview").src = userProfile.avatar;
      document.getElementById("edit-profile-name").value = userProfile.name;
      document.getElementById("edit-profile-username").value = userProfile.username;
      document.getElementById("edit-profile-modal").classList.remove("hidden");
    }

    function closeEditProfileModal() {
      document.getElementById("edit-profile-modal").classList.add("hidden");
    }

    function selectPresetAvatar(url) {
      userProfile.tempAvatar = url;
      document.getElementById("edit-avatar-preview").src = url;
    }

    function handleAvatarFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        userProfile.tempAvatar = e.target.result;
        document.getElementById("edit-avatar-preview").src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function saveProfileChanges() {
      const newName = document.getElementById("edit-profile-name").value.trim();
      let newUsername = document.getElementById("edit-profile-username").value.trim();

      if (!newName) {
        showToast("Nama tampilan tidak boleh kosong");
        return;
      }
      if (!newUsername) newUsername = "@user";
      if (!newUsername.startsWith("@")) newUsername = "@" + newUsername;

      userProfile.name = newName;
      userProfile.username = newUsername;
      userProfile.avatar = userProfile.tempAvatar || userProfile.avatar;

      syncUserProfileUI();
      renderActiveChat();
      closeEditProfileModal();
      showToast(`Profil diperbarui: ${userProfile.name} (${userProfile.username})`);
    }

    // Render Left Sidebar Chat List
    function renderChatList() {
      const container = document.getElementById("chat-list-container");
      const filtered = conversations.filter((c) => {
        const lastMsg = c.messages[c.messages.length - 1];
        const previewText = lastMsg
          ? lastMsg.type === "sticker"
            ? `[Stiker ${lastMsg.label}]`
            : lastMsg.text
          : "";
        return (
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          previewText.toLowerCase().includes(searchQuery.toLowerCase())
        );
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="text-center py-10 text-white/50 text-xs">
            Tidak ada obrolan yang cocok dengan "${escapeHtml(searchQuery)}"
          </div>
        `;
        return;
      }

      container.innerHTML = filtered
        .map((chat) => {
          const isActive = chat.id === activeChatId;
          const lastMsg = chat.messages[chat.messages.length - 1];
          let preview = "Belum ada pesan";
          if (lastMsg) {
            if (lastMsg.type === "sticker") {
              preview = `[Stiker] ${lastMsg.label}`;
            } else if (lastMsg.type === "attachment") {
              preview = `[Berkas] ${lastMsg.fileName}`;
            } else {
              preview = escapeHtml(lastMsg.text);
            }
          }

          return `
            <div
              onclick="selectChat('${chat.id}')"
              class="vision-chat-row ${isActive ? "active-chat" : ""} flex items-center gap-3 p-2.5 rounded-[18px] cursor-pointer relative"
            >
              <!-- Rounded Square Avatar (border-radius: 11px) -->
              <div class="relative shrink-0">
                <img
                  src="${chat.avatar}"
                  alt="${chat.name}"
                  onerror="this.src='data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27150%27%20height%3D%27150%27%3E%3Crect%20width%3D%27150%27%20height%3D%27150%27%20fill%3D%27%2352525b%27%2F%3E%3Ctext%20x%3D%2775%27%20y%3D%2775%27%20dy%3D%27.35em%27%20text-anchor%3D%27middle%27%20font-family%3D%27sans-serif%27%20font-size%3D%2756%27%20font-weight%3D%27600%27%20fill%3D%27%23fff%27%3E${encodeURIComponent(chat.name[0])}%3C%2Ftext%3E%3C%2Fsvg%3E'"
                  class="w-11 h-11 rounded-[11px] object-cover border border-white/20 shadow-sm"
                />
                ${
                  chat.unread > 0
                    ? `<span class="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#fa5151] text-white text-[10px] font-bold flex items-center justify-center shadow-md">${chat.unread}</span>`
                    : ""
                }
              </div>

              <!-- Name & Preview -->
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-[14px] font-medium text-white truncate">${chat.name}</h3>
                  <span class="text-[11px] text-white/50 shrink-0">${chat.time}</span>
                </div>
                <p class="text-[12px] text-white/60 truncate mt-0.5">${preview}</p>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Select Conversation
    function selectChat(chatId) {
      activeChatId = chatId;
      const chat = conversations.find((c) => c.id === chatId);
      if (chat) {
        chat.unread = 0;
      }
      renderChatList();
      renderActiveChat();
      toggleStickerPopover(false);
    }

    // Render Right Conversation Messages
    function renderActiveChat() {
      const chat = conversations.find((c) => c.id === activeChatId);
      if (!chat) return;

      document.getElementById("active-chat-name").textContent = chat.name;
      document.getElementById("active-chat-status").innerHTML = `
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        <span>${chat.status}</span>
      `;

      const groupBadge = document.getElementById("active-chat-badge");
      if (chat.isGroup) {
        groupBadge.classList.remove("hidden");
      } else {
        groupBadge.classList.add("hidden");
      }

      // Update Drawer & Call Modal Metadata
      document.getElementById("drawer-avatar").src = chat.avatar;
      document.getElementById("drawer-name").textContent = chat.name;
      document.getElementById("drawer-subtitle").textContent = chat.subtitle;
      document.getElementById("call-avatar").src = chat.avatar;
      document.getElementById("call-name").textContent = chat.name;

      const feed = document.getElementById("message-feed");
      const outgoingClass =
        nexusSettings.bubbleTheme === "blue"
          ? "bubble-outgoing-blue"
          : nexusSettings.bubbleTheme === "purple"
          ? "bubble-outgoing-purple"
          : "bubble-outgoing";

      feed.innerHTML = chat.messages
        .map((msg) => {
          const isMe = msg.sender === "me";
          const avatarUrl = isMe ? userProfile.avatar : chat.avatar;

          let bubbleContent = "";
          if (msg.type === "sticker") {
            const visual =
              msg.stickerId === "nice"
                ? `<div class="w-24 h-24 mx-auto">${MEMOJI_NICE_SVG}</div>`
                : `<div class="text-5xl py-2">${getStickerEmoji(msg.stickerId)}</div>`;

            bubbleContent = `
              <div class="sticker-card rounded-[20px] p-3.5 text-center min-w-[126px] animate-pop-in">
                ${visual}
                <div class="mt-1.5 text-xs font-medium text-white/90 tracking-wide">${msg.label}</div>
              </div>
            `;
          } else if (msg.type === "attachment") {
            bubbleContent = `
              <div class="${isMe ? outgoingClass : "bubble-incoming"} rounded-[18px] p-3 max-w-[260px] animate-pop-in cursor-pointer" data-file="${msg.fileId}">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    📄
                  </div>
                  <div class="min-w-0">
                    <p class="text-xs font-semibold truncate">${msg.fileName}</p>
                    <p class="text-[10px] text-white/75">${msg.fileSize} • ketuk untuk unduh</p>
                  </div>
                </div>
              </div>
            `;
          } else {
            bubbleContent = `
              <div class="${
                isMe ? `${outgoingClass} text-white` : "bubble-incoming text-white"
              } px-4 py-2.5 rounded-[16px] max-w-[72%] text-[14px] leading-relaxed shadow-sm animate-pop-in">
                ${escapeHtml(msg.text)}
              </div>
            `;
          }

          if (isMe) {
            return `
              <div class="flex items-start justify-end gap-3">
                ${bubbleContent}
                <img
                  src="${avatarUrl}"
                  alt="Me"
                  onerror="this.src='data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27150%27%20height%3D%27150%27%3E%3Crect%20width%3D%27150%27%20height%3D%27150%27%20fill%3D%27%234b5563%27%2F%3E%3Ctext%20x%3D%2775%27%20y%3D%2775%27%20dy%3D%27.35em%27%20text-anchor%3D%27middle%27%20font-family%3D%27sans-serif%27%20font-size%3D%2756%27%20font-weight%3D%27600%27%20fill%3D%27%23fff%27%3EMe%3C%2Ftext%3E%3C%2Fsvg%3E'"
                  class="w-9 h-9 rounded-[10px] object-cover border border-white/25 shrink-0 mt-0.5"
                />
              </div>
            `;
          } else {
            return `
              <div class="flex items-start gap-3">
                <img
                  src="${avatarUrl}"
                  alt="${chat.name}"
                  onerror="this.src='data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27150%27%20height%3D%27150%27%3E%3Crect%20width%3D%27150%27%20height%3D%27150%27%20fill%3D%27%2352525b%27%2F%3E%3Ctext%20x%3D%2775%27%20y%3D%2775%27%20dy%3D%27.35em%27%20text-anchor%3D%27middle%27%20font-family%3D%27sans-serif%27%20font-size%3D%2756%27%20font-weight%3D%27600%27%20fill%3D%27%23fff%27%3E${encodeURIComponent(chat.name[0])}%3C%2Ftext%3E%3C%2Fsvg%3E'"
                  class="w-9 h-9 rounded-[10px] object-cover border border-white/25 shrink-0 mt-0.5"
                />
                <div class="flex flex-col items-start max-w-[78%]">
                  ${chat.isGroup && msg.senderName ? `<span class="text-[11px] text-white/60 mb-1 ml-1">${msg.senderName}</span>` : ""}
                  ${bubbleContent}
                </div>
              </div>
            `;
          }
        })
        .join("");

      feed.scrollTop = feed.scrollHeight;
    }

    // Search & Filter Helpers
    function filterChats(query) {
      searchQuery = query;
      const clearBtn = document.getElementById("clear-search-btn");
      if (clearBtn) {
        clearBtn.classList.toggle("hidden", !query);
      }
      renderChatList();
    }

    function clearSearch() {
      const input = document.getElementById("search-input");
      if (input) input.value = "";
      filterChats("");
    }

    // Messaging & Stickers Helpers
    function handleMessageKeydown(event) {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        handleSendMessage();
      }
    }

    function handleSendMessage() {
      const input = document.getElementById("message-input");
      const text = input.value.trim();
      if (!text) return;

      const chat = conversations.find((c) => c.id === activeChatId);
      if (!chat) return;

      const timeStr = getCurrentTimeStr();
      chat.messages.push({
        id: Date.now(),
        sender: "me",
        type: "text",
        text,
        time: timeStr
      });
      chat.time = timeStr;
      input.value = "";

      renderActiveChat();
      renderChatList();
      triggerSimulatedReply(chat);
    }

    function sendSticker(stickerId, label) {
      const chat = conversations.find((c) => c.id === activeChatId);
      if (!chat) return;

      const timeStr = getCurrentTimeStr();
      chat.messages.push({
        id: Date.now(),
        sender: "me",
        type: "sticker",
        stickerId,
        label,
        time: timeStr
      });
      chat.time = timeStr;

      toggleStickerPopover(false);
      renderActiveChat();
      renderChatList();
      triggerSimulatedReply(chat);
    }

    function sendSimulatedAttachment() {
      const chat = conversations.find((c) => c.id === activeChatId);
      if (!chat) return;

      const timeStr = getCurrentTimeStr();
      chat.messages.push({
        id: Date.now(),
        sender: "me",
        type: "attachment",
        fileName: "Nexus_Spatial_Scene.usdz",
        fileSize: "14.2 MB",
        time: timeStr
      });
      chat.time = timeStr;

      renderActiveChat();
      renderChatList();
      showToast("Berkas spasial terkirim");
      triggerSimulatedReply(chat);
    }

    function triggerSimulatedReply(chat) {
      const indicator = document.getElementById("typing-indicator");
      const typingName = document.getElementById("typing-name");
      if (typingName) typingName.textContent = chat.name;
      if (indicator) indicator.classList.remove("hidden");

      setTimeout(() => {
        if (indicator) indicator.classList.add("hidden");
        const replies = chat.autoReplies || ["Siap, pesan sudah diterima!"];
        const replyText = replies[Math.floor(Math.random() * replies.length)];
        const timeStr = getCurrentTimeStr();

        chat.messages.push({
          id: Date.now() + 1,
          sender: "them",
          senderName: chat.isGroup ? "Anggota" : undefined,
          type: "text",
          text: replyText,
          time: timeStr
        });
        chat.time = timeStr;

        if (activeChatId === chat.id) {
          renderActiveChat();
        } else {
          chat.unread = (chat.unread || 0) + 1;
        }
        renderChatList();
      }, 1100);
    }

    function getStickerEmoji(id) {
      const map = {
        cool: "😎",
        coffee: "☕",
        vision: "🥽",
        party: "🎉",
        heart: "🫶"
      };
      return map[id] || "✨";
    }

    function toggleStickerPopover(forceState) {
      const popover = document.getElementById("sticker-popover");
      const show = typeof forceState === "boolean" ? forceState : popover.classList.contains("hidden");
      popover.classList.toggle("hidden", !show);
    }

    function switchStickerTab(tab) {
      const memojiGrid = document.getElementById("memoji-grid");
      const emojiPanel = document.getElementById("emoji-picker-panel");
      const tabMemoji = document.getElementById("tab-memoji");
      const tabEmoji = document.getElementById("tab-emoji");

      if (tab === "memoji") {
        memojiGrid.classList.remove("hidden");
        emojiPanel.classList.add("hidden");
        tabMemoji.classList.add("bg-white/25", "text-white");
        tabMemoji.classList.remove("text-white/70");
        tabEmoji.classList.remove("bg-white/25", "text-white");
        tabEmoji.classList.add("text-white/70");
      } else {
        memojiGrid.classList.add("hidden");
        emojiPanel.classList.remove("hidden");
        tabEmoji.classList.add("bg-white/25", "text-white");
        tabEmoji.classList.remove("text-white/70");
        tabMemoji.classList.remove("bg-white/25", "text-white");
        tabMemoji.classList.add("text-white/70");
      }
    }

    function insertEmoji(emoji) {
      const input = document.getElementById("message-input");
      if (!input) return;
      input.value += emoji;
      input.focus();

      // Update recent emojis
      waEmojiState.recent = [emoji, ...waEmojiState.recent.filter((e) => e !== emoji)].slice(0, 24);
      if (waEmojiState.activeCategory === "recent") {
        renderWaEmojis();
      }
    }

    function insertEmoji(emoji) {
      const input = document.getElementById("message-input");
      input.value += emoji;
      input.focus();
    }

    // Dock Tab Switching (Handles Chats vs Settings View)
    function switchDockTab(tabName, btnEl) {
      document.querySelectorAll(".dock-nav-btn").forEach((btn) => {
        btn.classList.remove("bg-white", "text-[#2e2a27]", "shadow-[0_4px_15px_rgba(255,255,255,0.35)]");
        btn.classList.add("vision-hover-btn", "text-white/85");
      });

      if (btnEl) {
        btnEl.classList.remove("vision-hover-btn", "text-white/85");
        btnEl.classList.add("bg-white", "text-[#2e2a27]", "shadow-[0_4px_15px_rgba(255,255,255,0.35)]");
      }

      const chatView = document.getElementById("chat-workspace-view");
      const settingsView = document.getElementById("settings-workspace-view");
      const banner = document.getElementById("dock-context-banner");
      const label = document.getElementById("dock-context-label");

      if (tabName === "settings") {
        chatView.classList.add("hidden");
        settingsView.classList.remove("hidden");
        settingsView.classList.add("flex");
        syncUserProfileUI();
        renderSettingsMenu();
        renderSettingsDetail();
        return;
      } else {
        settingsView.classList.add("hidden");
        settingsView.classList.remove("flex");
        chatView.classList.remove("hidden");
      }

      const labels = {
        chats: "",
        contacts: "Direktori Kontak Nexus",
        moments: "Momen & Ruang 3D",
        files: "Berkas & Mini Program"
      };

      if (tabName === "chats") {
        banner.classList.add("hidden");
      } else {
        label.textContent = labels[tabName] || "Menu";
        banner.classList.remove("hidden");
        showToast(`Beralih ke ${labels[tabName]}`);
      }
    }

    // 7 MAIN SETTINGS CATEGORIES CONFIGURATION
    const SETTINGS_CATEGORIES = [
      {
        id: "akun",
        title: "Akun",
        desc: "Notifikasi keamanan, verifikasi dua langkah, passkey, ganti nomor & info akun",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg>`
      },
      {
        id: "privasi",
        title: "Privasi",
        desc: "Terakhir dilihat, foto profil, status, laporan dibaca, blokir & Akun Ketat",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>`
      },
      {
        id: "chat",
        title: "Chat",
        desc: "Tema & wallpaper, riwayat obrolan, ekspor chat & cadangan terenkripsi E2E",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>`
      },
      {
        id: "notifikasi",
        title: "Notifikasi",
        desc: "Nada dering, getar, serta notifikasi pesan, grup & panggilan suara",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>`
      },
      {
        id: "penyimpanan",
        title: "Penyimpanan dan data",
        desc: "Kelola ruang, unduh media otomatis, kualitas HD & perlindungan IP panggilan",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" /></svg>`
      },
      {
        id: "perangkat",
        title: "Perangkat tertaut",
        desc: "Kelola sesi Nexus Web, desktop, atau perangkat pendamping yang aktif",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" /></svg>`
      },
      {
        id: "bantuan",
        title: "Bantuan",
        desc: "Pusat Bantuan, hubungi dukungan & informasi kebijakan/lisensi Nexus",
        icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>`
      }
    ];

    function renderSettingsMenu() {
      const container = document.getElementById("settings-menu-list");
      if (!container) return;

      container.innerHTML = SETTINGS_CATEGORIES.map((cat) => {
        const isActive = nexusSettings.activeCategory === cat.id;
        return `
          <button
            onclick="selectSettingsCategory('${cat.id}')"
            class="w-full vision-chat-row ${isActive ? "active-chat" : ""} flex items-center gap-3 p-3 rounded-[18px] text-left"
          >
            <div class="w-9 h-9 rounded-xl ${isActive ? "bg-emerald-400 text-[#1d2821]" : "bg-white/15 text-white"} flex items-center justify-center shrink-0 transition">
              ${cat.icon}
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-[13.5px] font-medium text-white truncate">${cat.title}</div>
              <div class="text-[11px] text-white/55 truncate">${cat.desc}</div>
            </div>
          </button>
        `;
      }).join("");
    }

    function selectSettingsCategory(catId) {
      nexusSettings.activeCategory = catId;
      renderSettingsMenu();
      renderSettingsDetail();
    }

    function toggleSettingBool(key, label) {
      nexusSettings[key] = !nexusSettings[key];
      renderSettingsDetail();
      showToast(`${label}: ${nexusSettings[key] ? "Aktif" : "Nonaktif"}`);
    }

    function updateSettingValue(key, value, label) {
      nexusSettings[key] = value;
      if (key === "bubbleTheme") renderActiveChat();
      renderSettingsDetail();
      showToast(`${label} diperbarui menjadi ${value}`);
    }

    function renderSettingsDetail() {
      const cat = SETTINGS_CATEGORIES.find((c) => c.id === nexusSettings.activeCategory) || SETTINGS_CATEGORIES[0];
      document.getElementById("settings-detail-icon").innerHTML = cat.icon;
      document.getElementById("settings-detail-title").textContent = cat.title;
      document.getElementById("settings-detail-desc").textContent = cat.desc;

      const content = document.getElementById("settings-detail-content");

      if (cat.id === "akun") {
        content.innerHTML = `
          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Notifikasi Keamanan</h4>
              <p class="text-xs text-white/60 mt-0.5">Terima peringatan saat kode keamanan kontak berubah</p>
            </div>
            <input type="checkbox" ${nexusSettings.securityNotif ? "checked" : ""} onchange="toggleSettingBool('securityNotif', 'Notifikasi keamanan')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between gap-4">
            <div>
              <h4 class="text-sm font-medium">Verifikasi Dua Langkah (PIN 6 Digit)</h4>
              <p class="text-xs text-white/60 mt-0.5">Aktif • PIN saat ini: <span class="font-mono text-emerald-300">••••${nexusSettings.twoStepPin.slice(-2)}</span></p>
            </div>
            <button onclick="promptChangePin()" class="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-medium transition">Ubah PIN</button>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Kunci Sandi (Passkey)</h4>
              <p class="text-xs text-white/60 mt-0.5">Masuk aman menggunakan Optic ID / Touch ID di perangkat ini</p>
            </div>
            <input type="checkbox" ${nexusSettings.passkeyActive ? "checked" : ""} onchange="toggleSettingBool('passkeyActive', 'Passkey Biometrik')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Info Akun</h4>
              <p class="text-xs text-white/60 mt-0.5">Minta laporan informasi & pengaturan akun Nexus Anda</p>
            </div>
            <button onclick="showToast('Laporan info akun sedang disiapkan')" class="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-medium transition">Minta Laporan</button>
          </div>

          <div class="p-4 rounded-2xl bg-red-500/15 border border-red-400/30 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium text-red-200">Hapus Akun Saya</h4>
              <p class="text-xs text-red-200/70 mt-0.5">Menghapus akun, riwayat pesan, dan cadangan secara permanen</p>
            </div>
            <button onclick="showToast('Konfirmasi keamanan diperlukan untuk menghapus akun')" class="px-3.5 py-1.5 rounded-full bg-red-500/30 hover:bg-red-500/45 text-red-100 text-xs font-medium transition">Hapus Akun</button>
          </div>
        `;
      } else if (cat.id === "privasi") {
        content.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Terakhir Dilihat & Online</label>
              <select onchange="updateSettingValue('lastSeen', this.value, 'Terakhir dilihat')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.lastSeen === "Semua orang" ? "selected" : ""}>Semua orang</option>
                <option ${nexusSettings.lastSeen === "Kontak saya" ? "selected" : ""}>Kontak saya</option>
                <option ${nexusSettings.lastSeen === "Tidak ada" ? "selected" : ""}>Tidak ada</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Foto Profil</label>
              <select onchange="updateSettingValue('profilePhotoVis', this.value, 'Privasi foto profil')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.profilePhotoVis === "Semua orang" ? "selected" : ""}>Semua orang</option>
                <option ${nexusSettings.profilePhotoVis === "Kontak saya" ? "selected" : ""}>Kontak saya</option>
                <option ${nexusSettings.profilePhotoVis === "Tidak ada" ? "selected" : ""}>Tidak ada</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Info Tentang</label>
              <select onchange="updateSettingValue('aboutVis', this.value, 'Privasi info Tentang')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.aboutVis === "Semua orang" ? "selected" : ""}>Semua orang</option>
                <option ${nexusSettings.aboutVis === "Kontak saya" ? "selected" : ""}>Kontak saya</option>
                <option ${nexusSettings.aboutVis === "Tidak ada" ? "selected" : ""}>Tidak ada</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Tautan Profil & Status</label>
              <select onchange="updateSettingValue('statusVis', this.value, 'Privasi status')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.statusVis === "Semua orang" ? "selected" : ""}>Semua orang</option>
                <option ${nexusSettings.statusVis === "Kontak saya" ? "selected" : ""}>Kontak saya</option>
                <option ${nexusSettings.statusVis === "Hanya bagikan dengan..." ? "selected" : ""}>Hanya bagikan dengan...</option>
              </select>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Laporan Dibaca (Read Receipts)</h4>
              <p class="text-xs text-white/60 mt-0.5">Jika dimatikan, Anda tidak dapat melihat laporan dibaca orang lain</p>
            </div>
            <input type="checkbox" ${nexusSettings.readReceipts ? "checked" : ""} onchange="toggleSettingBool('readReceipts', 'Laporan dibaca')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Timer Pesan Sementara Default</label>
              <select onchange="updateSettingValue('disappearingTimer', this.value, 'Pesan sementara')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.disappearingTimer === "Mati" ? "selected" : ""}>Mati</option>
                <option ${nexusSettings.disappearingTimer === "24 Jam" ? "selected" : ""}>24 Jam</option>
                <option ${nexusSettings.disappearingTimer === "7 Hari" ? "selected" : ""}>7 Hari</option>
                <option ${nexusSettings.disappearingTimer === "90 Hari" ? "selected" : ""}>90 Hari</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Izin Penambahan Grup</label>
              <select onchange="updateSettingValue('groupPermission', this.value, 'Izin grup')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.groupPermission === "Semua orang" ? "selected" : ""}>Semua orang</option>
                <option ${nexusSettings.groupPermission === "Kontak saya" ? "selected" : ""}>Kontak saya</option>
              </select>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Daftar Blokir & Kunci Chat</h4>
              <p class="text-xs text-white/60 mt-0.5">2 kontak diblokir • 1 obrolan dikunci dengan Optic ID</p>
            </div>
            <button onclick="showToast('Membuka kelola daftar blokir & kunci chat')" class="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-medium transition">Kelola</button>
          </div>

          <div class="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-between">
            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-sm font-medium text-amber-200">Pengaturan Akun Ketat (Lanjutan)</h4>
                <span class="px-2 py-0.5 text-[10px] rounded-full bg-amber-400/20 text-amber-200">Proteksi Ekstra</span>
              </div>
              <p class="text-xs text-amber-100/75 mt-0.5">Membatasi lampiran & media otomatis dari nomor tak dikenal</p>
            </div>
            <input type="checkbox" ${nexusSettings.strictAccountSettings ? "checked" : ""} onchange="toggleSettingBool('strictAccountSettings', 'Pengaturan Akun Ketat')" class="accent-amber-400 w-5 h-5 cursor-pointer" />
          </div>
        `;
      } else if (cat.id === "chat") {
        content.innerHTML = `
          <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
            <h4 class="text-sm font-medium mb-1">Tampilan Tema Gelembung & Wallpaper Ruang</h4>
            <p class="text-xs text-white/60 mb-3">Pilih warna aksen gelembung pesan keluar Anda</p>
            <div class="flex flex-wrap gap-2.5">
              <button onclick="updateSettingValue('bubbleTheme', 'emerald', 'Tema gelembung')" class="px-4 py-2 rounded-full text-xs font-medium ${nexusSettings.bubbleTheme === "emerald" ? "bg-[#2ed158] text-white shadow-lg" : "bg-white/15 text-white/80"}">Nexus Emerald</button>
              <button onclick="updateSettingValue('bubbleTheme', 'blue', 'Tema gelembung')" class="px-4 py-2 rounded-full text-xs font-medium ${nexusSettings.bubbleTheme === "blue" ? "bg-blue-500 text-white shadow-lg" : "bg-white/15 text-white/80"}">Spatial Blue</button>
              <button onclick="updateSettingValue('bubbleTheme', 'purple', 'Tema gelembung')" class="px-4 py-2 rounded-full text-xs font-medium ${nexusSettings.bubbleTheme === "purple" ? "bg-purple-500 text-white shadow-lg" : "bg-white/15 text-white/80"}">Nebula Purple</button>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-medium">Pencadangan Obrolan Cloud</h4>
                <p class="text-xs text-white/60 mt-0.5">Cadangan terakhir: ${nexusSettings.lastBackupTime}</p>
              </div>
              <button onclick="runManualBackup()" class="px-4 py-1.5 rounded-full bg-[#2ed158] hover:bg-[#27bd4e] text-xs font-semibold text-white shadow transition">Cadangkan Sekarang</button>
            </div>
            <div class="pt-3 border-t border-white/10 flex items-center justify-between">
              <div>
                <h5 class="text-xs font-medium">Cadangan Terenkripsi End-to-End</h5>
                <p class="text-[11px] text-white/55">Lindungi cadangan di cloud dengan kunci enkripsi 64-digit</p>
              </div>
              <input type="checkbox" ${nexusSettings.e2eBackup ? "checked" : ""} onchange="toggleSettingBool('e2eBackup', 'Cadangan terenkripsi E2E')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Riwayat & Ekspor Chat</h4>
              <p class="text-xs text-white/60 mt-0.5">Ekspor seluruh transkrip obrolan dan media ke arsip ZIP</p>
            </div>
            <button onclick="showToast('Mengekspor riwayat obrolan Nexus...')" class="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-medium transition">Ekspor Chat</button>
          </div>
        `;
      } else if (cat.id === "notifikasi") {
        content.innerHTML = `
          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Notifikasi Pesan Pribadi</h4>
              <p class="text-xs text-white/60 mt-0.5">Tampilkan pratinjau pesan masuk di ruang spasial</p>
            </div>
            <input type="checkbox" ${nexusSettings.notifMessages ? "checked" : ""} onchange="toggleSettingBool('notifMessages', 'Notifikasi pesan')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Notifikasi Grup & Sebutan</h4>
              <p class="text-xs text-white/60 mt-0.5">Bunyikan nada khusus saat nama Anda disebut di grup</p>
            </div>
            <input type="checkbox" ${nexusSettings.notifGroups ? "checked" : ""} onchange="toggleSettingBool('notifGroups', 'Notifikasi grup')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Nada Pesan</label>
              <select onchange="updateSettingValue('messageTone', this.value, 'Nada pesan')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.messageTone === "Spatial Chime" ? "selected" : ""}>Spatial Chime</option>
                <option ${nexusSettings.messageTone === "Glass Drop" ? "selected" : ""}>Glass Drop</option>
                <option ${nexusSettings.messageTone === "Aurora Pulse" ? "selected" : ""}>Aurora Pulse</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Nada Dering Panggilan Suara</label>
              <select onchange="updateSettingValue('ringtone', this.value, 'Nada dering panggilan')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.ringtone === "Nexus Horizon" ? "selected" : ""}>Nexus Horizon</option>
                <option ${nexusSettings.ringtone === "Crystal Echo" ? "selected" : ""}>Crystal Echo</option>
                <option ${nexusSettings.ringtone === "Classic Bell" ? "selected" : ""}>Classic Bell</option>
              </select>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Getar & Umpan Balik Haptik</h4>
              <p class="text-xs text-white/60 mt-0.5">Aktifkan getaran lembut untuk panggilan & pesan baru</p>
            </div>
            <input type="checkbox" ${nexusSettings.vibrate ? "checked" : ""} onchange="toggleSettingBool('vibrate', 'Getar & haptik')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>
        `;
      } else if (cat.id === "penyimpanan") {
        content.innerHTML = `
          <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
            <div class="flex items-center justify-between mb-2">
              <h4 class="text-sm font-medium">Pemakaian Ruang Penyimpanan Nexus</h4>
              <span class="text-xs font-semibold text-emerald-300">2.4 GB terpakai</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-black/30 overflow-hidden flex">
              <div class="bg-emerald-400 h-full" style="width: 48%"></div>
              <div class="bg-sky-400 h-full" style="width: 27%"></div>
              <div class="bg-amber-400 h-full" style="width: 15%"></div>
            </div>
            <div class="flex items-center gap-4 mt-2.5 text-[11px] text-white/65">
              <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400"></span>Media 3D (1.2 GB)</span>
              <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-sky-400"></span>Berkas (780 MB)</span>
              <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-amber-400"></span>Cache (420 MB)</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Unduh Otomatis (Data Seluler)</label>
              <select onchange="updateSettingValue('autoDownloadCellular', this.value, 'Unduh otomatis seluler')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.autoDownloadCellular === "Foto saja" ? "selected" : ""}>Foto saja</option>
                <option ${nexusSettings.autoDownloadCellular === "Semua media" ? "selected" : ""}>Semua media</option>
                <option ${nexusSettings.autoDownloadCellular === "Tidak pernah" ? "selected" : ""}>Tidak pernah</option>
              </select>
            </div>
            <div class="p-4 rounded-2xl bg-white/10 border border-white/15">
              <label class="block text-xs text-white/60 mb-1">Kualitas Unggahan Media</label>
              <select onchange="updateSettingValue('uploadQuality', this.value, 'Kualitas unggahan media')" class="w-full bg-black/30 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none">
                <option ${nexusSettings.uploadQuality === "Kualitas HD" ? "selected" : ""}>Kualitas HD</option>
                <option ${nexusSettings.uploadQuality === "Kualitas Standar" ? "selected" : ""}>Kualitas Standar</option>
              </select>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Lindungi Alamat IP dalam Panggilan</h4>
              <p class="text-xs text-white/60 mt-0.5">Teruskan panggilan suara melalui server relai Nexus demi privasi lokasi</p>
            </div>
            <input type="checkbox" ${nexusSettings.protectIpInCalls ? "checked" : ""} onchange="toggleSettingBool('protectIpInCalls', 'Perlindungan alamat IP panggilan')" class="accent-emerald-400 w-5 h-5 cursor-pointer" />
          </div>
        `;
      } else if (cat.id === "perangkat") {
        content.innerHTML = `
          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium">Gunakan Nexus di Perangkat Lain</h4>
              <p class="text-xs text-white/60 mt-0.5">Tautkan hingga 4 perangkat pendamping secara bersamaan</p>
            </div>
            <button onclick="addSimulatedLinkedDevice()" class="px-4 py-1.5 rounded-full bg-[#2ed158] hover:bg-[#27bd4e] text-xs font-semibold text-white shadow transition">+ Tautkan Perangkat</button>
          </div>

          <div class="space-y-2.5">
            ${nexusSettings.linkedDevices
              .map(
                (dev) => `
              <div class="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg">${dev.icon}</div>
                  <div>
                    <h5 class="text-sm font-medium">${dev.name}</h5>
                    <p class="text-xs text-emerald-300/90">${dev.status}</p>
                  </div>
                </div>
                <button onclick="removeLinkedDevice('${dev.id}')" class="px-3 py-1 rounded-full bg-white/10 hover:bg-red-500/30 text-xs text-white/80 hover:text-red-200 transition">Keluar</button>
              </div>
            `
              )
              .join("")}
          </div>
        `;
      } else if (cat.id === "bantuan") {
        content.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button onclick="showToast('Membuka Pusat Bantuan Nexus')" class="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition">
              <h4 class="text-sm font-medium">Pusat Bantuan</h4>
              <p class="text-xs text-white/60 mt-1">Panduan fitur spasial, keamanan akun & pemecahan masalah</p>
            </button>
            <button onclick="showToast('Nexus Spatial OS v2.4.0 — Lisensi Resmi')" class="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition">
              <h4 class="text-sm font-medium">Ketentuan & Kebijakan Privasi</h4>
              <p class="text-xs text-white/60 mt-1">Informasi enkripsi, lisensi perangkat lunak & hak pengguna</p>
            </button>
          </div>

          <div class="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-3">
            <h4 class="text-sm font-medium">Hubungi Dukungan Nexus</h4>
            <p class="text-xs text-white/60">Kirim pertanyaan atau masukan langsung kepada tim dukungan teknis kami.</p>
            <div class="flex gap-2">
              <input id="support-msg-input" type="text" placeholder="Jelaskan kendala atau pertanyaan Anda..." class="flex-1 px-3.5 py-2 rounded-xl bg-black/25 border border-white/20 text-xs text-white placeholder-white/45 focus:outline-none" />
              <button onclick="sendSupportTicket()" class="px-4 py-2 rounded-xl bg-[#2ed158] hover:bg-[#27bd4e] text-xs font-semibold text-white transition">Kirim</button>
            </div>
          </div>
        `;
      }
    }

    // AUTHENTIC WHATSAPP (APPLE-STYLE) EMOJI SYSTEM
    let waEmojiState = {
      activeCategory: "recent",
      searchQuery: "",
      skinTone: "",
      recent: ["😂", "❤️", "🥹", "🤣", "😊", "🙏", "😍", "😭", "👍", "🔥", "🥰", "😘", "🤔", "😅", "🙌", "✨"]
    };

    const WA_EMOJI_CATEGORIES = [
      { id: "recent", icon: "🕒", label: "Sering Digunakan", emojis: [] },
      {
        id: "smileys",
        icon: "😀",
        label: "Smiley & Orang",
        emojis: [
          "😀","😃","😄","😁","😆","😅","🤣","😂","🙂","🙃","😉","😊","😇","🥰","😍","🤩","😘","😗","😚","😙",
          "🥲","😋","😛","😜","🤪","😝","🤑","🤗","🤭","🤫","🤔","🤐","🤨","😐","😑","😶","😏","😒","🙄","😬",
          "😮‍💨","🤥","😌","😔","😪","🤤","😴","😷","🤒","🤕","🤢","🤮","🤧","🥵","🥶","🥴","😵","🤯","🤠","🥳",
          "🥸","😎","🤓","🧐","😕","😟","🙁","☹️","😮","😯","😲","😳","🥺","😦","😧","😨","😰","😥","😢","😭",
          "😱","😖","😣","😞","😓","😩","😫","🥱","😤","😡","😠","🤬","👍","👎","👏","🙌","🫶","🤝","🙏","✌️"
        ]
      },
      {
        id: "animals",
        icon: "🐻",
        label: "Hewan & Alam",
        emojis: [
          "🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🙈","🙉","🙊","🐔",
          "🐧","🐦","🐤","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🐛","🦋","🐌","🐞","🐢","🐍","🦎","🐙",
          "🌸","🌹","🌺","🌻","🌼","🌷","🌱","🌲","🌳","🌴","🌵","🍀","🍁","🍂","🍃","🌍","🌙","⭐","🌟","🌈"
        ]
      },
      {
        id: "food",
        icon: "🍔",
        label: "Makanan & Minuman",
        emojis: [
          "🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🥑","🥦",
          "🌽","🥕","🧄","🧅","🥔","🥐","🥯","🍞","🥖","🧀","🥚","🍳","🥞","🧇","🥓","🥩","🍗","🍖","🌭","🍔",
          "🍟","🍕","🥪","🌮","🌯","🥗","🍜","🍝","🍣","🍤","🍙","🍚","🍛","🍦","🍩","🍪","🎂","🍰","☕","🧋"
        ]
      },
      {
        id: "activities",
        icon: "⚽",
        label: "Aktivitas",
        emojis: [
          "⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🏓","🏸","🏒","🥊","🥋","⛳","⛸️","🎣","🤿","RUNNING",
          "🎯","🎳","🎮","🕹️","🎰","🎲","🧩","♟️","🎭","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🎷","🎺","🎸","🎻"
        ].map(e => e === "RUNNING" ? "🏃" : e)
      },
      {
        id: "travel",
        icon: "✈️",
        label: "Perjalanan & Tempat",
        emojis: [
          "🚗","🚕","🚙","🚌","🚎","🏎️","🚓","🚑","🚒","🚐","🛻","🚚","🚜","🛵","🏍️","🚲","🛴","🚨","🚔","🚆",
          "✈️","🛫","🛬","🚀","🛸","🚁","🛶","⛵","🚤","🛳️","⛴️","🚢","🗽","🗼","🏰","🏯","🏟️","🎡","🎢","🏖️"
        ]
      },
      {
        id: "objects",
        icon: "💡",
        label: "Objek",
        emojis: [
          "⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","💿","📀","📷","📸","📹","🎥","📞","☎️","📺","📻","🧭","⏰",
          "💡","🔦","🕯️","💸","💵","💳","💎","⚖️","🔧","🔨","⚙️","🔫","💣","🧨","🔪","🛡️","🔮","💊","🩹","🩺"
        ]
      },
      {
        id: "symbols",
        icon: "❤️",
        label: "Simbol & Hati",
        emojis: [
          "❤️","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💔","❣️","💕","💞","💓","💗","💖","💘","💝","💟","☮️",
          "✝️","☪️","🕉️","☸️","✡️","🔯","🕎","☯️","☦️","🛐","⛎","♈","♉","♊","♋","♌","♍","♎","♏","♐",
          "✅","☑️","✔️","❌","❎","➕","➖","➗","✖️","💯","🔥","✨","⚡","💥","💫","💦","💨","💤","💬","💭"
        ]
      }
    ];

    const SKIN_TONE_SUPPORTED = new Set(["👍", "👎", "👏", "🙌", "🫶", "🤝", "🙏", "✌️", "🏃"]);

    function initWaEmojiPicker() {
      const tabsContainer = document.getElementById("wa-emoji-tabs");
      if (!tabsContainer) return;
      tabsContainer.innerHTML = WA_EMOJI_CATEGORIES.map(
        (cat) => `
        <button
          onclick="selectWaEmojiCategory('${cat.id}')"
          data-wa-cat="${cat.id}"
          title="${cat.label}"
          class="wa-cat-btn p-1.5 rounded-lg transition ${
            waEmojiState.activeCategory === cat.id ? "bg-white/25 scale-105" : "opacity-70 hover:opacity-100 hover:bg-white/10"
          }"
        >${cat.icon}</button>
      `
      ).join("");
      renderWaEmojis();
    }

    function selectWaEmojiCategory(catId) {
      waEmojiState.activeCategory = catId;
      waEmojiState.searchQuery = "";
      const searchInput = document.getElementById("wa-emoji-search");
      if (searchInput) searchInput.value = "";
      initWaEmojiPicker();
    }

    function searchWaEmojis(query) {
      waEmojiState.searchQuery = query.trim();
      renderWaEmojis();
    }

    function setWaSkinTone(tone) {
      waEmojiState.skinTone = tone;
      renderWaEmojis();
      showToast(tone ? "Warna kulit emoji diperbarui" : "Warna kulit emoji default");
    }

    function applySkinTone(emoji) {
      if (!waEmojiState.skinTone || !SKIN_TONE_SUPPORTED.has(emoji)) return emoji;
      return emoji + waEmojiState.skinTone;
    }

    function renderWaEmojis() {
      const grid = document.getElementById("emoji-grid");
      const labelEl = document.getElementById("wa-emoji-cat-label");
      if (!grid || !labelEl) return;

      let list = [];
      if (waEmojiState.searchQuery) {
        labelEl.textContent = `Hasil pencarian "${waEmojiState.searchQuery}"`;
        const all = WA_EMOJI_CATEGORIES.flatMap((c) => c.emojis);
        list = [...new Set(all)];
      } else if (waEmojiState.activeCategory === "recent") {
        labelEl.textContent = "Sering Digunakan";
        list = waEmojiState.recent;
      } else {
        const cat = WA_EMOJI_CATEGORIES.find((c) => c.id === waEmojiState.activeCategory);
        labelEl.textContent = cat ? cat.label : "Emoji";
        list = cat ? cat.emojis : [];
      }

      grid.innerHTML = list
        .map((rawEmoji) => {
          const finalEmoji = applySkinTone(rawEmoji);
          return `
            <button
              type="button"
              onclick="insertEmoji('${finalEmoji}')"
              class="w-9 h-9 flex items-center justify-center text-[22px] rounded-xl hover:bg-white/20 active:scale-90 transition cursor-pointer"
            >${finalEmoji}</button>
          `;
        })
        .join("");
    }
  