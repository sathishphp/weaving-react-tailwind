// routes/companyRoutes.js
const express = require("express");
const router = express.Router();

const {
    createCompany,
    getCompanyList,
    getCompanyById,
    updateCompany,
    deleteCompany,
    updateCompanyStatus
} = require("../controllers/companyController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createCompany);
router.get("/list", getCompanyList);
router.get("/:id", getCompanyById);
router.put("/update/:id", updateCompany);
router.delete("/:id", deleteCompany);
router.patch("/:id/status", updateCompanyStatus);

module.exports = router;