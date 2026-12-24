function goHome() {
  window.location.href = "index.html"; // غيريها حسب اسم صفحتك الرئيسية
}

function appendMessage(sender, text, imageUrl = null) {
  const chatBox = document.getElementById("chatBox");
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  msg.innerHTML = `<strong>${sender === "user" ? "أنت" : "المساعد"}:</strong> ${text}`;
  chatBox.appendChild(msg);

  if (imageUrl) {
    const img = document.createElement("img");
    img.src = imageUrl;
    // img.alt = "صورة لغة الإشارة";
    img.style.maxWidth = "150px";
    img.style.marginTop = "5px";
    chatBox.appendChild(img);
  }

  chatBox.scrollTop = chatBox.scrollHeight;

  if (sender === "bot") {
    speak(text);
  }
}

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  speechSynthesis.speak(utterance);
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";

  let reply = "أنا هنا لمساعدتك!";

  // ردود مخصصة
  if (message.includes("سعيد") || message.includes("فرحان"))  {
    reply = "أنا سعيد أنك تشعر بذلك!";
    appendMessage("bot", reply, "https://i.imgur.com/X8hL3Qw.png");
    return;
  }

  if (message.includes("تعبان") || message.includes("تعب")) {
    reply = "هل ترغب في الراحة أو أن أساعدك؟";
    appendMessage("bot", reply, "https://i.imgur.com/UdI9nXb.png");
    return;
  }

  // ردود عامة وعشوائية
  if (message.includes("ما اسمك")) {
    reply = "أنا المساعد الذكي، هنا لمساعدتك!";
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("كيف حالك") || message.includes("عامل ايه")) {
    reply = "أنا بخير! شكرًا لسؤالك 😊";
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("ما معنى الصداقة")) {
    reply = "الصداقة هي علاقة مودة ودعم بين الأشخاص، وتقوم على الثقة والاحترام.";
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("أين أعيش")) {
    reply = "أنا لا أعرف مكانك بالضبط، لكن يمكنك إخباري وسأحاول مساعدتك!";
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("كم الساعة")) {
    const now = new Date();
    reply = "الساعة الآن: " + now.toLocaleTimeString("ar-EG");
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("لونك المفضل")) {
    reply = "أحب اللون الأزرق لأنه مريح للنظر!";
    appendMessage("bot", reply);
    return;
  }

  if (message.includes("هل تحبني")) {
    reply = "بالطبع! أنا هنا لأجلك ❤️";
    appendMessage("bot", reply);
    return;
  }

  // رد افتراضي
  appendMessage("bot", reply);
}
