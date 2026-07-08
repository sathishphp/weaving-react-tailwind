const express = require("express");
const router = express.Router();

const {
    createWeftCount,
    getWeftCountList,
    getWeftCountById,
    updateWeftCount,
    deleteWeftCount,
    updateWeftCountStatus
} = require("../controllers/weftCountController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createWeftCount);
router.get("/list", getWeftCountList);
router.get("/:id", getWeftCountById);
router.put("/update/:id", updateWeftCount);
router.delete("/:id", deleteWeftCount);
router.patch("/:id/status", updateWeftCountStatus);

module.exports = router;