// routes/departmentRoutes.js
const express = require("express");
const router = express.Router();

const {
    createDepartment,
    getDepartmentList,
    getDepartmentById,
    updateDepartment,
    deleteDepartment,
    updateDepartmentStatus
} = require("../controllers/departmentController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createDepartment);
router.get("/list", getDepartmentList);
router.get("/:id", getDepartmentById);
router.put("/update/:id", updateDepartment);
router.delete("/:id", deleteDepartment);
router.patch("/:id/status", updateDepartmentStatus);

module.exports = router;