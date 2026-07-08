// routes/designationRoutes.js
const express = require("express");
const router = express.Router();

const {
    createDesignation,
    getDesignationList,
    getDesignationById,
    updateDesignation,
    deleteDesignation,
    updateDesignationStatus
} = require("../controllers/designationController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createDesignation);
router.get("/list", getDesignationList);
router.get("/:id", getDesignationById);
router.put("/update/:id", updateDesignation);
router.delete("/:id", deleteDesignation);
router.patch("/:id/status", updateDesignationStatus);

module.exports = router;