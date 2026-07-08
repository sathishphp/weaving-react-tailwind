const express = require("express");
const router = express.Router();

const {
    createMachine,
    getMachineList,
    getMachineById,
    updateMachine,
    deleteMachine,
    updateMachineStatus
} = require("../controllers/machineController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createMachine);
router.get("/list", getMachineList);
router.get("/:id", getMachineById);
router.put("/update/:id", updateMachine);
router.delete("/:id", deleteMachine);
router.patch("/:id/status", updateMachineStatus);

module.exports = router;