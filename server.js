// ==========================
// server.js — ChatCSV Bot
// ==========================
const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = 3000;
const RESPONSE_FILE = path.join(__dirname, "responses.csv");
const CHATLOG_FILE = path.join(__dirname, "chatlog.csv");
const PUBLIC_DIR = path.join(__dirname, "public");
const PAGES_DIR = path.join(__dirname, "pages");

// --- Helper: Read CSV into JS object ---
function loadResponses() {
    const data = fs.readFileSync(RESPONSE_FILE, "utf8").trim().split("\n");
    const responses = {};
    data.slice(1).forEach(line => {
        const [keyword, response, redirect] = line.split(",");
        responses[keyword.trim().toLowerCase()] = { response, redirect };
    });
    return responses;
}

// --- Helper: Log chats asynchronously ---
function logChat(userMsg, botReply) {
    const timestamp = new Date().toISOString();
    const line = `${timestamp},${userMsg},${botReply}\n`;
    fs.appendFile(CHATLOG_FILE, line, err => {
        if (err) console.error("Failed to log chat:", err);
    });
}

// --- Serve static files (HTML, CSS, JS) ---
function serveStatic(filePath, res) {
    const ext = path.extname(filePath);
    const mimeTypes = {
        ".html": "text/html",
        ".js": "application/javascript",
        ".css": "text/css",
        ".csv": "text/csv"
    };
    const contentType = mimeTypes[ext] || "text/plain";
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("404 Not Found");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
}

// --- Create server ---
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const responses = loadResponses();

    // Handle POST /chat (chatbot logic)
    if (req.method === "POST" && parsedUrl.pathname === "/chat") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            const { message } = JSON.parse(body);
            const lowerMsg = message.trim().toLowerCase();

            let reply = "I didn’t catch that.";
            let redirect = "";

            if (responses[lowerMsg]) {
                reply = responses[lowerMsg].response;
                redirect = responses[lowerMsg].redirect || "";
            }

            logChat(message, reply);

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: reply, redirect }));
        });
        return;
    }

    // Serve public and pages
    let filePath;
    if (parsedUrl.pathname === "/") {
        filePath = path.join(PUBLIC_DIR, "index.html");
    } else if (parsedUrl.pathname.startsWith("/pages")) {
        filePath = path.join(__dirname, parsedUrl.pathname);
    } else {
        filePath = path.join(PUBLIC_DIR, parsedUrl.pathname);
    }

    serveStatic(filePath, res);
});

server.listen(PORT, () => {
    console.log(`ChatCSV server running at http://localhost:${PORT}`);
});
