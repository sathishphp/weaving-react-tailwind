const Department = require("../models/departmentModel");

// CREATE
exports.createDepartment = async (req, res) => {
    try {
        const { department_code } = req.body;
        // ✅ Check duplicate
        const existing = await Department.findByCode(department_code);

        if (existing) {
            return res.status(400).json({
                message: "Department code already exists",
            });
        }
        const results = await Department.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Department Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getDepartmentList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Department.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getDepartmentById = async (req, res) => {
    try {
        const data = await Department.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateDepartment = async (req, res) => {
    try {
        const { department_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Department.findByCode(department_code);

        if (existing && existing.department_id != id) {
            return res.status(400).json({
                message: "Department code already exists",
            });
        }
        const results = await Department.update(req);
        res.status(200).json({ data: results, message: "Department Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteDepartment = async (req, res) => {
    try {
        const results = await Department.delete(req.params.id);
        res.status(200).json({ data: results, message: "Department Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateDepartmentStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Department.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Department Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};