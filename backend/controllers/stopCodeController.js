const StopCode = require("../models/stopCodeModel");

// CREATE
exports.createStopCode = async (req, res) => {
    try {
        const { stop_code } = req.body;
        // ✅ Check duplicate
        const existing = await StopCode.findByCode(stop_code);

        if (existing) {
            return res.status(400).json({
                message: "Stop code already exists",
            });
        }
        const results = await StopCode.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Stop Code Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getStopCodeList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await StopCode.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getStopCodeById = async (req, res) => {
    try {
        const data = await StopCode.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateStopCode = async (req, res) => {
    try {
        const { stop_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await StopCode.findByCode(stop_code);

        if (existing && existing.stop_code_id != id) {
            return res.status(400).json({
                message: "Stop code already exists",
            });
        }
        const results = await StopCode.update(req);
        res.status(200).json({ data: results, message: "Stop Code Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteStopCode = async (req, res) => {
    try {
        const results = await StopCode.delete(req.params.id);
        res.status(200).json({ data: results, message: "Stop Code Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateStopCodeStatus = async (req, res) => {
    try {
        const { flag } = req.body;
        const id = req.params.id;

        const results = await StopCode.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Stop Code Status Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};