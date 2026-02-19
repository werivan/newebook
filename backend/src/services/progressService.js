const prisma = require("./prismaClient");

async function getProgress(userId, ebookId) {
  return prisma.userProgress.findUnique({
    where: {
      user_id_ebook_id: {
        user_id: userId,
        ebook_id: ebookId,
      },
    },
  });
}

async function upsertProgress(userId, payload) {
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
  } = payload;

  return prisma.userProgress.upsert({
    where: {
      user_id_ebook_id: {
        user_id: userId,
        ebook_id,
      },
    },
    create: {
      user_id: userId,
      ebook_id,
      ebook_version_id,
      chapter_id,
      page_id,
      media_type,
      track_id: track_id || null,
      current_second,
      audio_mode,
      volume,
    },
    update: {
      ebook_version_id,
      chapter_id,
      page_id,
      media_type,
      track_id: track_id || null,
      current_second,
      audio_mode,
      volume,
    },
  });
}

module.exports = { getProgress, upsertProgress };
