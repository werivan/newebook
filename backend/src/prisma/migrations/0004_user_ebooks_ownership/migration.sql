CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE "user_ebooks" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL,
  "ebook_id" UUID NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "user_ebooks_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "user_ebooks_user_id_ebook_id_key"
ON "user_ebooks"("user_id", "ebook_id");

CREATE INDEX "user_ebooks_ebook_id_idx"
ON "user_ebooks"("ebook_id");

ALTER TABLE "user_ebooks"
ADD CONSTRAINT "user_ebooks_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "user_ebooks"
ADD CONSTRAINT "user_ebooks_ebook_id_fkey"
FOREIGN KEY ("ebook_id") REFERENCES "ebooks"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

-- Asignar ebook demo a usuarios existentes
INSERT INTO "user_ebooks" ("user_id", "ebook_id", "created_at")
SELECT u."id", '11111111-1111-1111-1111-111111111111', NOW()
FROM "users" u
WHERE EXISTS (
  SELECT 1 FROM "ebooks" e WHERE e."id" = '11111111-1111-1111-1111-111111111111'
)
ON CONFLICT ("user_id", "ebook_id") DO NOTHING;
