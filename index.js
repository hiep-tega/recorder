const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors()); // allow all origins
const storage = multer.diskStorage({
  destination: "recordings/",
  filename: (req, file, cb) => {
    cb(null, `rec-${Date.now()}.webm`);
  },
});
const upload = multer({ storage });

app.post("/upload", upload.single("video"), (req, res) => {
  res.json({ path: req.file.path });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});