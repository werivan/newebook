const express = require("express");
const ebooksController = require("../controllers/ebooksController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.get("/", ebooksController.listEbooks);
router.get("/:id/version/latest", ebooksController.getLatestVersion);

module.exports = router;
