const prisma = require("./prismaClient");

async function createFeedback(userId, payload) {
  const {
    ebook_id,
    ebook_version_id,
    chapter_id,
    page_id,
    comment_text,
  } = payload;

  return prisma.feedback.create({
    data: {
      user_id: userId,
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      comment_text,
    },
  });
}

module.exports = { createFeedback };
