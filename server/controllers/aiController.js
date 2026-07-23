import fs from "fs";
import pdf from "pdf-parse";

export const generateNotes = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded.",
      });
    }

    let extractedText = "";

    // Read PDF
    if (req.file.mimetype === "application/pdf") {
      const dataBuffer = fs.readFileSync(req.file.path);
      const pdfData = await pdf(dataBuffer);
      extractedText = pdfData.text;
    } else {
      extractedText = "Only PDF parsing is implemented for now.";
    }

    // Temporary response (AI will be added next)
    res.status(200).json({
      success: true,
      message: "Notes generated successfully.",
      notes: extractedText.substring(0, 3000),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate notes.",
      error: error.message,
    });
  }
};