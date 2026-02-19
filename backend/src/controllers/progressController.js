const progressService = require("../services/progressService");

async function getMyProgress(req, res, next) {
  try {
    const { ebookId } = req.query;
    if (!ebookId) {
      return res.status(400).json({ error: "ebookId is required" });
    }
    const progress = await progressService.getProgress(req.user.id, ebookId);
    return res.json(progress);
  } catch (err) {
    return next(err);
  }
}

async function upsertMyProgress(req, res, next) {
  try {
    const {
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      media_type,
      track_id,
      current_second,
      audio_mode,
      volume,
    } = req.body;

    if (
      !ebook_id ||
      !ebook_version_id ||
      !chapter_id ||
      !page_id ||
      !media_type ||
      current_second === undefined ||
      !audio_mode ||
      volume === undefined
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const progress = await progressService.upsertProgress(req.user.id, {
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      media_type,
      track_id,
      current_second,
      audio_mode,
      volume,
    });

    return res.json(progress);
  } catch (err) {
    return next(err);
  }
}

module.exports = { getMyProgress, upsertMyProgress };
