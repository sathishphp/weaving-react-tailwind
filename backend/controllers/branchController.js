const Branch = require("../models/branchModel");

// CREATE
exports.createBranch = async (req, res) => {
    try {
        const { branch_code } = req.body;
        // ✅ Check duplicate
        const existing = await Branch.findByCode(branch_code);

        if (existing) {
            return res.status(400).json({
                message: "Branch code already exists",
            });
        }
        const results = await Branch.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Branch Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getBranchList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Branch.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getBranchById = async (req, res) => {
    try {
        const data = await Branch.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateBranch = async (req, res) => {
    try {
        const { branch_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Branch.findByCode(branch_code);

        if (existing && existing.branch_id != id) {
            return res.status(400).json({
                message: "Branch code already exists",
            });
        }
        const results = await Branch.update(req);
        res.status(200).json({ data: results, message: "Branch Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteBranch = async (req, res) => {
    try {
        const results = await Branch.delete(req.params.id);
        res.status(200).json({ data: results, message: "Branch Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateBranchStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Branch.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Branch Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};