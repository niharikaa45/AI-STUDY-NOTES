import Note from '../models/Note.js';
import { generateStudyNotes } from '../utils/aiService.js';
import { cleanText } from '../utils/fileParser.js';

export const createNote = async (req, res) => {
  try {
    const { subject, topic, content, sourceType, preferredAI } = req.body;
    
    const startTime = Date.now();
    
    // Generate AI notes
    const generatedContent = await generateStudyNotes(
      cleanText(content),
      subject,
      topic,
      preferredAI
    );

    const processingTime = Date.now() - startTime;

    // Create note document
    const note = await Note.create({
      user: req.user._id,
      title: `${topic} - ${subject}`,
      subject,
      topic,
      sourceType,
      originalContent: content,
      summary: generatedContent.summary,
      chapterSummary: generatedContent.chapterSummary,
      keyPoints: generatedContent.keyPoints || [],
      definitions: generatedContent.definitions || [],
      formulas: generatedContent.formulas || [],
      flashcards: generatedContent.flashcards || [],
      mcqs: generatedContent.mcqs || [],
      shortAnswerQuestions: generatedContent.shortAnswerQuestions || [],
      revisionNotes: generatedContent.revisionNotes,
      generationMetadata: {
        ...generatedContent.generationMetadata,
        processingTime
      }
    });

    await note.populate('user', 'name');
    
    res.status(201).json({
      success: true,
      data: note
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const { search, subject, favorite, sortBy = '-createdAt', page = 1, limit = 10 } = req.query;
    
    const query = { user: req.user._id };
    
    if (search) {
      query.$text = { $search: search };
    }
    if (subject) query.subject = subject;
    if (favorite) query.isFavorite = true;

    const notes = await Note.find(query)
      .sort(sortBy)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-originalContent');

    const total = await Note.countDocuments(query);

    res.json({
      success: true,
      data: notes,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({
      success: true,
      data: note
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, isFavorite, tags } = req.body;
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, isFavorite, tags },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ success: true, message: 'Note deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleFavorite = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });

    note.isFavorite = !note.isFavorite;
    await note.save();

    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
