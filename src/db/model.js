const mongoose = require("./mongo");

const schema = new mongoose.Schema({
  key: String,
  value: Object
});

module.exports = mongoose.model("CacheData", schema);