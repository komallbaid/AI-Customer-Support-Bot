# AI-Customer-Support-Bot

## Overview
This project is an AI-powered customer support chatbot that uses OpenAI's API to answer FAQs, maintain context across sessions, and escalate unresolved queries.

## Features
- FAQ response based on a predefined JSON dataset.
- Integration with OpenAI API for advanced conversations.
- Session-based memory to keep context across multiple questions.
- Query escalation feature for unanswerable questions.
- Responsive user interface with theme toggle and chat clearing.

## Folder Structure
/public - Frontend files (HTML, CSS, JS)
/node_modules - Dependencies (not committed)
/index.js - Backend server entry point
/faqs.json - FAQ dataset
/db.json - Session storage (local JSON DB)
/.env - Environment variables (ignored in git)
/package.json - npm config and scripts


## Setup Instructions
1. Clone the repository  
git clone https://github.com/komallbaid/AI-Customer-Support-Bot.git
cd your-repo

2. Install dependencies
npm install

3. Create a `.env` file in the root directory with your OpenAI API key:  
OpenAI_API_KEY= your_api_key_here

4. Start the backend server
npm start


5. Open the frontend in your web browser (`public/index.html`) or go to `http://localhost:3000` if you serve it.

## Usage

- Type FAQ-related questions to get predefined answers.
- Ask other questions to interact with the OpenAI-powered chatbot.
- Unresolved queries will be escalated visually.
- Use the theme toggle to switch between light/dark mode.
- Clear chat to reset the session.

## Important Notes
- Never commit your `.env` or API keys to the repository.
- Make sure `.env` is included in `.gitignore`.
- This project is for educational/demo purposes and should be adapted carefully for production use.

## Credits
- OpenAI for the GPT API
