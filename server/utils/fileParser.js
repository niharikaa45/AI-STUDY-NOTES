import pdf from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';

export const parsePDF = async (buffer) => {
  const data = await pdf(buffer);
  return {
    text: data.text,
    pageCount: data.numpages,
    info: data.info
  };
};

export const parseDOCX = async (buffer) => {
  const result = await mammoth.extractRawText({ buffer });
  return {
    text: result.value,
    messages: result.messages
  };
};

export const cleanText = (text) => {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\n\s*\n/g, '\n\n')
    .trim();
};
