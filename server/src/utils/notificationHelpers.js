const Notification = require("../models/Notification");
const { sendUserEvent } = require("./realtime");

const createNotification = async ({
  recipient,
  actor,
  type,
  post,
  comment = null,
  message
}) => {
  if (!recipient || !actor || String(recipient) === String(actor)) {
    return null;
  }

  const notification = await Notification.create({
    recipient,
    actor,
    type,
    post,
    comment,
    message
  });

  const populated = await Notification.findById(notification._id)
    .populate("actor", "username email")
    .populate("post", "title")
    .populate("comment", "content")
    .lean();

  sendUserEvent(String(recipient), "notification:new", populated);
  return populated;
};

module.exports = {
  createNotification
};
