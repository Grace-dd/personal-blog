const path = require("path");
const multer = require("multer");
const {
  ensureUploadDir,
  getMediaFolder,
  getMediaType
} = require("../utils/fileHelpers");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = getMediaFolder(file.mimetype);
    const directory = ensureUploadDir(folder);
    cb(null, directory);
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);
    const safeBaseName = path
      .basename(file.originalname, extension)
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .toLowerCase();

    cb(null, `${Date.now()}-${safeBaseName}${extension}`);
  }
});

const fileFilter = (req, file, cb) => {
  const mediaType = getMediaType(file.mimetype);

  if (mediaType === "unknown") {
    cb(new Error("Only image, video, and audio files are allowed"));
    return;
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

module.exports = upload;
