# CSCI 2170: Intro to Server-Side Scripting

## Assignment

* Assignment 2

## Developer info

* Full name:Gaoyuan Zhang
* B00/B01 number:B00961366
* Dal email address:gy655941@dal.ca

## Gitlab assignment folder

* Link to the Gitlab project folder:https://git.cs.dal.ca/courses/2025-Fall/csci-2170/assignments/a2/gzhang

## Application name and description

**Application name:** ChatCSV   

**Description:**  
ChatCSV is a Node.js-based chatbot that reads keyword–response pairs from a CSV file and responds to users in a web interface.  
The application saves user preferences (name, theme) and chat history locally, and logs all chat interactions on the server for later review.  


## Setup and test instructions
1. **Clone the Repository**
   ```bash
   git clone <your-gitlab-repo-link>
   cd a2
   ```

2. **Check the Folder Structure**
   ```
   a2/
   ├── server.js
   ├── responses.csv
   ├── chatlog.csv
   ├── public/
   │   ├── index.html
   │   ├── script.js
   │   └── styles.css
   ├── pages/
   │   ├── help.html
   │   └── about.html
   └── README.md
   ```

3. **Run the Server**
   ```bash
   node server.js
   ```
   You should see:
   ```
   ChatCSV server running at http://localhost:3000
   ```

4. **Open in Browser**
   Go to [http://localhost:3000](http://localhost:3000) to access the chatbot interface.

5. **Test the Chatbot**
   | Input | Expected Response | Redirect |
   |--------|------------------|-----------|
   | help | “Sure! I can help.” | ✅ help.html |
   | about | “I am ChatCSV - your curious companion.” | ✅ about.html |
   | joke | “Why did the server lose its cache? Because it forgot where it put its keys.” | ❌ |
   | hello | “Hello there! How can I help you today?” | ❌ |
   | bye | “Goodbye! See you next time!” | ❌ |
   | other | “I didn’t catch that.” | ❌ |

6. **Verify LocalStorage**
   - The site remembers your name, theme, and chat history.  
   - Click **“Clear Chat”** to reset all saved data.

7. **Check Chat Logs**
   - Open `chatlog.csv` — each conversation should appear as:
     ```
     timestamp,user_message,bot_response
     2025-11-03T14:00:00Z,hello,Hello there! How can I help you today?
     ```


## References/citations
1. Mozilla Developer Network (MDN). (2025). *Node.js HTTP module documentation*. Retrieved from https://developer.mozilla.org/en-US/docs/Learn/Server-side/Node_server_without_framework  
2. W3Schools. (2025). *Node.js File System Module*. Retrieved from https://www.w3schools.com/nodejs/nodejs_filesystem.asp  
3. Mozilla Developer Network (MDN). (2025). *Using Fetch API*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch  
4. Bootstrap Team. (2024). *Bootstrap 5 Documentation*. Retrieved from https://getbootstrap.com/docs/5.3/getting-started/introduction/  
5. Dalhousie University. (2025). *CSCI 2170 Assignment 2 – ChatCSV Instructions*. Course materials, Faculty of Computer Science.

