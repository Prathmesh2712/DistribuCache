const { getCache, setCache } = require("../services/cacheService");

const fakeDB = async (key) => {
  return { data: "DB result for " + key };
};

module.exports = async (key, ttl) => {
  let data = await getCache(key);

  if (!data) {
    data = await fakeDB(key);
    await setCache(key, data, ttl);
  }

  return data;
};