const express = require('express');
const router = express.Router();
const Controller = require("../controllers/user")


router.get("/",Controller.all)

router.post("/",Controller.add)

router.patch("/",Controller.modify)

router.delete("/:name",Controller.drop)

router.get("/names",Controller.getNameandSalary)

module.exports = router;