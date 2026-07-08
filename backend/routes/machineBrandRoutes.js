const express = require("express");
const router = express.Router();

const {
    createMachineBrand,
    getMachineBrandList,
    getMachineBrandById,
    updateMachineBrand,
    deleteMachineBrand,
    updateMachineBrandStatus
} = require("../controllers/machineBrandController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createMachineBrand);
router.get("/list", getMachineBrandList);
router.get("/:id", getMachineBrandById);
router.put("/update/:id", updateMachineBrand);
router.delete("/:id", deleteMachineBrand);
router.patch("/:id/status", updateMachineBrandStatus);

module.exports = router;