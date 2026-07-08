const WeftCount = require("../models/weftCountModel");

// CREATE
exports.createWeftCount = async (req, res) => {
    try {
        const { weft_count_name } = req.body;
        // ✅ Check duplicate
        const existing = await WeftCount.findByCode(weft_count_name);

        if (existing) {
            return res.status(400).json({
                message: "Weft count name already exists",
            });
        }
        const results = await WeftCount.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Weft count Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getWeftCountList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await WeftCount.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getWeftCountById = async (req, res) => {
    try {
        const data = await WeftCount.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateWeftCount = async (req, res) => {
    try {
        const { weft_count_name } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await WeftCount.findByCode(weft_count_name);

        if (existing && existing.weft_count_id != id) {
            return res.status(400).json({
                message: "Weft count name already exists",
            });
        }
        const results = await WeftCount.update(req);
        res.status(200).json({ data: results, message: "Weft count Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteWeftCount = async (req, res) => {
    try {
        const results = await WeftCount.delete(req.params.id);
        res.status(200).json({ data: results, message: "Weft count Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateWeftCountStatus = async (req, res) => {
    try {
        const { flag } = req.body;
        const id = req.params.id;

        const results = await WeftCount.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Weft count Status Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};