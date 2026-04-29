const allowedPrefixes = ["image/", "video/", "audio/"];
const maxFileSize = 50 * 1024 * 1024;

export const validatePostForm = ({ title, content }) => {
  if (!title.trim()) {
    return "Please enter a post title";
  }

  if (title.trim().length > 120) {
    return "Title cannot exceed 120 characters";
  }

  if (!content.trim()) {
    return "Please enter post content";
  }

  return "";
};

export const validateFiles = (files) => {
  for (const file of files) {
    const isAllowed = allowedPrefixes.some((prefix) => file.type.startsWith(prefix));

    if (!isAllowed) {
      return `Unsupported file type: ${file.name}`;
    }

    if (file.size > maxFileSize) {
      return `File is too large: ${file.name}`;
    }
  }

  return "";
};
