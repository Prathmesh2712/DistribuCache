const client = require("prom-client");

const register = new client.Registry();

const cacheHits = new client.Counter({
  name: "cache_hits_total",
  help: "Total cache hits",
});

const cacheMisses = new client.Counter({
  name: "cache_misses_total",
  help: "Total cache misses",
});

register.registerMetric(cacheHits);
register.registerMetric(cacheMisses);

module.exports = { register, cacheHits, cacheMisses };