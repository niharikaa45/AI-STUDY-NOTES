import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema({
  front: { type: String, required: true },
  back: { type: String, required: true }
});

const mcqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true }, // index of correct option
  explanation: { type: String }
});

const noteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  subject: {
    type: String,
    required: true,
    trim: true
  },
  topic: {
    type: String,
    required: true,
    trim: true
  },
  sourceType: {
    type: String,
    enum: ['pdf', 'docx', 'text'],
    required: true
  },
  originalContent: {
    type: String,
    select: false // Don't return raw content by default
  },
  summary: {
    type: String,
    required: true
  },
  keyPoints: [{
    title: String,
    content: String
  }],
  definitions: [{
    term: String,
    definition: String
  }],
  formulas: [{
    name: String,
    formula: String,
    explanation: String
  }],
  chapterSummary: {
    type: String
  },
  flashcards: [flashcardSchema],
  mcqs: [mcqSchema],
  shortAnswerQuestions: [{
    question: String,
    modelAnswer: String
  }],
  revisionNotes: {
    type: String
  },
  tags: [{
    type: String,
    trim: true
  }],
  isFavorite: {
    type: Boolean,
    default: false
  },
  generationMetadata: {
    aiModel: String,
    processingTime: Number,
    wordCount: Number
  }
}, {
  timestamps: true
});

// Text search index
noteSchema.index({ title: 'text', summary: 'text', subject: 'text', topic: 'text' });

export default mongoose.model('Note', noteSchema);
