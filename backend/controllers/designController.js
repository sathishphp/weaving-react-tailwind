const Design = require("../models/designModel");

// CREATE
exports.createDesign = async (req, res) => {
    try {
        const { design_code } = req.body;
        // ✅ Check duplicate
        const existing = await Design.findByCode(design_code);

        if (existing) {
            return res.status(400).json({
                message: "Design code already exists",
            });
        }
        const results = await Design.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Design Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getDesignList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Design.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getDesignById = async (req, res) => {
    try {
        const data = await Design.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateDesign = async (req, res) => {
    try {
        const { design_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Design.findByCode(design_code);

        if (existing && existing.design_id != id) {
            return res.status(400).json({
                message: "Design code already exists",
            });
        }
        const results = await Design.update(req);
        res.status(200).json({ data: results, message: "Design Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteDesign = async (req, res) => {
    try {
        const results = await Design.delete(req.params.id);
        res.status(200).json({ data: results, message: "Design Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateDesignStatus = async (req, res) => {
    try {
        const { flag } = req.body;
        const id = req.params.id;

        const results = await Design.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Design Status Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};