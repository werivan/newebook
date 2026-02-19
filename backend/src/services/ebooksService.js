const prisma = require("./prismaClient");

async function listEbooks(userId) {
  const rows = await prisma.userEbook.findMany({
    where: { user_id: userId },
    include: {
      ebook: {
        include: {
          versions: {
            orderBy: { version_number: "desc" },
            take: 1,
          },
        },
      },
    },
    orderBy: { created_at: "desc" },
  });

  return rows.map((item) => {
    const ebook = item.ebook;
    const latest = ebook.versions?.[0] || null;
    return {
      id: ebook.id,
      title: ebook.title,
      description: ebook.description,
      cover_url: ebook.cover_url,
      created_at: ebook.created_at,
      latest_version_id: latest?.id || null,
      latest_version_number: latest?.version_number || null,
      latest_schema_version: latest?.schema_version || null,
    };
  });
}

async function getLatestVersion(userId, ebookId) {
  const ownership = await prisma.userEbook.findUnique({
    where: {
      user_id_ebook_id: {
        user_id: userId,
        ebook_id: ebookId,
      },
    },
  });

  if (!ownership) {
    const err = new Error("Ebook not available for this user");
    err.status = 403;
    throw err;
  }

  const version = await prisma.ebookVersion.findFirst({
    where: { ebook_id: ebookId },
    orderBy: { version_number: "desc" },
  });

  if (!version) {
    const err = new Error("Ebook version not found");
    err.status = 404;
    throw err;
  }

  return version.json_content;
}

module.exports = { listEbooks, getLatestVersion };
