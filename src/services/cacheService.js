const redis = require("../redis/client");

const setCache = async (key, value, ttl) => {
  await redis.set(key, JSON.stringify(value), "EX", ttl);
};

const getCache = async (key) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

const deleteCache = async (key) => {
  await redis.del(key);
};

module.exports = { setCache, getCache, deleteCache };