const express = require("express");
const router = express.Router();

const cacheAside = require("../strategies/cacheAside");
const writeThrough = require("../strategies/writeThrough");
const readThrough = require("../strategies/readThrough");
const { register } = require("../metrics/metrics");


router.post("/", async (req, res) => {
  const { key, value, ttl = 60 } = req.body;

  const result = await writeThrough(key, value, ttl);
  res.json(result);
});


// ✅ FIRST define metrics
router.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

// ✅ THEN dynamic route
router.get("/:key", async (req, res) => {
  const { strategy = "cache-aside", ttl = 60 } = req.query;
  const { key } = req.params;

  let result;

  if (strategy === "cache-aside") {
    result = await cacheAside(key, ttl);
  } else if (strategy === "read-through") {
    result = await readThrough(key, ttl);
  }

  res.json(result);
});

module.exports = router;