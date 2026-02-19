-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('audio', 'video', 'none');

-- CreateEnum
CREATE TYPE "AudioMode" AS ENUM ('NORMAL', 'PAGE_SILENCE', 'FORCE_SILENCE');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'user',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ebooks" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "cover_url" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ebooks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ebook_versions" (
    "id" UUID NOT NULL,
    "ebook_id" UUID NOT NULL,
    "version_number" INTEGER NOT NULL,
    "schema_version" TEXT NOT NULL,
    "json_content" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ebook_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_progress" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "ebook_id" UUID NOT NULL,
    "ebook_version_id" UUID NOT NULL,
    "chapter_id" TEXT NOT NULL,
    "page_id" TEXT NOT NULL,
    "media_type" "MediaType" NOT NULL,
    "track_id" TEXT,
    "current_second" DOUBLE PRECISION NOT NULL,
    "audio_mode" "AudioMode" NOT NULL,
    "volume" DOUBLE PRECISION NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feedback" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "ebook_id" UUID NOT NULL,
    "ebook_version_id" UUID NOT NULL,
    "chapter_id" TEXT NOT NULL,
    "page_id" TEXT NOT NULL,
    "comment_text" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "ebook_versions_ebook_id_version_number_idx" ON "ebook_versions"("ebook_id", "version_number");

-- CreateIndex
CREATE INDEX "user_progress_ebook_version_id_idx" ON "user_progress"("ebook_version_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_progress_user_id_ebook_id_key" ON "user_progress"("user_id", "ebook_id");

-- CreateIndex
CREATE INDEX "feedback_user_id_idx" ON "feedback"("user_id");

-- CreateIndex
CREATE INDEX "feedback_ebook_id_idx" ON "feedback"("ebook_id");

-- AddForeignKey
ALTER TABLE "ebook_versions" ADD CONSTRAINT "ebook_versions_ebook_id_fkey" FOREIGN KEY ("ebook_id") REFERENCES "ebooks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_progress" ADD CONSTRAINT "user_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_progress" ADD CONSTRAINT "user_progress_ebook_id_fkey" FOREIGN KEY ("ebook_id") REFERENCES "ebooks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_progress" ADD CONSTRAINT "user_progress_ebook_version_id_fkey" FOREIGN KEY ("ebook_version_id") REFERENCES "ebook_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_ebook_id_fkey" FOREIGN KEY ("ebook_id") REFERENCES "ebooks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_ebook_version_id_fkey" FOREIGN KEY ("ebook_version_id") REFERENCES "ebook_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

