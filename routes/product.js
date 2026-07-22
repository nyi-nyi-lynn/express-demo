const express = require("express");
const router = express.Router();
const Controller = require("../controllers/product")


router.get("/",Controller.all);

router.post("/",Controller.add);

router.patch("/:name",Controller.modify);

router.delete("/:name",Controller.drop);

module.exports = router;
