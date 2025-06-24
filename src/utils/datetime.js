const moment = require("moment");

const getCurrentTimestamp = () => {
  return moment().format("YYYYMMDDHmm");
};

module.exports = { getCurrentTimestamp };
