console.log("Loaded Groq Key:", process.env.GROQ_API_KEY ? "Present" : "Missing");

import Groq from 'groq-sdk';
import 'dotenv/config';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function chatWithGroq(messages) {
  try {
    const completion = await groq.chat.completions.create({
      messages,
      model: "llama-3.3-70b-versatile", 
      temperature: 0.7
    });

    return completion.choices[0]?.message?.content.trim();
  } catch (err) {
    console.error('Groq API Error:', err.response?.data || err.message);
    return "Sorry, the AI service is currently unavailable.";
  }
}
