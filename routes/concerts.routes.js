const express = require("express");
const router = express.Router();

const ConcertsController = require("../controllers/concerts.controller");

router.get("/concerts", ConcertsController.getAll);
router.get("/concerts/:id", ConcertsController.getById);
router.post("/concerts", ConcertsController.create);
router.put("/concerts/:id", ConcertsController.update);
router.delete("/concerts/:id", ConcertsController.remove);

module.exports = router;
