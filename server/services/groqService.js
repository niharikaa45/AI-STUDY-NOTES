import Groq from "groq-sdk";

export const generateNotes = async (text) => {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: "You are an expert study assistant.",
      },
      {
        role: "user",
        content: `
Read the following study material and generate:

1. A short summary
2. Detailed study notes
3. Important points
4. Five quiz questions
5. Five flashcards (Question & Answer)

Study Material:

${text}
`,
      },
    ],
  });

  return completion.choices[0].message.content;
};