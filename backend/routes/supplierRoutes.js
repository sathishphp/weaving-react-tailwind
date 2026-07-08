const express = require("express");
const router = express.Router();

const {
    createSupplier,
    getSupplierList,
    getSupplierById,
    updateSupplier,
    deleteSupplier,
    updateSupplierStatus
} = require("../controllers/supplierController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createSupplier);
router.get("/list", getSupplierList);
router.get("/:id", getSupplierById);
router.put("/update/:id", updateSupplier);
router.delete("/:id", deleteSupplier);
router.patch("/:id/status", updateSupplierStatus);

module.exports = router;