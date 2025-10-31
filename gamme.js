
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
    ? 'http://localhost:5000' 
    : 'https://اسم-نطاقك-الحقيقي.com';

const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        sendMessage();
    }
});

async function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  appendMessage("أنت", message);
  userInput.value = "";

  const botMsg = appendMessage("البوت", "");
  typingEffect(botMsg, "جاري التفكير...");

  const reply = await getAIResponse(message);

  botMsg.textContent = "";
  typingEffect(botMsg, reply);
}

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("chat-message");
  msg.textContent = `${sender}: ${text}`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

function typingEffect(element, text, delay = 50) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, delay);
        }
    }
    type();
}

async function getAIResponse(message) {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, { 
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: message })
    });

    const data = await response.json();
    
    if (response.status !== 200) {
        return `خطأ في السيرفر: ${data.error || response.statusText}`;
    }

    return data.reply || "لم أتلق ردًا صحيحًا من السيرفر.";

  } catch (error) {
    return "خطأ في الاتصال بالخادم. تأكد أن السيرفر شغال (node server.js).";
  }
}
