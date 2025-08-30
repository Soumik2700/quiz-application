import Question from "../models/Question.js";
import mongoose from "mongoose";

// Add Question
export const addQuestion = async (req, res) => {
  try {
    const { subject, questionText, options, correctAnswer } = req.body;

    const question = new Question({
      subject,
      questionText,
      options,
      correctAnswer,
    });
    await question.save();

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Questions by Subject
export const getQuestionsBySubject = async (req, res) => {
  try {
    const { subjectId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(subjectId)) {
        return res.status(400).json({ error: "Invalid subject ID." });
    }
    
    const questions = await Question.find({ subject: subjectId });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Random Questions
export const getRandomQuestions = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { limit } = req.query; // e.g., /api/questions/random/:subjectId?limit=5
    const size = parseInt(limit) || 5;

    const questions = await Question.aggregate([
      { $match: { subject: new mongoose.Types.ObjectId(subjectId) } },
      { $sample: { size } },
    ]);

    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADMIN APIs

// Get All Questions (Admin)
export const getAllQuestions = async (req, res) => {
  try {
    const { page = 1, limit = 10, subjectId } = req.query;

    const filter = {};
    if (subjectId && subjectId !== 'all') {
      filter.subject = subjectId;
    }

    const questions = await Question.find(filter)
      .populate('subject', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Question.countDocuments(filter);
    
    res.json({
      questions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Question (Admin)
export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const question = await Question.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Question (Admin)
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const question = await Question.findByIdAndDelete(id);
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Question by ID (Admin)
export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findById(id).populate('subject', 'name');
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Bulk Upload Questions (Admin)
export const bulkUploadQuestions = async (req, res) => {
  try {
    const { questions } = req.body;
    
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'Questions array is required' });
    }
    
    const createdQuestions = await Question.insertMany(questions);
    res.status(201).json({
      message: `${createdQuestions.length} questions uploaded successfully`,
      questions: createdQuestions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
