const Shed = require("../models/shedModel");

// CREATE
exports.createShed = async (req, res) => {
    try {
        const { shed_code } = req.body;
        // ✅ Check duplicate
        const existing = await Shed.findByCode(shed_code);

        if (existing) {
            return res.status(400).json({
                message: "Shed code already exists",
            });
        }
        const results = await Shed.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Shed Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getShedList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await Shed.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getShedById = async (req, res) => {
    try {
        const data = await Shed.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateShed = async (req, res) => {
    try {
        const { shed_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await Shed.findByCode(shed_code);

        if (existing && existing.shed_id != id) {
            return res.status(400).json({
                message: "Shed code already exists",
            });
        }
        const results = await Shed.update(req);
        res.status(200).json({ data: results, message: "Shed Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteShed = async (req, res) => {
    try {
        const results = await Shed.delete(req.params.id);
        res.status(200).json({ data: results, message: "Shed Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateShedStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await Shed.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Shed Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};