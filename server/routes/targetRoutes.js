/* const express = require("express");
const multer = require("multer");
const Target = require("../models/Target");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("image"))
      cb(null, "uploads/images");
    else
      cb(null, "uploads/videos");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });



router.post(
  "/upload",
  upload.fields([
    { name: "image" },
    { name: "video" },
  ]),
  async (req, res) => {
    try {
      const count = await Target.countDocuments();

      const target = new Target({
        name: req.body.name,
        imagePath: req.files.image[0].path,
        videoPath: req.files.video[0].path,
        index: count, // MindAR index
      });

      await target.save();

      res.json({ message: "Uploaded", target });
    } catch (err) {
      res.status(500).json(err);
    }
  }
);



await target.save();
await compileTargets();


router.get("/", async (req, res) => {
  const targets = await Target.find();
  res.json(targets);
});

module.exports = router;
*/
const express = require("express");
const multer = require("multer");
const Target = require("../models/Target");
const compileTargets = require("../utils/compileTargets");

const router = express.Router();

/* =========================
   MULTER STORAGE
========================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("image"))
      cb(null, "uploads/images");
    else
      cb(null, "uploads/videos");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* =========================
   UPLOAD ROUTE
========================= */
router.post(
  "/upload",
  upload.fields([
    { name: "image" },
    { name: "video" },
  ]),
  async (req, res) => {  // ⭐ VERY IMPORTANT (async)
    try {
      const count = await Target.countDocuments();

      const target = new Target({
        name: req.body.name,
        imagePath: req.files.image[0].path,
        videoPath: req.files.video[0].path,
        index: count,
      });

      await target.save();
      await compileTargets();
      res.json({ message: "Uploaded + compiled", target });
      
    } catch (err) {
      console.error(err);
      res.status(500).json(err);
    }
  }
);

/* =========================
   GET ALL TARGETS
========================= */
router.get("/", async (req, res) => {
  const targets = await Target.find();
  res.json(targets);
});

module.exports = router;

