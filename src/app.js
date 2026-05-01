const express = require("express");
const cacheRoutes = require("./routes/cacheRoutes");

const app = express();
app.use(express.json());

app.use("/cache", cacheRoutes);

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});