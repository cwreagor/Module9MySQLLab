const express = require("express");
const router = express.Router();
const dogController = require("../controllers/dogController");

router.get("/random", dogController.getRandomDog);

router.get("/breed/:breed", dogController.getDogByBreed);

router.get("/random-many", dogController.getMultipleDogs);

router.put("/favorite/:id", dogController.updateFavoriteDog);

module.exports = router;