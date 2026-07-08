const express = require("express");
const router = express.Router();

const {
    createBranch,
    getBranchList,
    getBranchById,
    updateBranch,
    deleteBranch,
    updateBranchStatus
} = require("../controllers/branchController");

// JWT middleware (optional)
const { verifyToken } = require("../middleware/authMiddleware");

// Protect all routes
router.use(verifyToken);

router.post("/create", createBranch);
router.get("/list", getBranchList);
router.get("/:id", getBranchById);
router.put("/update/:id", updateBranch);
router.delete("/:id", deleteBranch);
router.patch("/:id/status", updateBranchStatus);

module.exports = router;