const express = require("express");
const router = express.Router();
const { list, getOne, update, remove, create, findEmployeeDetails, findEmployeeId } = require("../controllers/employeeController");

router.post("/create", create);
router.get("/list", list);
router.get("/findEmployeeDetails/:name", findEmployeeDetails);
router.get("/findEmployeeId/:id", findEmployeeId);
router.get("/:id", getOne);
router.put("/update/:id", update);
router.delete("/:id", remove);

module.exports = router;