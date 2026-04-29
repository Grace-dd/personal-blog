const AdminLog = require("../models/AdminLog");

const createAdminLog = async ({
  actor,
  action,
  targetType,
  targetId = null,
  details = {},
  ipAddress = ""
}) => {
  await AdminLog.create({
    actor,
    action,
    targetType,
    targetId,
    details,
    ipAddress
  });
};

module.exports = {
  createAdminLog
};
