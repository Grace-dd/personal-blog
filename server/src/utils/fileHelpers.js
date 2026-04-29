const fs = require("fs");
const path = require("path");

const uploadsRoot = path.join(__dirname, "..", "uploads");

const ensureUploadDir = (folderName) => {
  const directory = path.join(uploadsRoot, folderName);
  fs.mkdirSync(directory, { recursive: true });
  return directory;
};

const getMediaFolder = (mimeType = "") => {
  if (mimeType.startsWith("image/")) {
    return "images";
  }

  if (mimeType.startsWith("video/")) {
    return "videos";
  }

  if (mimeType.startsWith("audio/")) {
    return "audios";
  }

  return "others";
};

const getMediaType = (mimeType = "") => {
  if (mimeType.startsWith("image/")) {
    return "image";
  }

  if (mimeType.startsWith("video/")) {
    return "video";
  }

  if (mimeType.startsWith("audio/")) {
    return "audio";
  }

  return "unknown";
};

const deleteFileIfExists = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

module.exports = {
  uploadsRoot,
  ensureUploadDir,
  getMediaFolder,
  getMediaType,
  deleteFileIfExists
};
