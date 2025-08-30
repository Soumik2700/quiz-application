import Result from "../models/Result.js";

export const getAdminResults = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const subject = req.query.subject;

    const filter = {};
    if (subject) {
      filter.subject = subject;
    }

    const total = await Result.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;

    const results = await Result.find(filter)
      .populate("student", "name")
      .populate("subject", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      results,
      total,
      totalPages,
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
