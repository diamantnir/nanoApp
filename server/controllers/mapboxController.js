const mapboxService = require("../services/mapboxService");

function parseLonLatParam(value, name) {
  if (value == null || value === "") {
    return { error: `${name} is required (expected "lon,lat")` };
  }
  const parts = String(value)
    .split(",")
    .map((s) => s.trim());
  if (parts.length !== 2) {
    return { error: `${name} must be "lon,lat"` };
  }
  const lon = Number(parts[0]);
  const lat = Number(parts[1]);
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) {
    return { error: `${name} must be valid numbers` };
  }
  if (lon < -180 || lon > 180 || lat < -90 || lat > 90) {
    return { error: `${name} is out of range` };
  }
  return { lon, lat, pair: `${lon},${lat}` };
}

const mapboxController = {
  async getDirections(req, res) {
    try {
      const o = parseLonLatParam(req.query.origin, "origin");
      if (o.error) return res.status(400).json({ success: false, message: o.error });
      const d = parseLonLatParam(req.query.destination, "destination");
      if (d.error) return res.status(400).json({ success: false, message: d.error });

      const profile = req.query.profile || "driving-traffic";
      const { status, data } = await mapboxService.getDirections(o.pair, d.pair, profile, {
        language: req.query.language,
      });
      if (status >= 400) {
        return res.status(status).json({ success: false, data });
      }
      if (data.code && !data.routes) {
        return res.status(400).json({ success: false, data });
      }
      return res.status(200).json({ success: true, data });
    } catch (e) {
      if (e.statusCode === 503) {
        return res.status(503).json({ success: false, message: e.message });
      }
      return res.status(500).json({ success: false, message: e.message || "Directions error" });
    }
  },

  async getSearchSuggest(req, res) {
    try {
      const q = (req.query.q || "").trim();
      if (q.length < 2) {
        return res.status(400).json({ success: false, message: "q must be at least 2 characters" });
      }
      const sessionToken = req.query.session_token;
      if (!sessionToken || !String(sessionToken).trim()) {
        return res.status(400).json({ success: false, message: "session_token is required" });
      }
      const { status, data } = await mapboxService.searchSuggest(q, String(sessionToken), {
        language: req.query.language,
        country: req.query.country,
        limit: req.query.limit != null ? parseInt(req.query.limit, 10) : 5,
      });
      if (status >= 400) {
        return res.status(status).json({ success: false, data });
      }
      return res.status(200).json({ success: true, data });
    } catch (e) {
      if (e.statusCode === 503) {
        return res.status(503).json({ success: false, message: e.message });
      }
      return res.status(500).json({ success: false, message: e.message || "Search suggest error" });
    }
  },

  async getSearchRetrieve(req, res) {
    try {
      const mapboxId = req.params.mapboxId;
      if (!mapboxId) {
        return res.status(400).json({ success: false, message: "mapboxId is required" });
      }
      const sessionToken = req.query.session_token;
      if (!sessionToken || !String(sessionToken).trim()) {
        return res.status(400).json({ success: false, message: "session_token is required" });
      }
      const { status, data } = await mapboxService.searchRetrieve(mapboxId, String(sessionToken));
      if (status >= 400) {
        return res.status(status).json({ success: false, data });
      }
      return res.status(200).json({ success: true, data });
    } catch (e) {
      if (e.statusCode === 503) {
        return res.status(503).json({ success: false, message: e.message });
      }
      return res.status(500).json({ success: false, message: e.message || "Search retrieve error" });
    }
  },

  async getGeocodeForward(req, res) {
    try {
      const q = (req.query.q || "").trim();
      if (!q) {
        return res.status(400).json({ success: false, message: "q is required" });
      }
      const { status, data } = await mapboxService.geocodeForward(q, {
        country: req.query.country,
        language: req.query.language,
        limit: req.query.limit != null ? parseInt(req.query.limit, 10) : 5,
      });
      if (status >= 400) {
        return res.status(status).json({ success: false, data });
      }
      return res.status(200).json({ success: true, data });
    } catch (e) {
      if (e.statusCode === 503) {
        return res.status(503).json({ success: false, message: e.message });
      }
      return res.status(500).json({ success: false, message: e.message || "Geocode forward error" });
    }
  },

  async getGeocodeReverse(req, res) {
    try {
      const lon = req.query.longitude != null ? Number(req.query.longitude) : Number(req.query.lon);
      const lat = req.query.latitude != null ? Number(req.query.latitude) : Number(req.query.lat);
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) {
        return res.status(400).json({
          success: false,
          message: "longitude and latitude (or lon, lat) are required as numbers",
        });
      }
      const { status, data } = await mapboxService.geocodeReverse(lon, lat, {
        language: req.query.language,
        types: req.query.types,
      });
      if (status >= 400) {
        return res.status(status).json({ success: false, data });
      }
      return res.status(200).json({ success: true, data });
    } catch (e) {
      if (e.statusCode === 503) {
        return res.status(503).json({ success: false, message: e.message });
      }
      return res.status(500).json({ success: false, message: e.message || "Geocode reverse error" });
    }
  },
};

module.exports = mapboxController;
