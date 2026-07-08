const express = require("express");
const router = express.Router();

const {
    createShed,
    getShedList,
    getShedById,
    updateShed,
    deleteShed,
    updateShedStatus
} = require("../controllers/shedController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createShed);
router.get("/list", getShedList);
router.get("/:id", getShedById);
router.put("/update/:id", updateShed);
router.delete("/:id", deleteShed);
router.patch("/:id/status", updateShedStatus);

module.exports = router;