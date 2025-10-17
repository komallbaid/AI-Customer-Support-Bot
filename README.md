# AI Customer Support Chatbot

[![Demo Video](https://img.youtube.com/vi/YOUR_VIDEO_ID/0.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)

A modern, interactive AI chatbot to simulate customer support conversations using FAQs, contextual memory, and escalation to human agents when AI cannot answer. Powered by Groq LLM, robust session management, and fuzzy FAQ matching.

---

## 🚀 Project Highlights

- **Contextual AI conversation** with full session history tracking  
- **Fuzzy FAQ matching** for robust, typo-tolerant instant responses  
- **Escalation simulations** whenever AI cannot confidently respond  
- **Clean, polished frontend UI** with light/dark theme toggle  
- **RESTful backend API** with session CRUD and admin analytics  
- **Groq large language model integration** for powerful response generation  
- Built with modern Node.js, Express, and simple JSON DB for ease of use

---

## 🎯 Objective

This project simulates real-world customer support interactions:
- Load FAQ dataset and answer common queries fast  
- Retain conversational context for personalized assistance  
- Automatically escalate to human support when AI fails  
- Provide a simple, user-friendly chat interface

---

## 📦 Features

| Feature                  | Description                                                                                     |
|--------------------------|-------------------------------------------------------------------------------------------------|
| FAQ Dataset Integration  | Answers based on a structured FAQ JSON with fuzzy string matching                              |
| Session Management       | Persistent memory of chat for each user session stored in JSON file                            |
| AI Escalation            | Detect uncertain or unanswerable questions, escalate automatically with visual highlight      |
| Backend API              | Express REST API endpoints for chatting, session management, admin statistics                   |
| Groq LLM Support         | Large language model calls with sanitized context filtering for accurate AI responses          |
| Responsive Frontend UI   | Interactive chat window with theme toggling, polished styling, and real-time updates           |

---

## 📁 Getting Started

**Prerequisites:** Node.js (v18+), npm, Git

1. Clone the repo  
   `git clone https://github.com/komallbaid/AI-Customer-Support-Bot.git`  
   `cd your_repo`
2. Install dependencies  
   `npm install`  
3. Create a `.env` with your Groq API key:  
    `GROQ_API_KEY`=your_api_key_here
4. Run the server  
`node index.js`  
5. Open your browser at `http://localhost:3000` to start chatting  

---

## 🛠️ Project Structure

- `index.js` — Express backend with chat routes, session and escalation logic  
- `groqClient.js` — Wrapper for calling Groq LLM APIs safely  
- `db.js` — Session storage and JSON database handling  
- `faqs.json` — Frequently Asked Questions dataset with answers  
- `public/` — Frontend assets including `index.html` and CSS files

---

## 📽️ Demo Video

Watch the demo to see the chatbot features in action including:
- FAQ matching with fuzzy search  
- Live conversation with context retention  
- Automated escalation showing highlighted messages  
- UI dark/light theme toggle and session history viewing  

[![Watch the Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID/0.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)

---

## 💡 Future Improvements

- Add multi-language FAQ and AI support  
- Integrate live human chat handoff  
- Enable voice interaction with speech-to-text  
- Enhance escalation logic with sentiment analysis  
- Deploy on cloud platforms with persistent databases  

---

## 🤝 Contribution

Feel free to fork and submit pull requests! Follow best practices and include tests if extending functionality.

---

## 🔗 Contact

For questions and feedback, reach out on GitHub https://github.com/komallbaid/

---

> Made with ❤️ and love by Komal

