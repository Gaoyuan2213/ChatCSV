// =====================
// ChatCSV Frontend
// =====================
const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const clearBtn = document.getElementById("clear-btn");
const themeBtn = document.getElementById("theme-btn");
const welcome = document.getElementById("welcome");

// --- Load user data from localStorage ---
let userData = JSON.parse(localStorage.getItem("chatData")) || {
    username: "",
    theme: "light",
    chatHistory: []
};

// --- Prompt for username if not saved ---
if (!userData.username) {
    userData.username = prompt("What's your name?") || "User";
    saveData();
}

welcome.innerText = `Welcome back, ${userData.username}!`;

// --- Apply theme ---
document.body.className = userData.theme;

// --- Load previous messages ---
userData.chatHistory.forEach(({ sender, text, redirect }) =>
    addMessage(sender, text, redirect)
);

// --- Event Listeners ---
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

themeBtn.addEventListener("click", () => {
    userData.theme = userData.theme === "light" ? "dark" : "light";
    document.body.className = userData.theme;
    saveData();
});

clearBtn.addEventListener("click", () => {
    localStorage.clear();
    location.reload();
});

// --- Functions ---
function addMessage(sender, text, redirect = "") {
    const msg = document.createElement("div");
    msg.className = `msg ${sender}`;
    msg.innerHTML = `<p>${text}</p>`;
    if (redirect) {
        msg.innerHTML += `<a href="${redirect}" target="_blank">Visit page 🌐</a>`;
    }
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function saveData() {
    localStorage.setItem("chatData", JSON.stringify(userData));
}

function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    addMessage("user", message);
    userData.chatHistory.push({ sender: "user", text: message });
    saveData();

    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    })
    .then(res => res.json())
    .then(data => {
        addMessage("bot", data.message, data.redirect);
        userData.chatHistory.push({ sender: "bot", text: data.message, redirect: data.redirect });
        saveData();
    });

    input.value = "";
}
