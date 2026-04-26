require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mapboxRoutes = require("./routes/mapboxRoutes");

const app = express();
const port = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : true,
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/mapbox", mapboxRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: err.message || "Server error" });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Mapbox API server listening on http://localhost:${port}`);
  // eslint-disable-next-line no-console
  console.log("Mount: GET /api/mapbox/directions, /search/suggest, /search/retrieve/:id, /geocode/*");
});
