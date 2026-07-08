const express = require("express");
const router = express.Router();

const {
    createStopCode,
    getStopCodeList,
    getStopCodeById,
    updateStopCode,
    deleteStopCode,
    updateStopCodeStatus
} = require("../controllers/stopCodeController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createStopCode);
router.get("/list", getStopCodeList);
router.get("/:id", getStopCodeById);
router.put("/update/:id", updateStopCode);
router.delete("/:id", deleteStopCode);
router.patch("/:id/status", updateStopCodeStatus);

module.exports = router;