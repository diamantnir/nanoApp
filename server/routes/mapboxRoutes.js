const express = require("express");
const mapboxController = require("../controllers/mapboxController");

const router = express.Router();

router.get("/directions", (req, res) => mapboxController.getDirections(req, res));
router.get("/search/suggest", (req, res) => mapboxController.getSearchSuggest(req, res));
router.get("/search/retrieve/:mapboxId", (req, res) => mapboxController.getSearchRetrieve(req, res));
router.get("/geocode/forward", (req, res) => mapboxController.getGeocodeForward(req, res));
router.get("/geocode/reverse", (req, res) => mapboxController.getGeocodeReverse(req, res));

module.exports = router;
