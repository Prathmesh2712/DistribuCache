const { setCache } = require("../services/cacheService");

const fakeDBWrite = async (key, value) => {
  return true;
};

module.exports = async (key, value, ttl) => {
  await fakeDBWrite(key, value);
  await setCache(key, value, ttl);

  return value;
};