const MachineBrand = require("../models/machineBrandModel");

// CREATE
exports.createMachineBrand = async (req, res) => {
    try {
        const { machine_brand_code } = req.body;
        // ✅ Check duplicate
        const existing = await MachineBrand.findByCode(machine_brand_code);

        if (existing) {
            return res.status(400).json({
                message: "Machine Brand code already exists",
            });
        }
        const results = await MachineBrand.create(req.body);
        res.status(201).json({ insertId: results.insertId, message: "Machine Brand Details Saved Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL (Pagination + Search)
exports.getMachineBrandList = async (req, res) => {
    try {
        const { page = 1, limit = 5, search = "" } = req.query;

        const data = await MachineBrand.getAll(page, limit, search);

        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ONE
exports.getMachineBrandById = async (req, res) => {
    try {
        const data = await MachineBrand.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE
exports.updateMachineBrand = async (req, res) => {
    try {
        const { machine_brand_code } = req.body;
        const id = req.params.id;
        // ✅ Check duplicate
        const existing = await MachineBrand.findByCode(machine_brand_code);

        if (existing && existing.machine_brand_id != id) {
            return res.status(400).json({
                message: "Machine Brand code already exists",
            });
        }
        const results = await MachineBrand.update(req);
        res.status(200).json({ data: results, message: "Machine Brand Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

// DELETE
exports.deleteMachineBrand = async (req, res) => {
    try {
        const results = await MachineBrand.delete(req.params.id);
        res.status(200).json({ data: results, message: "Machine Brand Details Deleted Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.updateMachineBrandStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { flag } = req.body;

        const results = await MachineBrand.updateStatus(id, flag);
        res.status(200).json({ data: results, message: "Machine Brand Status Details Updated Successfully." })
    } catch (err) {
        res.status(500).json(err);
    }
};