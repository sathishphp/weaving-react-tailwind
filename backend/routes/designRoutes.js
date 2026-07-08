const express = require("express");
const router = express.Router();

const {
    createDesign,
    getDesignList,
    getDesignById,
    updateDesign,
    deleteDesign,
    updateDesignStatus
} = require("../controllers/designController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createDesign);
router.get("/list", getDesignList);
router.get("/:id", getDesignById);
router.put("/update/:id", updateDesign);
router.delete("/:id", deleteDesign);
router.patch("/:id/status", updateDesignStatus);

module.exports = router;