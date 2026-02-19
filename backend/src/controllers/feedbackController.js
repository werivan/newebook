const feedbackService = require("../services/feedbackService");

async function createFeedback(req, res, next) {
  try {
    const {
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      comment_text,
    } = req.body;

    if (
      !ebook_id ||
      !ebook_version_id ||
      !chapter_id ||
      !page_id ||
      !comment_text
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const feedback = await feedbackService.createFeedback(req.user.id, {
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      comment_text,
    });

    return res.status(201).json(feedback);
  } catch (err) {
    return next(err);
  }
}

module.exports = { createFeedback };
