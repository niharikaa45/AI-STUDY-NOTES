import dotenv from "dotenv";

dotenv.config();

console.log(process.cwd());
console.log(process.env.GROQ_API_KEY);