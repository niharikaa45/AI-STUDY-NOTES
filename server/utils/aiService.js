import { GoogleGenerativeAI } from '@google/generative-ai';
import Groq from 'groq-sdk';

// Initialize AI clients
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const GEMINI_MODEL = 'gemini-1.5-flash';
const GROQ_MODEL = 'llama-3.1-70b-versatile';

// Main generation function with fallback
export const generateStudyNotes = async (content, subject, topic, preferredProvider = 'gemini') => {
  const prompt = buildPrompt(content, subject, topic);
  
  try {
    if (preferredProvider === 'gemini') {
      return await generateWithGemini(prompt, content);
    }
    return await generateWithGroq(prompt);
  } catch (error) {
    console.error(`${preferredProvider} failed, trying fallback...`, error.message);
    // Fallback to other provider
    try {
      return preferredProvider === 'gemini' 
        ? await generateWithGroq(prompt)
        : await generateWithGemini(prompt, content);
    } catch (fallbackError) {
      throw new Error('Both AI providers failed. Please try again later.');
    }
  }
};

const buildPrompt = (content, subject, topic) => {
  return `You are an expert educational AI assistant. Analyze the following study material about "${topic}" in the subject "${subject}" and generate comprehensive study notes.

STUDY MATERIAL:
${content.substring(0, 15000)} ${content.length > 15000 ? '...[truncated]' : ''}

Generate a JSON response with this exact structure:
{
  "summary": "2-3 paragraph comprehensive summary",
  "chapterSummary": "Brief chapter overview (1 paragraph)",
  "keyPoints": [
    {"title": "Main idea title", "content": "Detailed explanation"}
  ],
  "definitions": [
    {"term": "Term name", "definition": "Clear definition"}
  ],
  "formulas": [
    {"name": "Formula name", "formula": "LaTeX or plain text formula", "explanation": "When to use it"}
  ],
  "flashcards": [
    {"front": "Question or prompt", "back": "Answer"}
  ],
  "mcqs": [
    {
      "question": "Question text",
      "options": ["A. Option 1", "B. Option 2", "C. Option 3", "D. Option 4"],
      "correctAnswer": 0,
      "explanation": "Why this is correct"
    }
  ],
  "shortAnswerQuestions": [
    {"question": "Question", "modelAnswer": "Sample good answer"}
  ],
  "revisionNotes": "Bullet point quick revision guide"
}

Ensure all content is accurate, educational, and well-structured. Return ONLY the JSON, no markdown formatting.`;
};

const generateWithGemini = async (prompt, rawContent) => {
  const model = genAI.getGenerativeModel({ 
    model: GEMINI_MODEL,
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 8192,
    }
  });

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  return parseAIResponse(response, 'gemini');
};

const generateWithGroq = async (prompt) => {
  const completion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: 'You are a helpful educational assistant. Always return valid JSON.' },
      { role: 'user', content: prompt }
    ],
    model: GROQ_MODEL,
    temperature: 0.3,
    max_tokens: 8192,
    response_format: { type: 'json_object' }
  });

  return parseAIResponse(completion.choices[0].message.content, 'groq');
};

const parseAIResponse = (response, model) => {
  try {
    // Clean up response - remove markdown code blocks if present
    let cleanResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleanResponse);
    
    return {
      ...parsed,
      generationMetadata: {
        aiModel: model,
        wordCount: cleanResponse.length
      }
    };
  } catch (error) {
    console.error('Parse error:', error);
    console.error('Raw response:', response.substring(0, 500));
    throw new Error('Failed to parse AI response');
  }
};
