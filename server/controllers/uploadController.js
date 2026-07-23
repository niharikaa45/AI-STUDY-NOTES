import fs from "fs";
import pdf from "pdf-parse";
import mammoth from "mammoth";
import { generateNotes } from "../services/groqService.js";

export const uploadFile = async (req, res) => {
  try {
    let extractedText = "";

    // Read uploaded file
    if (req.file) {
      const mimeType = req.file.mimetype;

      if (mimeType === "application/pdf") {
        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdf(dataBuffer);
        extractedText = pdfData.text;
      } else if (
        mimeType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        const result = await mammoth.extractRawText({
          path: req.file.path,
        });

        extractedText = result.value;
      } else if (mimeType === "text/plain") {
        extractedText = fs.readFileSync(req.file.path, "utf8");
      }
    }

    // Also accept pasted text
    if (req.body.text) {
      extractedText += "\n" + req.body.text;
    }

    if (!extractedText.trim()) {
      return res.status(400).json({
        success: false,
        message: "No text found.",
      });
    }

    // Send extracted text to Groq
    const aiNotes = await generateNotes(extractedText);

    res.status(200).json({
      success: true,
      notes: aiNotes,
    });
  } catch (error) {
    console.error("Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate AI notes.",
      error: error.message,
    });
  }
};

export const deleteUploadedFile = async (req, res) => {
  try {
    const { filename } = req.params;

    if (fs.existsSync(`uploads/${filename}`)) {
      fs.unlinkSync(`uploads/${filename}`);
    }

    res.json({
      success: true,
      message: "File deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};