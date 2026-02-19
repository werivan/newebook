const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const progressController = require("../controllers/progressController");

const router = express.Router();

router.use(authMiddleware);

router.get("/progress", progressController.getMyProgress);
router.post("/progress", progressController.upsertMyProgress);

module.exports = router;
