const Designation = require("../models/designationModel");

// CREATE
exports.createDesignation = async (req, res) => {
    try {
        const { designation_code } = req.body;
        // ✅ Check duplicate
        const existing = await Designation.findByCode(designation_code);

        if (existing) {
            return res.status(400).json({
                message: "Designation code already exists",
            });
        }
        const results = await Designation.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Designation Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getDesignationList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Designation.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getDesignationById = async (req, res) => {
    try {
        const data = await Designation.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateDesignation = async (req, res) => {
    try {
        const { designation_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Designation.findByCode(designation_code);

        if (existing && existing.designation_id != id) {
            return res.status(400).json({
                message: "Designation code already exists",
            });
        }
        const results = await Designation.update(req);
        res.status(200).json({ data: results, message: "Designation Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteDesignation = async (req, res) => {
    try {
        const results = await Designation.delete(req.params.id);
        res.status(200).json({ data: results, message: "Designation Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateDesignationStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Designation.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Designation Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};