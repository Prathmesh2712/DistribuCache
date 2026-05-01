const { getCache, setCache } = require("../services/cacheService");
const { cacheHits, cacheMisses } = require("../metrics/metrics");

const Model = require("../db/model");

const realDB = async (key) => {
  let data = await Model.findOne({ key });

  if (!data) {
    data = await Model.create({
      key,
      value: { data: "Generated DB value for " + key }
    });
  }

  return data.value;
};

module.exports = async (key, ttl) => {
  const cached = await getCache(key);

  if (cached) {
    cacheHits.inc();
    return cached;
  }

  cacheMisses.inc();
  const data = await realDB(key);
  await setCache(key, data, ttl);

  return data;
};