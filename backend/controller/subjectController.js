import Subject from "../models/Subject.js";

// Add Subject
export const addSubject = async (req, res) => {
  try {
    const { name } = req.body;
    const subject = new Subject({ name });
    await subject.save();
    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Subjects
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
