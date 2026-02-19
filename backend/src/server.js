require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const ebooksRoutes = require("./routes/ebooksRoutes");
const meRoutes = require("./routes/meRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use("/media", express.static(path.join(__dirname, "..", "media")));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/auth", authRoutes);
app.use("/ebooks", ebooksRoutes);
app.use("/me", meRoutes);
app.use("/feedback", feedbackRoutes);

app.use(errorMiddleware);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API running on port ${port}`);
});
