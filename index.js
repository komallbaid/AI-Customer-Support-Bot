import express from 'express';
import db from './db.js';
import { chatWithGroq } from './groqClient.js';
import fs from 'fs';
import 'dotenv/config';
import stringSimilarity from 'string-similarity';

console.log("Groq API Key from env:", process.env.GROQ_API_KEY ? "Loaded" : "Missing");

const app = express();
app.use(express.json());

app.use(express.static('public'));

let faqs = [];
try {
  const data = fs.readFileSync('./faqs.json', 'utf-8');
  faqs = JSON.parse(data);
  console.log('FAQs loaded:', faqs.length, 'entries');
} catch (err) {
  console.log('Error reading faqs.json:', err);
}

function findFAQAnswer(query) {
  query = query.toLowerCase();
  for (const faq of faqs) {
    if (faq.question.toLowerCase().includes(query) || query.includes(faq.question.toLowerCase())) {
      return faq.answer;
    }
  }
  const questions = faqs.map(f => f.question);
  const { bestMatch } = stringSimilarity.findBestMatch(query, questions);
  if (bestMatch.rating > 0.6) {
    const matchIndex = questions.indexOf(bestMatch.target);
    return faqs[matchIndex].answer;
  }
  return null;
}

app.get('/', (req, res) => {
  res.send('Chatbot API is running...');
});

app.post('/chat', async (req, res) => {
  const { sessionID, query } = req.body;
  if (!sessionID || !query) {
    return res.status(400).json({ error: 'sessionID and Query is required' });
  }

  await db.read();
  if (!db.data.sessions[sessionID]) {
    db.data.sessions[sessionID] = [];
  }

  db.data.sessions[sessionID].push({ role: 'user', content: query });

  const faqAnswer = findFAQAnswer(query);
  if (faqAnswer) {
    db.data.sessions[sessionID].push({ role: 'assistant', content: faqAnswer });
    await db.write();
    return res.json({ reply: faqAnswer, source: "FAQ" });
  }

  const messages = db.data.sessions[sessionID];
  const filteredMessages= db.data.sessions[sessionID].filter(m=>m.role ==='user' || m.role==='assistant').map(({role,content}) => ({role,content}));
  const aiReply = await chatWithGroq(filteredMessages);

  db.data.sessions[sessionID].push({ role: 'assistant', content: aiReply });
  await db.write();

  // Escalation handling and recording
  if (!aiReply || aiReply.length < 10 || aiReply.toLowerCase().includes("not sure")) {
    const escalationMsg = "I'm escalating your question to a human support agent.";
    db.data.sessions[sessionID].push({
      role: 'assistant',
      content: escalationMsg,
      escalate: true
    });
    await db.write();
    return res.json({
      reply: escalationMsg,
      escalate: true
    });
  }

  res.json({ reply: aiReply, escalate: false });
});

app.post('/clear-session', async (req, res) => {
  const { sessionID } = req.body;
  await db.read();
  db.data.sessions[sessionID] = [];
  await db.write();
  res.json({ status: "success" });
});

app.get('/admin/stats', async (req, res) => {
  await db.read();
  const sessions = db.data.sessions || {};

  const totalSessions = Object.keys(sessions).length;
  const totalMessages = Object.values(sessions).reduce((acc, msgs) => acc + msgs.length, 0);

  let escalationCount = 0;
  for (const msgs of Object.values(sessions)) {
    for (const m of msgs) {
      if (m.escalate) escalationCount++;
    }
  }

  res.json({
    totalSessions,
    totalMessages,
    escalationCount,
  });
});

app.get('/sessions', async (req, res) => {
  await db.read();
  res.json(db.data.sessions);
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
